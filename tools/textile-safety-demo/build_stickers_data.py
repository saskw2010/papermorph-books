"""Generate window.STICKERS_DATA for textile-safety-demo (16 safety cards incl. 3 fatal traps)."""
import json
import pathlib
import subprocess
from collections import Counter

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
OUT = ROOT / "site" / "textile-safety-demo" / "stickers" / "stickers-data.js"
CH_TITLE = "السلامة المهنية وحماية العامل أثناء تشغيل ماكينات الغزل والنسيج"

RAW = [
    # 5 term cards
    ("term", "معدات الوقاية (\u2066PPE\u2069)", "وقاية شخصية", "واقيات السمع (≥ \u206685 dB\u2069)، كمامة \u2066N95\u2069، نظارة، حذاء أمان، وأفرول محكم بلا أطراف سائبة."),
    ("term", "نقاط الانحشار (\u2066Nip Points\u2069)", "خطر ميكانيكي", "منطقة التقاء درافيل أو تروس أو سيور متقابلة تسحب اليد أو الملابس خلال أجزاء من الثانية."),
    ("term", "العزل والقفل (\u2066LOTO\u2069)", "إجراء صيانة", "فصل مصدر الطاقة وقفله بقفل شخصي ووضع بطاقة تحذير قبل فتح أي غطاء أو صيانة الماكينة."),
    ("term", "الحاجز الواقي و\u2066E-Stop\u2069", "حماية هندسية", "غطاء يمنع الوصول للأجزاء الدوّارة، وزر أحمر فطري يوقف الماكينة فوراً عند الطوارئ."),
    ("term", "تغبّر الرئة القطني", "خطر بيئي", "التهابات وضيق تنفس مزمن ناتج عن استنشاق غبار وألياف القطن الدقيقة داخل صالات الغزل."),
    # 3 law cards
    ("law", "فحص أول دقيقتين قبل التشغيل", "القاعدة 1", "تأكّد من ثبات الحواجز الواقية، سلامة زر \u2066E-Stop\u2069، خلوّ الماكينة من الأدوات، وارتداء \u2066PPE\u2069 كاملة."),
    ("law", "خطوات \u2066LOTO\u2069 الخمس", "القاعدة 2", "إبلاغ ← إيقاف ← فصل الطاقة ← قفل وبطاقة شخصية ← تحقّق من صفر الطاقة قبل الصيانة."),
    ("law", "حد الضوضاء الآمن للسمع", "≥ \u206685 dB\u2069", "عند وصول مستوى الضوضاء إلى \u206685 dB\u2069 فأكثر داخل الصالة تصبح واقيات السمع إلزامية طوال الوردية."),
    # 3 why cards
    ("why", "لماذا لا نكتفي بزر الإيقاف العادي عند الصيانة؟", "LOTO", "لمنع أي زميل من إعادة تشغيل الماكينة بالخطأ أثناء وجود الفني داخل منطقة التروس."),
    ("why", "لماذا نمنع الماء مع حرائق اللوحات الكهربائية؟", "إطفاء آمن", "لأن الماء موصّل للكهرباء ويسبّب صعقاً كهربائياً قاتلاً؛ نستخدم \u2066CO₂\u2069 أو البودرة الجافة."),
    ("why", "لماذا نستخدم الشفط الصناعي بدل الهواء المضغوط؟", "مكافحة الوبر", "لأن الهواء المضغوط ينشر الغبار نحو الرئة والعين ويرفع خطر اشتعال حرائق الوبر."),
    # 2 compare cards
    ("compare", "تشابك خيط أثناء الدوران: خطأ vs صواب", "مقارنة", "خطأ: سحب الخيط باليد والماكينة تدور. صواب: إيقاف كامل / \u2066E-Stop\u2069 وعزل الطاقة أولاً."),
    ("compare", "تنظيف الماكينة: هواء مضغوط vs شفط صناعي", "مقارنة", "خطأ: مسدس الهواء المضغوط. صواب: الشفط الصناعي مع ارتداء كمامة \u2066N95\u2069 ونظارة."),
    # 3 fatal workplace traps
    ("trap", "فخ قاتل: ارتداء ملابس فضفاضة أو خواتم", "تحذير حاسم", "الأكمام السائبة والشعر الطويل والخواتم تنسحب داخل نقاط الانحشار في لحظة واحدة!"),
    ("trap", "فخ قاتل: فكّ أو تجاوز الحاجز الواقي", "تحذير حاسم", "يُمنع منعاً باتاً تشغيل ماكينة الغزل أو النول بدون الحاجز الواقي المغلق."),
    ("trap", "فخ قاتل: استخدام الماء على حريق لوحة كهربائية", "تحذير حاسم", "فصل الكهرباء أولاً واستخدام طفاية \u2066CO₂\u2069 أو البودرة الجافة — الماء يعرّضك للصعق!"),
]

BADGES = {
    "term": ("مصطلح / خطر", "#38bdf8"),
    "law": ("قاعدة ذهبية", "#f59e0b"),
    "why": ("لماذا؟", "#a78bfa"),
    "compare": ("صح vs خطأ", "#34d399"),
    "trap": ("فخ قاتل!", "#f87171"),
}

stickers = []
counts = Counter()
for idx, (stype, front, formula, back) in enumerate(RAW, start=1):
    counts[stype] += 1
    badge, color = BADGES[stype]
    stickers.append({
        "id": f"tex-ch01-{stype}-{idx}",
        "unit": 1,
        "chapter": 1,
        "chapterId": "ch01",
        "chapterTitle": CH_TITLE,
        "type": stype,
        "badge": badge,
        "color": color,
        "front": front,
        "formula": formula,
        "back": back,
    })

payload = {
    "bookSlug": "textile-safety-demo",
    "bookTitle": "مادة تجريبية: النسيج — السلامة المهنية",
    "liveUrl": "https://saskw2010.github.io/papermorph-books/textile-safety-demo/",
    "total": len(stickers),
    "counts": dict(counts),
    "units": [
        {"unit": 1, "title": "الوحدة التجريبية: السلامة المهنية في مصانع الغزل والنسيج", "color": "#f59e0b"}
    ],
    "chapters": [
        {"chapter": 1, "unit": 1, "chapterId": "ch01", "title": CH_TITLE}
    ],
    "stickers": stickers,
}

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text("window.STICKERS_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")

res = subprocess.run(["node", "--check", str(OUT)], capture_output=True, text=True)
if res.returncode != 0:
    raise SystemExit(f"NODE_CHECK_FAILED:\n{res.stderr}")
print(f"STICKERS_DATA_OK | TOTAL: {len(stickers)} | COUNTS: {dict(counts)} | NODE_CHECK: OK")
