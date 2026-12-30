"""Build site/arabic-prep2-t1/stickers/stickers-data.js (180 cards incl. 24 curated exam traps)
directly from LESSONS in tools/arabic-prep2-t1/build_chapters.py.
"""
import json
import pathlib
from collections import Counter

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
OUT_FILE = ROOT / "site" / "arabic-prep2-t1" / "stickers" / "stickers-data.js"
OUT_FILE.parent.mkdir(parents=True, exist_ok=True)

bc_text = (ROOT / "tools" / "arabic-prep2-t1" / "build_chapters.py").read_text(encoding="utf-8")
ns = {}
exec(bc_text[:bc_text.index("dist = Counter()")], ns)
LESSONS = ns["LESSONS"]

UNITS = [
    {"unit": 1, "title": "الوحدة الأولى: انتمائي قوّتي", "color": "#fb7185"},
    {"unit": 2, "title": "الوحدة الثانية: بيئتي مسئوليتي", "color": "#34d399"},
    {"unit": 3, "title": "الوحدة الثالثة: علمٌ وقيم", "color": "#f59e0b"},
]

EXAM_TRAPS = {
    "ch01": [
        ("لا تخلط بين «احتدم» ومضادها!", "احتدم = اشتدّ وعظم. أما مضادها فهو هدأ وفتر."),
        ("جمع «قسيمة» ومكان ميلاد آمنة دهشان!", "الجمع: قسائم · الميلاد: ⁦1925⁩م في عزبة أبي دهشان بالإسماعيلية."),
    ],
    "ch02": [
        ("فخ الإعراب والبناء: هذين وهاتين واللذين واللتين!", "جميع أسماء الإشارة والموصولة مبنية ما عدا المثنى منها + «أيّ» فهي معربة!"),
        ("استثناءات الألف اللينة في الأسماء الأعجمية!", "تُكتب ألفاً ما عدا 4 كلمات تُكتب (ى): موسى · عيسى · كسرى · بخارى."),
    ],
    "ch03": [
        ("فخ نون النسوة ونون التوكيد!", "نون النسوة ← مبني على السكون (يحققْنَ). نون التوكيد ← مبني على الفتح (لأدافعَنَّ)."),
        ("فعل الأمر يُبنى على ما يُجزم به مضارعه!", "ارتقِ (حذف حرف العلة) · اعتزّي (حذف النون) · افتخرْ (السكون)."),
    ],
    "ch04": [
        ("معنى «قوتنا» و«ظمي» في نص أحمد رامي!", "قوتنا = طعامنا (ج: أقوات) · ظمي = عطشان (ض: مرتوٍ)."),
        ("لماذا حُذفت أداة النداء في «بني الحمى»؟", "للدلالة على القرب والمحبة واستنهاض الهمم."),
    ],
    "ch05": [
        ("فرق بين بردية إيبور ونقوش الكرنك!", "إيبور: حذرت من الفوضى والجفاف. الكرنك: وصّت بعدم تلويث النيل."),
        ("تاريخ اليوم العالمي للبيئة!", "5 يونيو عام ⁦1973⁩م (أقرّته الأمم المتحدة)."),
    ],
    "ch06": [
        ("الاقتصاد الأخضر vs الاقتصاد الأزرق!", "الأخضر: الطاقة النظيفة والسيارات الكهربائية. الأزرق: البحار والشعب المرجانية بالبحر الأحمر."),
        ("قرية تونس النموذجية!", "تابعة لمحافظة الفيوم ضمن مبادرة «حياة كريمة»."),
    ],
    "ch07": [
        ("فخ إملائي شهير: «إلى» ≠ «إلا»!", "إلى (بألف لينة ى) = حرف جر. إلا = أداة استثناء!"),
        ("علامة الجزم في «من يعلُ تسمُ منزلته»!", "حذف حرف العلة (الواو) لا السكون!"),
    ],
    "ch08": [
        ("معنى «الأصيل» و«النُّضار» و«السندس»!", "الأصيل: قبيل الغروب · النُّضار: الذهب · السندس: الحرير الناعم."),
        ("لقب محمود غنيم وديوانه!", "«شاعر الريف» — ديوان «صرخة في وادٍ» (⁦1901–1972⁩م)."),
    ],
    "ch09": [
        ("معنى «ظلّ إنسان» عند د. هانم أحمد!", "تابع مقلّد فاقد لمبادئه يتصرف كرد فعل لأفعال الآخرين."),
        ("مضاد «جفاء» ومضاد «مثقلة»!", "جفاء × مودة ولطف · مثقلة × خفيفة ومرتاحة."),
    ],
    "ch10": [
        ("فخ أدوات الشرط غير الجازمة!", "إذا · لو · كلّما · لمّا لا تجزم المضارع: قل «لو نعيشُ» لا «لو نَعِشْ»!"),
        ("اختبار التاء المربوطة (ة) والهاء (ه)!", "حرّك الكلمة وصلاً: المربوطة تُنطق تاءً (ة)، والهاء تبقى هاءً (ه)."),
    ],
    "ch11": [
        ("فخ ضمير «نا» في الإعراب!", "في «أمّتنا» ← مضاف إليه (جر). في «خُلِقْنا» ← نائب فاعل (رفع)!"),
        ("«تعلّمي» vs «تعلّمْنَ»!", "تعلّمي (حذف النون) · تعلّمْنَ (السكون لاتصاله بنون النسوة)."),
    ],
    "ch12": [
        ("موضع ميلاد ووفاة الإمام الشافعي!", "وُلد بغزة فلسطين (⁦150⁩هـ) وتوفي بالقاهرة مصر (⁦204⁩هـ)."),
        ("التصريع والاستفهام الاستنكاري!", "المعالي / الليالي (تصريع) · «تروم العزّ ثم تنام ليلاً» (استفهام استنكاري)."),
    ],
}

