"""Generate assessments-data.js (window.TEX_ASSESS) and validated Noor Arena pack
(skills-tree.json, u01.bank.json, generators.json) for textile-safety-demo.
"""
import json
import pathlib
import subprocess
from collections import Counter

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
ASSESS_OUT = ROOT / "site" / "textile-safety-demo" / "assessments" / "assessments-data.js"
PACK_DIR = ROOT / "books" / "textile-safety-demo" / "noor-pack"
PACK_DIR.mkdir(parents=True, exist_ok=True)
CH_TITLE = "السلامة المهنية وحماية العامل أثناء تشغيل ماكينات الغزل والنسيج"

# 12 balanced questions (exact distribution {0:3, 1:3, 2:3, 3:3}) for Noor Arena pack
BANK = [
    # Skill 1: TEX-U1-S01 (PPE, Nip Points, Guards, Noise, Dust)
    {
        "id": "tex-u1-001", "skillId": "TEX-U1-S01", "difficulty": "L1", "type": "mcq", "timeLimitSec": 25, "status": "Reviewed",
        "stem": "العتبة التي تصبح عندها واقيات السمع إلزامية داخل صالات الغزل والنسيج هي:",
        "options": ["\u206685 dB\u2069 فأكثر", "\u206640 dB\u2069 فقط", "\u206655 dB\u2069 فأقل", "\u206620 dB\u2069"],
        "answerIndex": 0,
        "remediation": "عند مستوى ضوضاء \u206685 dB\u2069 أو أعلى يجب ارتداء واقيات السمع طوال الوردية.",
    },
    {
        "id": "tex-u1-002", "skillId": "TEX-U1-S01", "difficulty": "L1", "type": "mcq", "timeLimitSec": 25, "status": "Reviewed",
        "stem": "منطقة التقاء درافيل أو تروس متقابلة قد تسحب يد العامل أو ملابسه تُسمى:",
        "options": ["نقطة التبريد", "نقطة الانحشار والسحب (\u2066Nip Point\u2069)", "مخرج الهواء", "نقطة القياس"],
        "answerIndex": 1,
        "remediation": "نقاط الانحشار من أخطر المخاطر الميكانيكية في ماكينات الغزل والنسيج.",
    },
    {
        "id": "tex-u1-003", "skillId": "TEX-U1-S01", "difficulty": "L2", "type": "mcq", "timeLimitSec": 30, "status": "Reviewed",
        "stem": "أفضل كمامة لحماية العامل من استنشاق غبار وألياف القطن الدقيقة هي:",
        "options": ["شال قماشي خفيف", "منديل ورقي عادي", "كمامة \u2066N95\u2069 المعتمدة", "لا يلزم كمامة"],
        "answerIndex": 2,
        "remediation": "كمامة \u2066N95\u2069 تحمي الرئتين من مرض تغبّر الرئة القطني.",
    },
    {
        "id": "tex-u1-004", "skillId": "TEX-U1-S01", "difficulty": "L2", "type": "mcq", "timeLimitSec": 30, "status": "Reviewed",
        "stem": "ما السبب الرئيسي لحظر ارتداء الملابس الفضفاضة والخواتم بجوار ماكينة النسيج؟",
        "options": ["تحافظ على البرودة", "تعيق رؤية الساعة", "تلوّث القماش فقط", "قد تنسحب داخل الأجزاء الدوّارة ونقاط الانحشار"],
        "answerIndex": 3,
        "remediation": "الأطراف السائبة والمجوهرات قد تُسحب في جزء من الثانية داخل الدرافيل.",
    },
    {
        "id": "tex-u1-005", "skillId": "TEX-U1-S01", "difficulty": "L3", "type": "mcq", "timeLimitSec": 35, "status": "Reviewed",
        "stem": "عند استلام الماكينة بداية الوردية، ما أول عنصر هندسي يجب التحقق من إغلاقه وثباته؟",
        "options": ["الحاجز الواقي للأجزاء الدوّارة", "درج الأدوات الشخصي", "باب المخزن الخارجي", "سجل الإجازات"],
        "answerIndex": 0,
        "remediation": "فحص ما قبل التشغيل يبدأ بالتأكد من سلامة وثبات الحاجز الواقي وزر \u2066E-Stop\u2069.",
    },
    {
        "id": "tex-u1-006", "skillId": "TEX-U1-S01", "difficulty": "L4", "type": "mcq", "timeLimitSec": 40, "status": "Reviewed",
        "stem": "عامل ينظف ماكينة غزل مغطاة بوبر القطن؛ لماذا يُمنع استخدام مسدس الهواء المضغوط؟",
        "options": ["لأنه لا يزيل الغبار جيداً فقط", "لأنه ينشر الغبار للرئة والعين ويرفع خطر الحريق", "لأنه يبرّد الدرافيل زيادة", "لأنه يرفع وزن الخيوط"],
        "answerIndex": 1,
        "remediation": "يُستبدل الهواء المضغوط بالشفط الصناعي مع ارتداء كمامة \u2066N95\u2069.",
    },
    # Skill 2: TEX-U1-S02 (LOTO, E-Stop, Fires, Emergency)
    {
        "id": "tex-u1-007", "skillId": "TEX-U1-S02", "difficulty": "L1", "type": "mcq", "timeLimitSec": 25, "status": "Reviewed",
        "stem": "وظيفة زر \u2066E-Stop\u2069 الأحمر الفطري على لوحة الماكينة هي:",
        "options": ["رفع سرعة النول", "تنظيف الوبر آلياً", "إيقاف الماكينة فوراً عند الطوارئ", "إضاءة الورشة"],
        "answerIndex": 2,
        "remediation": "زر \u2066E-Stop\u2069 مخصص للإيقاف الطارئ الفوري عند حدوث خطر أو انحشار.",
    },
    {
        "id": "tex-u1-008", "skillId": "TEX-U1-S02", "difficulty": "L2", "type": "mcq", "timeLimitSec": 30, "status": "Reviewed",
        "stem": "الخطوة التي تلي تثبيت القفل والبطاقة في إجراء \u2066LOTO\u2069 قبل لمس التروس هي:",
        "options": ["البدء بالصيانة فوراً", "إزالة الحاجز فقط", "زيادة ضغط الهواء", "التحقق من صفر الطاقة (محاولة تشغيل آمنة)"],
        "answerIndex": 3,
        "remediation": "لا تبدأ الصيانة أبداً قبل التحقق الفعلي من تفريغ/صفر الطاقة.",
    },
    {
        "id": "tex-u1-009", "skillId": "TEX-U1-S02", "difficulty": "L2", "type": "mcq", "timeLimitSec": 30, "status": "Reviewed",
        "stem": "أنسب طفاية لإطفاء حريق وبر داخل لوحة كهربائية لماكينة النسيج هي:",
        "options": ["طفاية \u2066CO₂\u2069 أو البودرة الجافة", "دلو ماء", "رغوة مائية موصّلة", "قطعة قماش مبللة"],
        "answerIndex": 0,
        "remediation": "يُمنع الماء مع الحرائق الكهربائية لخطر الصعق الكهربائي.",
    },
    {
        "id": "tex-u1-010", "skillId": "TEX-U1-S02", "difficulty": "L3", "type": "mcq", "timeLimitSec": 35, "status": "Reviewed",
        "stem": "من يحق له الاحتفاظ بمفتاح قفل \u2066LOTO\u2069 وفكّه بعد انتهاء الصيانة؟",
        "options": ["أي عامل يمر بجوار الماكينة", "الفني صاحب القفل الذي أجرى الصيانة نفسه فقط", "سائق الرافعة", "عامل النظافة"],
        "answerIndex": 1,
        "remediation": "قاعدة \u2066LOTO\u2069 الأساسية: قفل واحد، شخص واحد، مفتاح واحد.",
    },
    {
        "id": "tex-u1-011", "skillId": "TEX-U1-S02", "difficulty": "L3", "type": "mcq", "timeLimitSec": 35, "status": "Reviewed",
        "stem": "تشابك خيط داخل درفيل سريع الدوران أثناء الإنتاج؛ ما التصرف الآمن الأول؟",
        "options": ["شده بسرعة باليد العارية", "فكّه بمفك معدني أثناء الحركة", "إيقاف الماكينة تماماً (أو \u2066E-Stop\u2069) وانتظار توقفها", "دفع زميلك لإمساكه"],
        "answerIndex": 2,
        "remediation": "انتظر التوقف الكامل واعزل الطاقة قبل إدخال اليد إلى منطقة الدرافيل.",
    },
    {
        "id": "tex-u1-012", "skillId": "TEX-U1-S02", "difficulty": "L4", "type": "mcq", "timeLimitSec": 40, "status": "Reviewed",
        "stem": "لماذا يُعد الاكتفاء بزر الإيقاف العادي بدون \u2066LOTO\u2069 خطأً جسيماً أثناء إصلاح تروس النول؟",
        "options": ["لأنه يطفئ إضاءة المصنع", "لأنه يقلل سرعة المكيف", "لأنه يرفع استهلاك الماء", "لإمكانية إعادة التشغيل بالخطأ من عامل آخر أو بقاء طاقة مخزنة"],
        "answerIndex": 3,
        "remediation": "إجراء \u2066LOTO\u2069 يحمي الفني من التشغيل العرضي ومن الطاقة المخزنة.",
    },
]

