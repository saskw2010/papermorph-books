"""Build a chapter from one source file: content/linear-algebra-geometry/chNN/chapter.txt
-> site/.../chNN/index.html, content/.../chNN/narration.en.json and the chapter's answers in answers.json.

    python tools/linear-algebra-geometry/make.py ch02 [ch03 ...]

The source:
    %% meta        JSON: number, title, minutes, unit
    %% study       a JavaScript object: terms, laws, comparisons, whyList
    %% helpers     JavaScript for the whole chapter (optional)
    === id | Title
    > narration, with [[marks]]
    JavaScript of the scene (m and D are there; p is the panel)
    --- ask        JavaScript of the question (done is there), or the whole value with "ask =" in front
    --- answers    JSON list for e2e.py
Chapter 1 was written by hand and has no source file.
"""
import subprocess, tempfile, json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
BOOK = "linear-algebra-geometry"
SHELL = (ROOT / "site" / BOOK / "ch01" / "index.html").read_text(encoding="utf-8")
HEAD, TAIL = SHELL[:SHELL.index("<script>\n'use strict';")], "if (window.VOICE_PICK) window.VOICE_PICK.apply(CHAPTER);\nboot();\n</script>\n</body>\n</html>\n"
LAST = 20

def indent(code, n): return "\n".join((" " * n + ln if ln.strip() else "") for ln in code.strip("\n").split("\n"))

def build(ch):
    src = (ROOT / "content" / BOOK / ch / "chapter.txt").read_text(encoding="utf-8").replace("\r\n", "\n")
    top, *beats = re.split(r"^=== ", src, flags=re.M)
    part = dict((k.strip(), v) for k, v in re.findall(r"^%% (\w+)\n(.*?)(?=^%% |\Z)", top, flags=re.M | re.S))
    meta = json.loads(part["meta"])
    n = meta["number"]
    say, answers, out = {}, {}, []
    for b in beats:
        head, _, rest = b.partition("\n")
        bid, _, title = (x.strip() for x in head.partition("|"))
        code, ask = rest, None
        if "\n--- answers" in "\n" + code: code, _, a = code.partition("--- answers"); answers[bid] = json.loads(a)
        if "\n--- ask" in "\n" + code: code, _, ask = code.partition("--- ask")
        lines = code.split("\n")
        text = " ".join(ln[1:].strip() for ln in lines if ln.startswith(">"))
        code = "\n".join(ln for ln in lines if not ln.startswith(">")).strip("\n")
        if text: say[bid] = text
        for mark in set(re.findall(r"m\('(\w+)'\)", code)) - set(re.findall(r"\[\[(\w+)\]\]", text)): sys.exit(f"{ch} {bid}: the scene uses mark {mark}, the narration has none")
        run = f"(m, D) => {{\n    const p = panel(0);\n{indent(code, 4)}\n  }}" if code else "() => { panel(0); }"
        extra = ""
        if ask is not None:
            ask = ask.strip()
            extra = ", {\n    ask: " + (ask[5:].strip() if ask.startswith("ask =") else f"done => {ask}").replace("\n", "\n    ") + ",\n  }"
        elif bid == "finish": extra = ", { ask: finishCard }"
        out.append(f"  ['{bid}', {json.dumps(title, ensure_ascii=False)}, {run}{extra}],")
    js = f"""<script>
'use strict';
// Built from content/{BOOK}/{ch}/chapter.txt by tools/{BOOK}/make.py: change that file, then build again.
const CHAPTER = {{ number: {n}, title: {json.dumps(meta['title'], ensure_ascii=False)}, minutes: {meta['minutes']}, language: 'en'{f", next: '../ch{n + 1:02d}/'" if n < LAST else ''} }};
const {{ C, tx, mx, para, pill, matrix, system, plane, space, expr, warp, sets, mat, colv, f }} = LA;
BOOK_STUDY.configure({{ slug: '{BOOK}', labTag: {json.dumps(meta.get('lab', '🧪 Lab'), ensure_ascii=False)}, tabLabels: {{ terms: 'Definitions', laws: 'Rules', comparisons: 'Comparisons', why: 'Why & what if' }} }});
BOOK_STUDY.register({{ title: {json.dumps(f"Chapter {n}: {meta['title']}", ensure_ascii=False)}, subtitle: {json.dumps(meta['unit'], ensure_ascii=False)}, ...{part['study'].strip()} }});

{part.get('helpers', '').strip()}

const BEATS = [
""" + "\n\n".join(out) + "\n].map(([id, title, run, extra]) => ({ id, title, run, ...extra }));\n\n" + TAIL
    head = re.sub(r"<title>.*?</title>", f"<title>Chapter {n}: {meta['title']} | Linear Algebra and Geometry</title>", HEAD)
    t = Path(tempfile.gettempdir()) / f"la-{ch}.js"; t.write_text(js.split("<script>", 1)[1].split("</script>")[0], encoding="utf-8")   # a name clash or a typing slip stops here
    bad = subprocess.run(["node", "--check", str(t)], capture_output=True, text=True, encoding="utf-8").stderr; t.unlink()
    if bad: sys.exit(f"{ch}: {bad[:600]}")
    site = ROOT / "site" / BOOK / ch; site.mkdir(parents=True, exist_ok=True)
    (site / "index.html").write_text(head + js, encoding="utf-8", newline="\n")
    say = {"voice": "en-US-JennyNeural", "rate": "-4%", "beats": say}
    (ROOT / "content" / BOOK / ch / "narration.en.json").write_text(json.dumps(say, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
    f = Path(__file__).parent / "answers.json"; al = json.loads(f.read_text(encoding="utf-8")); al[ch] = answers
    f.write_text("{\n" + ",\n".join(f"  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}" for k, v in sorted(al.items())) + "\n}\n", encoding="utf-8", newline="\n")
    print(ch, len(beats), "beats,", sum(len(t.split()) for t in say["beats"].values()), "words")

for c in sys.argv[1:]: build(c)