TYPE_META = {
    "term": ("مفردة / معنى", "#fb7185"),
    "law": ("قاعدة نحوية/إملائية", "#f59e0b"),
    "why": ("سؤال وجواب / جماليات", "#38bdf8"),
    "compare": ("مقارنة سريعة", "#34d399"),
    "trap": ("فخ امتحان ⚠️", "#f87171"),
}

stickers = []
counts = Counter()

for les in LESSONS:
    ch_id = f"ch{les['num']:02d}"
    for i, v in enumerate(les["vocab"], 1):
        stickers.append({
            "id": f"ar-{ch_id}-t{i}", "unit": les["unit"], "chapter": les["num"],
            "chapterId": ch_id, "chapterTitle": les["title"],
            "type": "term", "badge": TYPE_META["term"][0], "color": TYPE_META["term"][1],
            "front": v[0], "formula": v[1], "back": v[2],
        })
        counts["term"] += 1
    for i, lw in enumerate(les["laws"], 1):
        stickers.append({
            "id": f"ar-{ch_id}-l{i}", "unit": les["unit"], "chapter": les["num"],
            "chapterId": ch_id, "chapterTitle": les["title"],
            "type": "law", "badge": TYPE_META["law"][0], "color": TYPE_META["law"][1],
            "front": lw[0], "formula": lw[1], "back": lw[2],
        })
        counts["law"] += 1
    for i, w in enumerate(les["why"], 1):
        stickers.append({
            "id": f"ar-{ch_id}-w{i}", "unit": les["unit"], "chapter": les["num"],
            "chapterId": ch_id, "chapterTitle": les["title"],
            "type": "why", "badge": TYPE_META["why"][0], "color": TYPE_META["why"][1],
            "front": w[0], "formula": "", "back": w[1],
        })
        counts["why"] += 1
    cmp_tb = les["comparison"]
    cmp_txt = " | ".join(" : ".join(r) for r in cmp_tb["rows"][:3])
    stickers.append({
        "id": f"ar-{ch_id}-c1", "unit": les["unit"], "chapter": les["num"],
        "chapterId": ch_id, "chapterTitle": les["title"],
        "type": "compare", "badge": TYPE_META["compare"][0], "color": TYPE_META["compare"][1],
        "front": cmp_tb["title"], "formula": " / ".join(cmp_tb["headers"]), "back": cmp_txt,
    })
    counts["compare"] += 1
    for i, tr in enumerate(EXAM_TRAPS[ch_id], 1):
        stickers.append({
            "id": f"ar-{ch_id}-x{i}", "unit": les["unit"], "chapter": les["num"],
            "chapterId": ch_id, "chapterTitle": les["title"],
            "type": "trap", "badge": TYPE_META["trap"][0], "color": TYPE_META["trap"][1],
            "front": tr[0], "formula": "", "back": tr[1],
        })
        counts["trap"] += 1

chapters_meta = [
    {"chapter": les["num"], "unit": les["unit"], "chapterId": f"ch{les['num']:02d}", "title": les["title"]}
    for les in LESSONS
]

payload = {
    "bookSlug": "arabic-prep2-t1",
    "bookTitle": "اللغة العربية — الصف الثاني الإعدادي (الترم الأول)",
    "liveUrl": "https://saskw2010.github.io/papermorph-books/arabic-prep2-t1/",
    "total": len(stickers),
    "counts": dict(counts),
    "units": UNITS,
    "chapters": chapters_meta,
    "stickers": stickers,
}

OUT_FILE.write_text(
    "window.STICKERS_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8",
)
print(f"ARABIC_STICKERS_BUILT: {len(stickers)} | DIST: {dict(counts)}")