# Verify exact distribution
bank_dist = Counter(q["answerIndex"] for q in BANK)
assert dict(sorted(bank_dist.items())) == {0: 3, 1: 3, 2: 3, 3: 3}, f"Unbalanced bank: {bank_dist}"

# Build skills-tree.json
skills_tree = {
    "bookSlug": "textile-safety-demo",
    "subject": "مادة تجريبية: النسيج — السلامة المهنية",
    "grade": "تدريب عملي لمصانع العزل والغزل والنسيج",
    "version": "1.0.0",
    "units": [
        {
            "unitId": "u01",
            "title": "الوحدة التجريبية: السلامة المهنية في مصانع الغزل والنسيج",
            "chapters": [
                {
                    "chapterId": "ch01",
                    "title": CH_TITLE,
                    "skills": [
                        {
                            "skillId": "TEX-U1-S01",
                            "title": "معدات الوقاية ومخاطر الماكينات ونقاط الانحشار",
                            "chapterId": "ch01",
                            "beatId": "vocab",
                            "difficultyRange": ["L1", "L2", "L3", "L4"],
                        },
                        {
                            "skillId": "TEX-U1-S02",
                            "title": "إجراءات العزل LOTO والطوارئ وحرائق الوبر",
                            "chapterId": "ch01",
                            "beatId": "lab",
                            "difficultyRange": ["L1", "L2", "L3", "L4"],
                        },
                    ],
                }
            ],
        }
    ],
}

