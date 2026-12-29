"""Extract all 11 chapters' SCI_STUDY.register({...}) objects into stickers/stickers-data.js
and append 22 curated Exam Traps (2 per chapter) for exam-night rapid revision.
Uses Node.js vm to evaluate each JS object literal with 100% fidelity (UTF-8 & Unicode isolates).
"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE_BOOK = ROOT / "site" / "science-prep2-t1"
OUT_FILE = SITE_BOOK / "stickers" / "stickers-data.js"
OUT_FILE.parent.mkdir(parents=True, exist_ok=True)

UNITS = [
    {"unit": 1, "title": "الوحدة الأولى: المادة والطاقة", "color": "#4db6e5"},
    {"unit": 2, "title": "الوحدة الثانية: المادة والتفاعلات الكيميائية", "color": "#f2a65a"},
    {"unit": 3, "title": "الوحدة الثالثة: تدفق الطاقة في البناء الضوئي والتنفس الخلوي", "color": "#52d197"},
    {"unit": 4, "title": "الوحدة الرابعة: العمليات الجيولوجية", "color": "#c77dff"},
]

CHAPTER_META = [
    (1, 1, "ch01", "حالات المادة"),
    (2, 1, "ch02", "تغير حالات المادة"),
    (3, 1, "ch03", "الطاقة الداخلية ودرجة الحرارة"),
    (4, 1, "ch04", "طرق انتقال الحرارة"),
    (5, 2, "ch05", "التفاعلات الكيميائية"),
    (6, 2, "ch06", "المعادلة الكيميائية"),
    (7, 2, "ch07", "كيمياء التغذية"),
    (8, 3, "ch08", "عملية البناء الضوئي"),
    (9, 3, "ch09", "عملية التنفس الخلوي"),
    (10, 4, "ch10", "تغير سطح الأرض"),
    (11, 4, "ch11", "تكوين المعادن والتربة"),
]

# 22 high-yield exam traps (2 per lesson)
EXAM_TRAPS = {
    "ch01": [
        ("لا تخلط بين «الانتشار» و«الحركة البراونية»!", "الحركة البراونية هي الحركة العشوائية للدقائق العالقة نتيجة تصادم جزيئات المائع بها، أما الانتشار فهو انتقال الجزيئات من التركيز الأعلى إلى الأقل."),
        ("السوائل غير قابلة للانضغاط تقريباً!", "الغاز فقط يُضغط بسهولة لأن مسافاته البينية كبيرة جداً؛ أما السائل والصلب فحجمهما ثابت تقريباً."),
    ],
    "ch02": [
        ("فخ الحرارة الثابتة أثناء الانصهار والغليان!", "رغم استمرار التسخين لا ترتفع درجة الحرارة أثناء تحوّل الحالة لأن الطاقة تُستهلك في كسر قوى التماسك بين الجزيئات."),
        ("الفرق الذهبي بين التبخر والغليان!", "التبخر يحدث من سطح السائل فقط وعند أي درجة حرارة؛ أما الغليان فيحدث من جميع أجزاء السائل وعند درجة غليان محددة تتأثر بالضغط الجوي."),
    ],
    "ch03": [
        ("درجة الحرارة ≠ الطاقة الحرارية!", "درجة الحرارة تقيس متوسط الطاقة الحركية للجسيم الواحد، بينما الطاقة الداخلية تشمل مجموع طاقتي الحركة والوضع لكل الجسيمات."),
        ("الحرارة النوعية علاقة عكسية مع ΔT!", "كلما زادت الحرارة النوعية للمادة (مثل الماء \u20664186 J/kg.°C\u2069) سخنت وبردت ببطء أكبر لنفس الكتلة وكمية الحرارة."),
    ],
    "ch04": [
        ("الإشعاع الوحيد الذي يعبر الفراغ!", "التوصيل يحتاج وسطاً صلباً، والحمل يحتاج مائعاً (سائل أو غاز)، أما الإشعاع فلا يحتاج أي وسط مادي وتصل به حرارة الشمس للأرض."),
        ("مكان المكيّف ≠ مكان المدفأة!", "المكيّف يُركَّب أعلى الغرفة ليهبط الهواء البارد (أكبر كثافة)، بينما المدفأة أسفل الغرفة ليصعد الهواء الساخن (أقل كثافة)."),
    ],
    "ch05": [
        ("ذوبان السكر أو الملح ليس تفاعلاً كيميائياً!", "الذوبان والانصهار وتقطيع الورق كلها تغيرات فيزيائية لا تكوّن مادة جديدة؛ أما الاحتراق والصدأ وتصاعد الغاز أو الراسب فأدلة تفاعل كيميائي."),
        ("اختبار غاز الهيدروجين والأكسجين!", "الهيدروجين (\u2066H₂\u2069) يشتعل بفرقعة عند تقريب شظية مشتعلة، بينما ثاني أكسيد الكربون (\u2066CO₂\u2069) يعكّر ماء الجير الرائق."),
    ],
    "ch06": [
        ("ممنوع تغيير الأرقام السفلية عند وزن المعادلة!", "غيّر المعاملات أمام الصيغ فقط؛ تغيير الرقم السفلي (مثل \u2066H₂O\u2069 إلى \u2066H₂O₂\u2069) يحوّل المادة لمركب مختلف تماماً!"),
        ("العامل الحفاز لا تتغير كتلته!", "العامل الحفاز يسرّع التفاعل ويُكتب فوق السهم ولا يُستهلك أو تتغير كتلته في نهاية التفاعل."),
    ],
    "ch07": [
        ("خريطة ألوان الكواشف في الامتحان!", "اليود + نشا = أزرق داكن | بيوريت + بروتين = بنفسجي | بندكت + جلوكوز (بالتسخين) = برتقالي محمّر."),
        ("الأسرع طاقة ≠ الأغنى طاقة!", "الكربوهيدرات هي المصدر الأسرع للطاقة، لكن الجرام الواحد من الدهون يعطي نحو ضعف الطاقة!"),
    ],
    "ch08": [
        ("لماذا يُسخَّن الكحول الإيثيلي في حمام مائي؟", "لأن الكحول سريع الاشتعال، فالحمام المائي يزيل صبغة الكلوروفيل بأمان دون تعريضه للهب مباشر."),
        ("تحوّل الطاقة في البناء الضوئي!", "البناء الضوئي يحوّل الطاقة الضوئية إلى طاقة كيميائية مختزنة في الجلوكوز ويطلق غاز الأكسجين (\u2066O₂\u2069)."),
    ],
    "ch09": [
        ("النبات يتنفس ليلاً ونهاراً!", "أشهر فخ امتحان: البناء الضوئي يحتاج ضوءاً (نهاراً)، لكن التنفس الخلوي مستمر 24 ساعة في كل خلية حية!"),
        ("التنفس الهوائي vs اللاهوائي في العضلات!", "نقص الأكسجين عند المجهود العنيف يُجبر العضلة على التنفس اللاهوائي فيتراكم حمض اللاكتيك وتقل كمية \u2066ATP\u2069."),
    ],
    "ch10": [
        ("البحر الأحمر تباعدي — والهيمالايا تقاربي!", "تباعد الصفائح يوسّع البحر الأحمر، وتصادم الصفائح القارية يرفع سلاسل الجبال، والانزلاق الأفقي يسبب الزلازل."),
        ("الطية انثناء — والفالق كسر مع حركة!", "الصخور المرنة تنثني مكوّنةً طيّات، أما الصخور الصلبة فتتكسر وتتحرك مكوّنةً فوالق (صدوعاً)."),
    ],
    "ch11": [
        ("مقياس موهس: التلك (1) vs الألماس (10)!", "التلك ألين المعادن (بودرة الأطفال) والألماس أشدها صلادة ويخدش جميع المعادن الأخرى."),
        ("قطاع التربة من أعلى إلى أسفل!", "التربة السطحية (غنية بالدبال) ← طبقة تحت التربة ← الصخر الأم. ولا تنسَ: النفط والغاز موارد غير متجددة!"),
    ],
}


def extract_register_obj(html_text: str, ch_id: str):
    marker = "SCI_STUDY.register("
    idx = html_text.find(marker)
    if idx < 0:
        raise ValueError(f"{ch_id}: SCI_STUDY.register( not found")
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
    node_script = f"const vm = require('vm'); console.log(JSON.stringify(vm.runInNewContext('(' + process.argv[1] + ')')));"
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

        # 1) Curated Exam Traps first (highest revision impact!)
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

        # 2) Laws & Numbers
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
                "badge": "📐 قانون ورقم لا تنساه",
                "front": title,
                "formula": formula,
                "back": note,
            })
            counts["law"] += 1

        # 3) Why / What happens if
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
                "badge": "💡 علّل / ماذا يحدث لو",
                "front": q,
                "back": a,
            })
            counts["why"] += 1

        # 4) Key Terms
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
                "badge": "📖 مصطلح في 5 ثواني",
                "front": ar,
                "sub": en,
                "back": df,
            })
            counts["term"] += 1

        # 5) Comparisons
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
        "bookSlug": "science-prep2-t1",
        "bookTitle": "العلوم — الصف الثاني الإعدادي (الترم الأول)",
        "liveUrl": "https://saskw2010.github.io/papermorph-books/science-prep2-t1/",
        "units": UNITS,
        "chapters": chapters_out,
        "counts": counts,
        "stickers": stickers,
    }
    js = (
        "// بيانات استيكرات ليلة الامتحان — مولّدة تلقائياً من ملخصات الدروس الـ 11 + 22 فخ امتحان.\n"
        "// لا تعدّل هذا الملف يدوياً؛ أعد تشغيل tools/science-prep2-t1/build_stickers_data.py عند تحديث أي درس.\n"
        "window.STICKERS_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"
    )
    OUT_FILE.write_text(js, encoding="utf-8")
    print(f"BUILT {OUT_FILE}: {len(stickers)} stickers | breakdown={counts}")


if __name__ == "__main__":
    main()
