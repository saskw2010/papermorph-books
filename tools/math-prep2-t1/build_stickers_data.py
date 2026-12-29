"""Extract all 17 chapters' BOOK_STUDY.register({...}) objects into stickers/stickers-data.js
and append 34 curated Exam Traps (2 per chapter) for exam-night rapid revision.
Uses Node.js vm to evaluate each JS object literal with 100% fidelity (UTF-8 & Unicode isolates).
"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE_BOOK = ROOT / "site" / "math-prep2-t1"
OUT_FILE = SITE_BOOK / "stickers" / "stickers-data.js"
OUT_FILE.parent.mkdir(parents=True, exist_ok=True)

UNITS = [
    {"unit": 1, "title": "الوحدة الأولى: الأعداد والعمليات عليها", "color": "#38bdf8"},
    {"unit": 2, "title": "الوحدة الثانية: الجبر — التحليل", "color": "#f59e0b"},
    {"unit": 3, "title": "الوحدة الثالثة: الهندسة", "color": "#34d399"},
    {"unit": 4, "title": "الوحدة الرابعة: الإحصاء", "color": "#a78bfa"},
]

CHAPTER_META = [
    (1, 1, "ch01", "الأعداد الحقيقية"),
    (2, 1, "ch02", "الفترات والعمليات عليها"),
    (3, 1, "ch03", "العمليات على الأعداد الحقيقية"),
    (4, 1, "ch04", "قوانين الجذور التربيعية والتكعيبية"),
    (5, 1, "ch05", "قوانين الأسس في الأعداد الحقيقية"),
    (6, 2, "ch06", "التحليل بإخراج العامل المشترك الأكبر"),
    (7, 2, "ch07", "تحليل ثلاثية الحدود"),
    (8, 2, "ch08", "تحليل الحالات الخاصة"),
    (9, 2, "ch09", "التحليل بالتقسيم"),
    (10, 3, "ch10", "التطابق"),
    (11, 3, "ch11", "نظرية فيثاغورس وعكسها"),
    (12, 3, "ch12", "تطبيقات التوازي"),
    (13, 3, "ch13", "متوسطات المثلث"),
    (14, 3, "ch14", "المثلث المتساوي الساقين"),
    (15, 3, "ch15", "الزوايا الداخلة والخارجة للمضلعات"),
    (16, 4, "ch16", "الجدول التكراري المتجمع الصاعد"),
    (17, 4, "ch17", "مقاييس النزعة المركزية"),
]

# 34 high-yield exam traps (2 per lesson)
EXAM_TRAPS = {
    "ch01": [
        ("فخ √(−9) مقابل ∛(−8) في الأعداد الحقيقية!", "الجذر التربيعي لعدد سالب مثل \u2066√(−9)\u2069 لا ينتمي إلى \u2066R\u2069، بينما الجذر التكعيبي للعدد السالب موجود دائماً: \u2066∛(−8) = −2 ∈ Z ⊂ R\u2069."),
        ("احذر من «π» و«0.333…»!", "العدد \u2066π\u2069 غير نسبي (\u2066Q\\\u2069) لأن \u206622/7\u2069 مجرد تقريب! أما العدد العشري الدائري \u20660.3̄ = 1/3\u2069 فهو نسبي (\u2066Q\u2069)."),
    ],
    "ch02": [
        ("فخ الفرق بين الفترات: [a, b] \\ {a, b}!", "عند حذف الطرفين المغلقين من فترة مغلقة تصبح فترة مفتوحة \u2066]a, b[\u2069؛ أما إذا كانت الفترة مفتوحة أصلاً فلا تتغير."),
        ("اتجاه الأقواس عند ما لا نهاية (±∞)!", "عند \u2066∞\u2069 و\u2066−∞\u2069 القوس مفتوح دائماً! لا تكتب أبداً قوساً مغلقاً بجانب \u2066∞\u2069، ودائماً اكتب العدد الأصغر على اليسار."),
    ],
    "ch03": [
        ("خطأ شائع: √a + √b ≠ √(a + b)!", "لا يمكن جمع جذور غير متشابهة تحت جذر واحد! مثلاً \u2066√9 + √16 = 3 + 4 = 7\u2069 بينما \u2066√25 = 5\u2069."),
        ("المعكوس الضربي لـ (√a − √b)!", "اضرب في المرافق \u2066(√a + √b)\u2069 ليكون المقام عدداً نسبياً: \u2066(√a − √b)(√a + √b) = a − b\u2069."),
    ],
    "ch04": [
        ("فخ التبسيط: √(a²) = |a| وليس a!", "عندما يكون \u2066a\u2069 سالباً، فإن \u2066√((−5)²) = √25 = 5 = |−5|\u2069! أما \u2066∛(a³) = a\u2069 دائماً بنفس الإشارة."),
        ("فخ إزالة الجذر من المقام التكعيبي!", "لجعل \u20661/∛2\u2069 صحيح المقام، اضرب في \u2066∛4/∛4\u2069 وليس \u2066∛2/∛2\u2069 لأن \u2066∛2 × ∛4 = ∛8 = 2\u2069."),
    ],
    "ch05": [
        ("فخ الأس السالب: a⁻ⁿ ≠ −aⁿ!", "الأس السالب يقلب العدد ولا يغيّر إشارته! فمثلاً \u20662⁻³ = 1/8\u2069 وليس \u2066−8\u2069."),
        ("احذر من (−3)² مقابل −3²!", "وجود القوس مهم جداً: \u2066(−3)² = +9\u2069 لأن السالب مرفوع للأس، أما \u2066−3² = −9\u2069 لأن الأس على \u20663\u2069 فقط."),
    ],
    "ch06": [
        ("فخ نسيان «1» عند إخراج الحد كاملاً كـ ع.م.أ!", "في \u20663x² + 3x\u2069 عند إخراج \u20663x\u2069 يكون الناتج \u20663x(x + 1)\u2069 وليس \u20663x(x)\u2069! تحقق دائماً بإعادة الضرب."),
        ("العامل المشترك للأسس هو الأس الأصغر!", "بين \u2066x⁵\u2069 و\u2066x³\u2069 و\u2066x²\u2069 نخرج \u2066x²\u2069 (أصغر أس موجود في كل الحدود)."),
    ],
    "ch07": [
        ("لا تنسَ ع.م.أ قبل تحليل ثلاثية الحدود!", "إذا كان معامل \u2066x²\u2069 أكبر من 1 (مثل \u20662x² + 10x + 12\u2069) افحص أولاً إخراج ع.م.أ ليصبح أبسط: \u20662(x + 2)(x + 3)\u2069."),
        ("قاعدة الإشارات في x² + bx + c!", "إذا كانت \u2066c\u2069 موجبة فالإشارتان متشابهتان (مثل \u2066b\u2069)؛ أما إذا كانت \u2066c\u2069 سالبة فالإشارتان مختلفتان والكبير يأخذ إشارة \u2066b\u2069."),
    ],
    "ch08": [
        ("فخ مجموع مربعين: x² + 9 لا يُحلّل في R!", "فرق بين مربعين \u2066x² − 9 = (x − 3)(x + 3)\u2069 يُحلّل، أما مجموع المربعين \u2066x² + 9\u2069 فأولي في الأعداد الحقيقية!"),
        ("لا تنسَ الحد الأوسط في المربع الكامل!", "\u2066(a + b)² = a² + 2ab + b²\u2069 وليس \u2066a² + b²\u2069! وتأكد أن الحد الأوسط يساوي \u2066±2√(الأول × الثالث)\u2069."),
    ],
    "ch09": [
        ("تحقّق من الإشارة السالبة عند التجميع!", "عند وضع قوسين بعد إشارة سالب مثل \u2066−3x − 12\u2069 تتحول إلى \u2066−3(x + 4)\u2069 وليس \u2066−3(x − 4)\u2069!"),
        ("متى نجمع 3 حدود + حد واحد؟", "عندما تكوّن 3 حدود مربعاً كاملاً والرابع مربعاً سالباً؛ فتُحلّل فرق بين مربعين مثل \u2066(x + 2)² − y²\u2069."),
    ],
    "ch10": [
        ("فخ التطابق: ضلعان وزاوية غير محصورة لا يكفي!", "يشترط في \u2066SAS\u2069 أن تكون الزاوية **محصورة** بين الضلعين؛ و\u2066SSA\u2069 ليست حالة تطابق عامة."),
        ("ثلاث زوايا متساوية (AAA) تعني تشابهاً لا تطابقاً!", "قد تتساوى زوايا مثلثين وتختلف أطوال الأضلاع؛ لا بد من تساوي ضلع واحد على الأقل للتطابق."),
    ],
    "ch11": [
        ("الوتر هو أطول ضلع ويقابل الزاوية القائمة!", "عند حساب ضلع قائمة نستخدم **الطرح**: \u2066a² = c² − b²\u2069، وعند حساب الوتر نستخدم **الجمع**: \u2066c² = a² + b²\u2069."),
        ("لا تنسَ أخذ الجذر التربيعي في النهاية!", "بعد حساب \u2066c² = 25\u2069 فإن طول الوتر \u2066c = 5\u2069 وليس \u206625\u2069! وتذكّر الثلاثيات الشهيرة: \u20663-4-5\u2069 و\u20665-12-13\u2069."),
    ],
    "ch12": [
        ("الفرق بين التبادل والتناظر والتداخل!", "التبادل (Z) متساويان · التناظر (F) متساويان · التداخل (U) مجموعهما \u2066180°\u2069 (متكاملتان وليستا متساويتين!)."),
        ("شرط استخدام نتائج التوازي في البرهان!", "لا تقل أبداً «الزاويتان متبادلتان إذن متساويتان» قبل أن تذكر أولاً أن المستقيمين متوازيان مع تسمية القاطع."),
    ],
    "ch13": [
        ("فخ النسبة 1 : 2 من جهة القاعدة مقابل الرأس!", "نقطة تقاطع المتوسطات تقسم المتوسط بنسبة \u20661 : 2\u2069 من جهة **القاعدة** و\u20662 : 1\u2069 من جهة **الرأس** (أي \u20661/3\u2069 و\u20662/3\u2069 من الطول الكلي)."),
        ("عكس نظرية المتوسط الخارج من القائمة!", "إذا كان طول المتوسط الخارج من رأس يساوي نصف طول الضلع المقابل، فإن زاوية هذا الرأس قائمة (\u206690°\u2069)."),
    ],
    "ch14": [
        ("ميز بين زاوية الرأس وزاوية القاعدة!", "في المثلث المتساوي الساقين، زاويتا **القاعدة** متساويتان وحادتان دائماً؛ أما زاوية الرأس فقد تكون حادة أو قائمة أو منفرجة!"),
        ("مثلث متساوي الساقين + زاوية 60° = متساوي الأضلاع!", "إذا كان قياس إحدى زوايا المثلث المتساوي الساقين \u206660°\u2069 (رأساً أو قاعدة) يصبح فوراً مثلثاً متساوي الأضلاع."),
    ],
    "ch15": [
        ("مجموع الزوايا الخارجة لأي مضلع محدّب = 360° ثابت!", "سواء كان مثلثاً أو خماسياً أو عشرياً، مجموع قياسات الزوايا الخارجة (واحدة عند كل رأس) دائماً \u2066360°\u2069!"),
        ("الفرق بين مجموع الزوايا الداخلة وقياس زاوية واحدة للمنتظم!", "المجموع = \u2066(n − 2) × 180°\u2069، أما الزاوية الواحدة للمضلع المنتظم = \u2066[(n − 2) × 180°] ÷ n\u2069."),
    ],
    "ch16": [
        ("في الجدول المتجمع الصاعد: آخر تكرار = المجموع الكلي!", "يبدأ أول صف عند «أقل من الحد الأدنى للأولى» بتكرار \u20660\u2069، وينتهي آخر صف بـ **المجموع الكلي للتكرارات**."),
        ("المنحنى الصاعد لا ينخفض أبداً!", "لأنه يمثّل تكرارات متجمعة، يجب أن يكون متزايداً (أو ثابتاً) من اليسار إلى اليمين عند الرسم بالحد الأعلى للمجموعة."),
    ],
    "ch17": [
        ("الوسط الحسابي يستخدم مراكز المجموعات (x)!", "مركز المجموعة = \u2066(الحد الأدنى + الحد الأعلى) ÷ 2\u2069، ثم \u2066x̄ = Σ(f × x) ÷ Σf\u2069 (ولا يُقسم على عدد المجموعات!)."),
        ("رتب الوسيط = Σf ÷ 2 وليس نصف عدد المجموعات!", "في المجموعات نعين ترتيب الوسيط على محور التكرار المتجمع الصاعد ثم ننزل عمودياً على المحور الأفقي لقراءة الوسيط."),
    ],
}


def extract_register_obj(html_text: str, ch_id: str):
    marker = "BOOK_STUDY.register("
    idx = html_text.find(marker)
    if idx < 0:
        raise ValueError(f"{ch_id}: BOOK_STUDY.register( not found")
    start = html_text.find("{", idx)
    if start < 0:
        raise ValueError(f"{ch_id}: opening brace not found")
    depth = 0
    in_str = None
    esc = False
    end = -1
    for i in range(start, len(html_text)):
        c = html_text[i]
        if in_str:
            if esc:
                esc = False
            elif c == "\\":
                esc = True
            elif c == in_str:
                in_str = None
        else:
            if c in ("'", '"', "`"):
                in_str = c
            elif c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
                if depth == 0:
                    end = i + 1
                    break
    if end < 0:
        raise ValueError(f"{ch_id}: matching closing brace not found")
    js_obj = html_text[start:end]
    node_script = "const vm = require('vm'); console.log(JSON.stringify(vm.runInNewContext('(' + process.argv[1] + ')')));"
    res = subprocess.run(
        ["node", "-e", node_script, js_obj],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


def main():
    stickers = []
    chapters_out = []
    counts = {"trap": 0, "law": 0, "why": 0, "term": 0, "compare": 0}

    for ch_num, unit_num, ch_id, ch_title in CHAPTER_META:
        html_path = SITE_BOOK / ch_id / "index.html"
        html_text = html_path.read_text(encoding="utf-8")
        data = extract_register_obj(html_text, ch_id)
        chapters_out.append({
            "chapter": ch_num,
            "unit": unit_num,
            "chapterId": ch_id,
            "title": ch_title,
        })

        for ti, (front, back) in enumerate(EXAM_TRAPS.get(ch_id, []), 1):
            stickers.append({
                "id": f"{ch_id}-trap-{ti}",
                "unit": unit_num,
                "chapter": ch_num,
                "chapterId": ch_id,
                "chapterTitle": ch_title,
                "type": "trap",
                "badge": "⚠️ فخ امتحان وتنبيه مهم",
                "front": front,
                "back": back,
            })
            counts["trap"] += 1

        for li, item in enumerate(data.get("laws", []), 1):
            title = item[0] if len(item) > 0 else ""
            formula = item[1] if len(item) > 1 else ""
            note = item[2] if len(item) > 2 else ""
            stickers.append({
                "id": f"{ch_id}-law-{li}",
                "unit": unit_num,
                "chapter": ch_num,
                "chapterId": ch_id,
                "chapterTitle": ch_title,
                "type": "law",
                "badge": "📐 قاعدة وقانون أساسي",
                "front": title,
                "formula": formula,
                "back": note,
            })
            counts["law"] += 1

        for wi, item in enumerate(data.get("whyList", []), 1):
            q = item[0] if len(item) > 0 else ""
            a = item[1] if len(item) > 1 else ""
            stickers.append({
                "id": f"{ch_id}-why-{wi}",
                "unit": unit_num,
                "chapter": ch_num,
                "chapterId": ch_id,
                "chapterTitle": ch_title,
                "type": "why",
                "badge": "💡 فكرة امتحان / برهان سريع",
                "front": q,
                "back": a,
            })
            counts["why"] += 1

        for ki, item in enumerate(data.get("terms", []), 1):
            ar = item[0] if len(item) > 0 else ""
            en = item[1] if len(item) > 1 else ""
            df = item[2] if len(item) > 2 else ""
            stickers.append({
                "id": f"{ch_id}-term-{ki}",
                "unit": unit_num,
                "chapter": ch_num,
                "chapterId": ch_id,
                "chapterTitle": ch_title,
                "type": "term",
                "badge": "📖 مفهوم في 5 ثواني",
                "front": ar,
                "sub": en,
                "back": df,
            })
            counts["term"] += 1

        for ci, tb in enumerate(data.get("comparisons", []), 1):
            tb_title = tb.get("title", "مقارنة سريعة")
            headers = tb.get("headers", [])
            rows = tb.get("rows", [])
            stickers.append({
                "id": f"{ch_id}-cmp-{ci}",
                "unit": unit_num,
                "chapter": ch_num,
                "chapterId": ch_id,
                "chapterTitle": ch_title,
                "type": "compare",
                "badge": "⚖️ مقارنة سريعة",
                "front": tb_title,
                "table": {"headers": headers, "rows": rows},
                "back": " · ".join(f"{r[0]}: {r[1]}" for r in rows[:2] if len(r) >= 2),
            })
            counts["compare"] += 1

    payload = {
        "bookSlug": "math-prep2-t1",
        "bookTitle": "الرياضيات — الصف الثاني الإعدادي (الترم الأول)",
        "liveUrl": "https://saskw2010.github.io/papermorph-books/math-prep2-t1/",
        "units": UNITS,
        "chapters": chapters_out,
        "counts": counts,
        "stickers": stickers,
    }
    js = (
        "// بيانات استيكرات ليلة الامتحان — مولّدة تلقائياً من ملخصات الدروس الـ 17 + 34 فخ امتحان.\n"
        "// لا تعدّل هذا الملف يدوياً؛ أعد تشغيل tools/math-prep2-t1/build_stickers_data.py عند تحديث أي درس.\n"
        "window.STICKERS_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"
    )
    OUT_FILE.write_text(js, encoding="utf-8")
    print(f"BUILT {OUT_FILE}: {len(stickers)} stickers | breakdown={counts}")


if __name__ == "__main__":
    main()