# Build safe arithmetic generators compatible with NoorArena SafeFormulaEvaluator
generators = {
    "bookSlug": "textile-safety-demo",
    "generators": [
        {
            "generatorId": "gen-tex-noise-excess",
            "skillId": "TEX-U1-S01",
            "difficulty": "L2",
            "templateAr": "بلغ قياس الضوضاء داخل صالة الغزل {db} ديسيبل، والحد الآمن للعمل دون واقٍ هو {limit} ديسيبل. بمقدار كم ديسيبل تجاوزت الصالة الحد الآمن؟",
            "variables": {"db": [88, 90, 92, 95, 98], "limit": [85]},
            "formula": "db - limit",
            "unit": "dB",
            "stepsAr": "نطرح الحد الآمن من القياس الفعلي: {db} − {limit}.",
        },
        {
            "generatorId": "gen-tex-loto-locks",
            "skillId": "TEX-U1-S02",
            "difficulty": "L1",
            "templateAr": "يقوم {techs} فنيين بصيانة ماكينة نول، ولكل فني {locks} قفل شخصي مع بطاقة تحذير. كم إجمالي أقفال LOTO المثبّتة على لوحة العزل؟",
            "variables": {"techs": [2, 3, 4, 5], "locks": [1, 2]},
            "formula": "techs * locks",
            "unit": "قفل",
            "stepsAr": "نضرب عدد الفنيين × عدد الأقفال لكل فني: {techs} × {locks}.",
        },
    ],
}

(PACK_DIR / "skills-tree.json").write_text(json.dumps(skills_tree, ensure_ascii=False, indent=2), encoding="utf-8")
(PACK_DIR / "u01.bank.json").write_text(json.dumps({"questions": BANK}, ensure_ascii=False, indent=2), encoding="utf-8")
(PACK_DIR / "generators.json").write_text(json.dumps(generators, ensure_ascii=False, indent=2), encoding="utf-8")

# Build assessments-data.js (window.TEX_ASSESS)
def to_a_q(item):
    return {"q": item["stem"], "opts": item["options"], "ans": item["answerIndex"], "exp": item["remediation"]}

weekly = [
    {
        "week": 1,
        "topic": "السلامة المهنية أثناء تشغيل ماكينات الغزل والنسيج",
        "forms": {
            "A": [to_a_q(BANK[i]) for i in [0, 1, 6, 8]],
            "B": [to_a_q(BANK[i]) for i in [2, 3, 7, 9]],
            "C": [to_a_q(BANK[i]) for i in [4, 5, 10, 11]],
        },
    }
]

