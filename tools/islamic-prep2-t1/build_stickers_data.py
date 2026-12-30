"""Extract all 15 chapters' BOOK_STUDY.register({...}) objects into
site/islamic-prep2-t1/stickers/stickers-data.js + 30 curated Exam Traps.
"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE_BOOK = ROOT / "site" / "islamic-prep2-t1"
OUT_FILE = SITE_BOOK / "stickers" / "stickers-data.js"
OUT_FILE.parent.mkdir(parents=True, exist_ok=True)

UNITS = [
    {"unit": 1, "title": "الوحدة الأولى: بناء المجتمع المسلم", "color": "#38bdf8"},
    {"unit": 2, "title": "الوحدة الثانية: العفّة والسماحة", "color": "#2dd4bf"},
    {"unit": 3, "title": "الوحدة الثالثة: التوحيد", "color": "#f59e0b"},
]

CHAPTER_META = [
    (1, 1, "ch01", "من أسماء الله تعالى «الغني»"),
    (2, 1, "ch02", "سورة المنافقون + التفخيم والترقيق"),
    (3, 1, "ch03", "يُسر الإسلام في الصلاة"),
    (4, 1, "ch04", "أعمال الرسول ﷺ في المدينة + السيدة فاطمة الزهراء"),
    (5, 1, "ch05", "المسلم مهذّب النفس"),
    (6, 2, "ch06", "الإيمان بالقضاء والقدر"),
    (7, 2, "ch07", "سورة الجمعة (1–8) + الإظهار والإدغام"),
    (8, 2, "ch08", "الصلوات ذوات الأسباب"),
    (9, 2, "ch09", "المواطنة في مدينة الرسول ﷺ + السيدة عائشة"),
    (10, 2, "ch10", "المسلم عفيف اللسان"),
    (11, 3, "ch11", "التوحيد أساس الحرية"),
    (12, 3, "ch12", "سورة الجمعة (9–11) + الإقلاب والإخفاء"),
    (13, 3, "ch13", "من أحكام الصيام"),
    (14, 3, "ch14", "أحداث السنتين 7–8 هـ + أم المؤمنين أم سلمة"),
    (15, 3, "ch15", "المسلم متسامح مع الآخر"),
]

EXAM_TRAPS = {
    "ch01": [
        ("لا تخلط بين التوكل والتواكل!", "التوكل = الأخذ بالأسباب + اعتماد القلب على الله الغني. أما التواكل فهو الكسل وترك العمل!"),
        ("معنى «قحوط المطر» في الحديث!", "تعني تأخر المطر وانقطاعه (وليس شدة السيول)."),
    ],
    "ch02": [
        ("احفظ حروف التفخيم الدائم السبعة!", "مجموعة في: خُصَّ ضَغْطٍ قِظْ — وهي مفخمة في كل موضع!"),
        ("لام لفظ الجلالة «الله» ليست مفخمة دائماً!", "تُفخم بعد فتح أو ضم (قالَ الله)، وتُرقّق بعد كسر (بِسْمِ الله)."),
    ],
    "ch03": [
        ("فخ القصر: الصبح والمغرب لا يُقصران!", "القصر يكون للصلاة الرباعية فقط (الظهر والعصر والعشاء ← ركعتان)."),
        ("مسافة القصر في الكتاب المدرسي!", "تبدأ من ⁦81⁩ كم فأكثر مع نية سفر لا تزيد على 3 أيام."),
    ],
    "ch04": [
        ("عام ولادة السيدة فاطمة الزهراء!", "وُلدت عام إعادة بناء الكعبة (قبل البعثة بـ 5 سنوات)، وليس عام الفيل!"),
        ("مهر فاطمة وسنة وفاتها!", "مهرها درع علي بن أبي طالب، وتوفيت سنة ⁦11⁩ هـ بعد النبي ﷺ."),
    ],
    "ch05": [
        ("التزكية = تخلية + تحلية!", "لا يكفي ترك الرذيلة (الحسد/الكذب)، بل تحلّ بالفضيلة (الصدق/الصبر/العفو)."),
        ("الآية الدالة على فلاح التزكية!", "﴿قَدْ أَفْلَحَ مَن زَكَّاهَا﴾ وردت في سورة الشمس (آية 9–10)."),
    ],
    "ch06": [
        ("فخ الجبرية: الإنسان ليس مجبوراً على الكسل!", "الإنسان يملك حرية إرادة واختيار ضمن مشيئة الله ويجب أن يسعى بالأسباب."),
        ("علاقة الأسباب بالنتائج!", "النتائج مرتبطة بالسعي ومشيئة الله معاً — وليس بالحظ ولا بالسعي وحده."),
    ],
    "ch07": [
        ("فرق حروف الإظهار عن الإدغام!", "الإظهار 6 حروف حلق (ء هـ ع ح غ خ) لبُعد المخرج، والإدغام (يرملون): بغنة (ينمو) وبغير غنة (ل ر)."),
        ("شرط الإدغام: كلمتان لا كلمة واحدة!", "في كلمة واحدة مثل (دنيا، بنيان) يكون الحكم إظهاراً مطلقاً."),
    ],
    "ch08": [
        ("لا تخلط بين الكسوف والاستسقاء!", "الكسوف: ركعتان بكل ركعة ركوعان للتوبة. الاستسقاء: ركعتان في فضاء مفتوح لطلب الغيث."),
        ("صلاة التراويح vs الاستخارة!", "التراويح ليلية في رمضان؛ الاستخارة ركعتان غير الفريضة مع الدعاء عند الحيرة بين أمرين."),
    ],
    "ch09": [
        ("سنة وفد نصارى نجران!", "زاروا المدينة في السنة التاسعة للهجرة (9 هـ) واستقبلهم النبي ﷺ بالمسجد النبوي."),
        ("لا تخلط بين عدد أحاديث عائشة وأم سلمة!", "السيدة عائشة روت ⁦2210⁩ حديثاً (والزهري شهد بعلمها)، أما أم سلمة فروت نحو ⁦378⁩ حديثاً."),
    ],
    "ch10": [
        ("عفة اللسان ≠ الصمت الدائم!", "بل تعني طهارة الكلام من السوء: «فليقل خيراً أو ليصمت»."),
        ("الفرق بين الغيبة والنميمة!", "الغيبة ذكر المسلم بسوء في غيابه؛ والنميمة نقل الكلام لإشعال الفتن."),
    ],
    "ch11": [
        ("فخ: الحرية ≠ التحرر من الأوامر والنواهي!", "الحرية في الإسلام تعني التحرر من عبودية العباد والأهواء لا الفوضى."),
        ("موضع الآيات!", "﴿ليس كمثله شيء﴾ في الشورى (11)، والأسماء الحسنى في الحشر (22–24)."),
    ],
    "ch12": [
        ("عدد حروف الإخفاء الحقيقي = 15 حرفاً!", "المجموع: 6 إظهار + 6 إدغام + 1 إقلاب (ب) + 15 إخفاء = 28 حرفاً."),
        ("معنى «فاسعوا» في سورة الجمعة!", "تعني المضي بجد ونشاط ووقار (وليس الركض السريع!)."),
    ],
    "ch13": [
        ("المفطرات الحديثة: الحقنة المغذية فقط تفطر!", "أما الحقنة العضلية أو الوريدية غير المغذية والتبرع بالدم والعطر فلا تفطر."),
        ("القضاء مقابل الفدية!", "المسافر والمريض مؤقتاً: قضاء. الشيخ الكبير والمريض المزمن: فدية (إطعام مسكين)."),
    ],
    "ch14": [
        ("فرق بين أحداث 7 هـ و8 هـ!", "سنة 7 هـ: خيبر + عودة الحبشة + عمرة القضاء. سنة 8 هـ: مؤتة (خالد بن الوليد) + فتح مكة."),
        ("لقب أم سلمة واسمها!", "هند بنت أبي أمية المخزومية — لُقبت بـ «عاقلة قريش» ومشورتها حلت أزمة الحديبية."),
    ],
    "ch15": [
        ("التسامح ليس ضعفاً ولا تخاذلاً!", "بل هو قوة ضبط النفس وحكمة الكبار مع حفظ الحق والكرامة."),
        ("نطاق التسامح في الإسلام!", "مطلوب مع الجميع: المسلمين وغير المسلمين والأقارب والمختلفين."),
    ],
}

def extract_register_obj(html_text: str, ch_id: str):
    marker = "BOOK_STUDY.register("
    idx = html_text.find(marker)
    if idx < 0:
        raise ValueError(f"{ch_id}: BOOK_STUDY.register( not found")
    start = html_text.find("{", idx)
    depth = 0
    in_str = None
    esc = False
    for i in range(start, len(html_text)):
        ch = html_text[i]
        if in_str:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == in_str:
                in_str = None
            continue
        if ch in ("'", '"', "`"):
            in_str = ch
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return html_text[start : i + 1]
    raise ValueError(f"{ch_id}: unbalanced braces")

def eval_obj(obj_src: str):
    runner = "const fs=require('fs'),vm=require('vm');const s=fs.readFileSync(0,'utf8');process.stdout.write(JSON.stringify(vm.runInNewContext('('+s+')')));"
    proc = subprocess.run(["node", "-e", runner], input=obj_src, capture_output=True, text=True, encoding="utf-8")
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr)
    return json.loads(proc.stdout)

stickers = []
counts = {"trap": 0, "law": 0, "why": 0, "term": 0, "compare": 0}
chapters = []

for ch_num, unit_num, ch_id, ch_title in CHAPTER_META:
    chapters.append({"chapter": ch_num, "unit": unit_num, "chapterId": ch_id, "title": ch_title})
    html_text = (SITE_BOOK / ch_id / "index.html").read_text(encoding="utf-8")
    reg = eval_obj(extract_register_obj(html_text, ch_id))

    for i, (front, back) in enumerate(EXAM_TRAPS[ch_id], start=1):
        stickers.append({"id": f"{ch_id}-trap-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "trap", "badge": "⚠️ فخ امتحان", "front": front, "back": back})
        counts["trap"] += 1
    for i, lw in enumerate(reg.get("laws") or [], start=1):
        stickers.append({"id": f"{ch_id}-law-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "law", "badge": "📐 حكم / قاعدة", "front": f"{lw[0]}: {lw[1]}", "back": lw[2]})
        counts["law"] += 1
    for i, wh in enumerate(reg.get("whyList") or [], start=1):
        stickers.append({"id": f"{ch_id}-why-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "why", "badge": "💡 علّل وتدبّر", "front": wh[0], "back": wh[1]})
        counts["why"] += 1
    for i, tm in enumerate(reg.get("terms") or [], start=1):
        stickers.append({"id": f"{ch_id}-term-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "term", "badge": "📖 مفهوم / معنى", "front": f"{tm[0]} ({tm[1]})", "back": tm[2]})
        counts["term"] += 1
    for i, cp in enumerate(reg.get("comparisons") or [], start=1):
        rows_txt = " | ".join(" / ".join(str(v) for v in r) for r in (cp.get("rows") or []))
        stickers.append({"id": f"{ch_id}-cmp-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "compare", "badge": "⚖️ مقارنة", "front": cp.get("title", "مقارنة"), "back": rows_txt})
        counts["compare"] += 1

payload = {
    "bookSlug": "islamic-prep2-t1",
    "bookTitle": "التربية الدينية الإسلامية — الصف الثاني الإعدادي (الترم الأول)",
    "liveUrl": "https://saskw2010.github.io/papermorph-books/islamic-prep2-t1/",
    "units": UNITS,
    "chapters": chapters,
    "counts": counts,
    "stickers": stickers,
}
OUT_FILE.write_text("// مولّدة تلقائياً من ملخصات الدروس الـ 15 + 30 فخ امتحان.\nwindow.STICKERS_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(f"STICKERS_BUILT: {len(stickers)} stickers | {counts}")
