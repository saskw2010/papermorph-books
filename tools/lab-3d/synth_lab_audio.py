"""Synthesize 8 Arabic dual-voice narration MP3s (4 experiments x 2 voices: Salma & Hamed)
and emit site/lab-3d/audio/scripts.js for the 3D Lab Builder & Animated Teacher Avatar.
"""
import asyncio
import json
import subprocess
from pathlib import Path

BASE = Path(r"e:\antigravity_workspace\papermorph-books\site\lab-3d")
SCRIPTS = {
    "chem": {
        "title": "كيمياء 3D — تفاعل التعادل (حمض + قاعدة)",
        "tts": "أهلاً بكم في معمل الكيمياء ثلاثي الأبعاد! هنا لدينا حمض الهيدروكلوريك الأحمر وهيدروكسيد الصوديوم الأزرق. عند مزجهما يحدث تفاعل التعادل فتنتج ملح الطعام والماء وتنطلق حرارة. جرّب تحريك مؤشر تركيز الحمض والقاعدة لتلاحظ تغيّر لون المحلول، ومقياس الرقم الهيدروجيني، وتصاعد الفقاعات وارتفاع درجة الحرارة!",
        "display": "تفاعل التعادل: ⁦HCl + NaOH → NaCl + H₂O + حرارة⁩ — حرّك تركيز الحمض والقاعدة لتشاهد تغيّر ⁦pH⁩ واللون وتصاعد الفقاعات والحرارة!",
    },
    "math": {
        "title": "رياضيات 3D — المجسمات وتفكيك الشبكة",
        "tts": "في مختبر الرياضيات ثلاثي الأبعاد يمكنك تدوير المكعب والهرم الرباعي والأسطوانة من كل زاوية! اسحب شريط تفكيك الشبكة لترى كيف ينفتح المجسم أمامك إلى أوجه هندسية مسطّحة، وغيّر الأبعاد لتشاهد الحساب اللحظي للحجم والمساحة السطحية الكلية.",
        "display": "المجسمات ثلاثية الأبعاد وتفكيك الشبكة (⁦Net Unfold⁩) — بدّل بين المكعب والهرم والأسطوانة واسحب الشريط لمشاهدة ⁦V⁩ و⁦SA⁩ لحظياً!",
    },
    "matter": {
        "title": "علوم 3D — حالات المادة وحركة الجزيئات",
        "tts": "شاهد داخل هذه الغرفة الزجاجية كيف تتغيّر حركة الجزيئات في حالات المادة الثلاث! عند التبريد تحت الصفر تهتز الجزيئات في شبكة بلورية صلبة، وفي الحالة السائلة تنزلق فوق بعضها بحرية، وعند الغليان فوق مئة درجة مئوية تنطلق بسرعة كبيرة في كامل الفراغ كغاز نشط.",
        "display": "حالات المادة الثلاث: صلب (⁦< 0°C⁩) ← سائل (⁦0–99°C⁩) ← غاز (⁦≥ 100°C⁩) — ارفع الحرارة لتشاهد حركة الجزيئات والطاقة الحركية!",
    },
    "textile": {
        "title": "النسيج 3D — ماكينة الغزل والسلامة المهنية",
        "tts": "هذا نموذج ثلاثي الأبعاد لماكينة الغزل والنسيج. راقب الدرافيل المتعاكسة ونقطة الانحشار الحمراء المتوهجة بينهما! لا تفك الحاجز الواقي أبداً والماكينة تعمل. عند الطوارئ اضغط زر الإيقاف الطارئ، وقبل أي صيانة ثبّت قفل عزل الطاقة لوتو لإيقاف الماكينة وحماية حياتك.",
        "display": "نموذج ماكينة النسيج ⁦3D⁩ — الدرافيل المتقابلة، نقطة الانحشار، الحاجز الواقي، زر ⁦E-Stop⁩، وقفل عزل الطاقة ⁦LOTO⁩!",
    },
}

VOICES = [
    ("ar", "ar-EG-SalmaNeural", "-2%"),
    ("ar-m", "ar-SA-HamedNeural", "-2%"),
]


def dur_of(path: Path) -> float:
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(r.stdout.strip())


async def main():
    import edge_tts
    out_meta = {}
    for lang, voice, rate in VOICES:
        d = BASE / "audio" / lang
        d.mkdir(parents=True, exist_ok=True)
        for key, item in SCRIPTS.items():
            mp3 = d / f"{key}.mp3"
            for att in range(1, 4):
                try:
                    comm = edge_tts.Communicate(item["tts"], voice, rate=rate)
                    await comm.save(str(mp3))
                    break
                except Exception as e:
                    if att == 3:
                        raise
                    print(f"retry {att} {lang}/{key}: {e}")
                    await asyncio.sleep(2)
            dur = round(dur_of(mp3), 3)
            out_meta.setdefault(key, {
                "title": item["title"],
                "display": item["display"],
                "text": item["tts"],
                "durs": {},
            })
            out_meta[key]["durs"][lang] = dur
            # Split into readable Arabic subtitle cues
            if "cues" not in out_meta[key]:
                parts = [p.strip() for p in item["tts"].replace("!", ".").replace("؟", "؟|").split(".") if p.strip()]
                flat = []
                for p in parts:
                    flat.extend([x.strip() for x in p.split("|") if x.strip()])
                out_meta[key]["cueTexts"] = flat
            print(f"OK {lang}/{key}.mp3 ({dur:.2f}s)")

    js_path = BASE / "audio" / "scripts.js"
    js_path.write_text("window.LAB_SCRIPTS = " + json.dumps(out_meta, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print("LAB_SCRIPTS_OK:", js_path)


if __name__ == "__main__":
    asyncio.run(main())