true_false = [
    {"unit": 1, "s": "يجب ارتداء واقيات السمع عند وصول الضوضاء إلى \u206685 dB\u2069 أو أكثر.", "ok": True, "exp": "الحد الآمن \u206685 dB\u2069؛ ما فوقه يتطلب حماية إلزامية."},
    {"unit": 1, "s": "يُسمح بسحب خيط متشابك باليد طالما العامل حذر وسريع.", "ok": False, "exp": "ممنوع تماماً التدخل اليدوي أثناء دوران الماكينة."},
    {"unit": 1, "s": "كمامة \u2066N95\u2069 تحمي من استنشاق غبار وألياف القطن الدقيقة.", "ok": True, "exp": "تقلل خطر الإصابة بتغبّر الرئة القطني."},
    {"unit": 1, "s": "تنظيف الوبر بالهواء المضغوط هو الطريقة الأفضل والأكثر أماناً.", "ok": False, "exp": "الشفط الصناعي هو الآمن؛ الهواء المضغوط ينشر الغبار ويرفع خطر الحريق."},
    {"unit": 1, "s": "يمكن استخدام الماء لإطفاء حريق داخل لوحة كهربائية.", "ok": False, "exp": "خطر صعق كهربائي قاتل! نستخدم \u2066CO₂\u2069 أو البودرة الجافة."},
    {"unit": 1, "s": "إجراء \u2066LOTO\u2069 يقتصر على الضغط على زر الإيقاف العادي فقط.", "ok": False, "exp": "يتطلب فصل الطاقة وقفلها ووسمها والتحقق من صفر الطاقة."},
    {"unit": 1, "s": "الملابس الفضفاضة والخواتم تشكل خطراً شديداً بجوار الدرافيل الدوّارة.", "ok": True, "exp": "قد تنسحب داخل نقاط الانحشار في لحظة."},
    {"unit": 1, "s": "فحص زر \u2066E-Stop\u2069 والحاجز الواقي من مهام ما قبل التشغيل.", "ok": True, "exp": "جزء أساسي من فحص أول دقيقتين قبل الوردية."},
    {"unit": 1, "s": "يجوز لزميل آخر فتح قفل \u2066LOTO\u2069 الشخصي دون وجود صاحبه.", "ok": False, "exp": "ممنوع: قفل واحد، شخص واحد، مفتاح واحد."},
    {"unit": 1, "s": "نقطة الانحشار هي منطقة التقاء درافيل أو تروس متقابلة.", "ok": True, "exp": "تُعد من أخطر المخاطر الميكانيكية في المصنع."},
    {"unit": 1, "s": "تراكم وبر القطن بجوار شرارة كهربائية يسبّب حريقاً سريع الانتشار.", "ok": True, "exp": "لذلك يجب التنظيف الدوري بالشفط الصناعي."},
    {"unit": 1, "s": "يجوز تشغيل الماكينة بعد الصيانة قبل إعادة تركيب الحاجز الواقي.", "ok": False, "exp": "يُحظر تشغيل أي ماكينة وحاجزها الواقي مفتوح أو منزوع."},
]

assess_payload = {
    "meta": {
        "slug": "textile-safety-demo",
        "title": "مركز التقييمات واختبار السلامة — مادة تجريبية: النسيج",
        "liveUrl": "https://saskw2010.github.io/papermorph-books/textile-safety-demo/",
    },
    "lessons": [{"n": 1, "unit": 1, "ch": "ch01", "title": CH_TITLE}],
    "weekly": weekly,
    "trueFalse": true_false,
    "exams": {
        "month1": {"title": "اختبار بداية الوردية (الوقاية والمخاطر الميكانيكية)", "minutes": 10, "questions": [to_a_q(BANK[i]) for i in range(6)]},
        "month2": {"title": "اختبار إجراءات العزل والطوارئ (LOTO والحرائق)", "minutes": 10, "questions": [to_a_q(BANK[i]) for i in range(6, 12)]},
        "final": {"title": "اختبار شهادة السلامة المهنية الشامل (12 سؤالاً)", "minutes": 15, "questions": [to_a_q(q) for q in BANK]},
    },
    "blueprint": [
        {"q": "المحور الأول", "type": "معدات الوقاية الشخصية PPE والضوضاء وغبار القطن", "items": "3 أسئلة", "marks": "25 درجة"},
        {"q": "المحور الثاني", "type": "نقاط الانحشار والحواجز الواقية وفحص ما قبل التشغيل", "items": "3 أسئلة", "marks": "25 درجة"},
        {"q": "المحور الثالث", "type": "إجراء العزل والقفل LOTO وزر الإيقاف الطارئ E-Stop", "items": "4 أسئلة", "marks": "30 درجة"},
        {"q": "المحور الرابع", "type": "مكافحة حرائق الوبر والكهرباء بأمان", "items": "2 سؤالان", "marks": "20 درجة"},
    ],
}

ASSESS_OUT.parent.mkdir(parents=True, exist_ok=True)
ASSESS_OUT.write_text("window.TEX_ASSESS = " + json.dumps(assess_payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")

res = subprocess.run(["node", "--check", str(ASSESS_OUT)], capture_output=True, text=True)
if res.returncode != 0:
    raise SystemExit(f"NODE_CHECK_FAILED:\n{res.stderr}")
print(f"ASSESS_AND_PACK_OK | BANK: {len(BANK)} | DIST: {dict(sorted(bank_dist.items()))} | GENS: 2 | TF: {len(true_false)} | NODE_CHECK: OK")
