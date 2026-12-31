"""Ready-to-run Gemini 2.5 TTS narrator upgrade for any Papermorph / Noor Edu Studio book.

Usage (requires GEMINI_API_KEY in environment — never hardcode keys!):
    $env:GEMINI_API_KEY = "your-key-here"
    uv run --with google-genai python tools/pebc-antibiotics-cps/gemini_tts.py `
        --slug pebc-antibiotics-cps --lang en --voice Kore --rate-label "calm clinical pharmacist"

Features:
  - Reads content/<slug>/chNN/narration.<lang>.json
  - Splits each beat on [[marker]] tags so marker timestamps in timings.js are 100% EXACT
  - Synthesizes each segment via google-genai (model: gemini-2.5-flash-preview-tts)
  - Concatenates PCM audio, loudness-normalizes to -16 LUFS MP3 via ffmpeg
  - Writes site/<slug>/chNN/audio/<lang>/<beat>.mp3 + timings.js
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import wave


MARKER_RE = re.compile(r"\[\[([a-zA-Z0-9_-]+)\]\]")


def parse_args() -> argparse.Namespace:
    ap = argparse.ArgumentParser(description="Synthesize Papermorph book narration with Gemini 2.5 TTS.")
    ap.add_argument("--root", default=r"e:\antigravity_workspace\papermorph-books", help="papermorph-books repo root")
    ap.add_argument("--slug", default="pebc-antibiotics-cps", help="Book slug")
    ap.add_argument("--lang", default="en", choices=["en", "en-m", "ar", "ar-m"], help="Narration track key")
    ap.add_argument("--voice", default="", help="Gemini voice (e.g. Kore, Aoede, Charon, Puck, Fenrir)")
    ap.add_argument("--model", default="gemini-2.5-flash-preview-tts", help="Gemini TTS model ID")
    ap.add_argument("--style", default="", help="Optional speaking direction prompt")
    ap.add_argument("--chapters", default="", help="Optional comma-separated chapters (e.g. ch01,ch02)")
    ap.add_argument("--dry-run", action="store_true", help="Parse narration & markers without calling API")
    return ap.parse_args()


def split_markers(text: str) -> list[tuple[str | None, str]]:
    """Split text into [(marker_name_or_None, spoken_text), ...]."""
    out: list[tuple[str | None, str]] = []
    pos = 0
    cur_marker: str | None = None
    for m in MARKER_RE.finditer(text):
        chunk = text[pos : m.start()].strip()
        if chunk:
            out.append((cur_marker, chunk))
        cur_marker = m.group(1)
        pos = m.end()
    tail = text[pos:].strip()
    if tail:
        out.append((cur_marker, tail))
    return out


def pcm_to_wav(pcm_bytes: bytes, wav_path: pathlib.Path, sample_rate: int = 24000) -> float:
    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(pcm_bytes)
    frames = len(pcm_bytes) // 2
    return frames / float(sample_rate)


def synth_segment(client, model: str, voice: str, style_prompt: str, text: str) -> bytes:
    from google.genai import types

    prompt = f"Read aloud in a {style_prompt} tone:\n{text}" if style_prompt else text
    resp = client.models.generate_content(
        model=model,
        contents=prompt,
        config=types.GenerateContentConfig(
            response_modalities=["AUDIO"],
            speech_config=types.SpeechConfig(
                voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=voice)
                )
            ),
        ),
    )
    part = resp.candidates[0].content.parts[0]
    data = part.inline_data.data
    return data if isinstance(data, bytes) else base64.b64decode(data)


def main() -> int:
    args = parse_args()
    root = pathlib.Path(args.root)
    content_dir = root / "content" / args.slug
    site_dir = root / "site" / args.slug

    default_voices = {"en": "Kore", "en-m": "Charon", "ar": "Aoede", "ar-m": "Fenrir"}
    voice = args.voice or default_voices[args.lang]
    default_style = (
        "clear, calm Canadian clinical pharmacist preparing a student for the PEBC exam"
        if args.lang.startswith("en")
        else "clear, engaging Arabic teacher explaining smoothly"
    )
    style = args.style or default_style

    if not args.dry_run:
        api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
        if not api_key:
            print("ERROR: Set GEMINI_API_KEY in your environment first (never hardcode keys).", file=sys.stderr)
            return 2
        if not shutil.which("ffmpeg"):
            print("ERROR: ffmpeg is required on PATH.", file=sys.stderr)
            return 2
        from google import genai
        client = genai.Client(api_key=api_key)
    else:
        client = None

    wanted = {c.strip() for c in args.chapters.split(",") if c.strip()}
    ch_dirs = sorted(p for p in content_dir.iterdir() if p.is_dir() and re.match(r"^ch\d+$", p.name))
    if wanted:
        ch_dirs = [p for p in ch_dirs if p.name in wanted]

    timings_var = "TIMINGS"
    for ch in ch_dirs:
        nar_file = ch / f"narration.{args.lang}.json"
        if not nar_file.exists():
            continue
        data = json.loads(nar_file.read_text(encoding="utf-8"))
        beats: dict[str, str] = data.get("beats", {})
        out_audio = site_dir / ch.name / "audio" / args.lang
        out_audio.mkdir(parents=True, exist_ok=True)
        timings: dict[str, dict] = {}

        for beat_id, raw_text in beats.items():
            segs = split_markers(raw_text)
            if args.dry_run:
                print(f"[DRY-RUN] {ch.name}/{beat_id}: {len(segs)} segment(s), markers={[m for m, _ in segs if m]}")
                continue

            with tempfile.TemporaryDirectory() as td:
                tdir = pathlib.Path(td)
                wavs: list[pathlib.Path] = []
                marks: dict[str, float] = {}
                elapsed = 0.0
                for idx, (marker, chunk) in enumerate(segs):
                    if marker:
                        marks[marker] = round(elapsed, 3)
                    pcm = synth_segment(client, args.model, voice, style, chunk)
                    wp = tdir / f"seg_{idx:02d}.wav"
                    dur = pcm_to_wav(pcm, wp)
                    wavs.append(wp)
                    elapsed += dur

                concat_txt = tdir / "list.txt"
                concat_txt.write_text("\n".join(f"file '{w.as_posix()}'" for w in wavs), encoding="utf-8")
                mp3_out = out_audio / f"{beat_id}.mp3"
                subprocess.run(
                    [
                        "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt),
                        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
                        "-c:a", "libmp3lame", "-b:a", "96k", str(mp3_out),
                    ],
                    check=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
                timings[beat_id] = {
                    "duration": round(elapsed, 3),
                    "marks": marks,
                    "words": [],
                }
                print(f"[OK] {ch.name}/{args.lang}/{beat_id}.mp3 ({elapsed:.2f}s)")

        if not args.dry_run:
            t_js = out_audio / "timings.js"
            t_js.write_text(f"window.{timings_var} = {json.dumps(timings, ensure_ascii=False, indent=2)};\n", encoding="utf-8")
            print(f"[SAVED] {t_js}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
