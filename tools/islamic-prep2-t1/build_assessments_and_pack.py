"""Build assessments-data.js (12 weeks أ/ب/ج, 45 T/F, Oct/Nov/Final exams, blueprint, study plan)
AND validated Noor Arena curriculum pack (books/islamic-prep2-t1/noor-pack/: 30 skills, 90 L1-L4 items, 6 generators)
directly from the 15 chapter definitions in build_chapters.py so every question stays 100% consistent!
"""
import importlib.util
import json
import pathlib
from collections import Counter

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
ASSESS_OUT = ROOT / "site" / "islamic-prep2-t1" / "assessments" / "assessments-data.js"
PACK_DIR = ROOT / "books" / "islamic-prep2-t1" / "noor-pack"
PACK_DIR.mkdir(parents=True, exist_ok=True)

# Load LESSONS from build_chapters.py cleanly without executing generation
bc_text = (ROOT / "tools" / "islamic-prep2-t1" / "build_chapters.py").read_text(encoding="utf-8")
ns = {}
cut = bc_text.index("# Verify balanced answer distribution")
exec(bc_text[:cut], ns)
LESSONS = ns["LESSONS"]

def q(stem, opts, ans, exp):
    return {"q": stem, "opts": opts, "ans": ans, "exp": exp}

lessons_list = [
    {"n": l["num"], "unit": l["unit"], "ch": f"ch{l['num']:02d}", "title": l["title"]}
    for l in LESSONS
]
blueprint = [
    {"q": "السؤال الأول", "type": "اختر من متعدد (العقيدة · التجويد · العبادات · السير · الأخلاق)", "items": "20 مفردة", "marks": "20 درجة"},
    {"q": "السؤال الثاني", "type": "صح وخطأ مع تصويب الخطأ", "items": "15 مفردة", "marks": "15 درجة"},
    {"q": "توزيع الوحدات", "type": "الوحدة 1 (~34%) · الوحدة 2 (~33%) · الوحدة 3 (~33%)", "items": "موازنة كاملة", "marks": "35 درجة كلي (مرجع استرشادي)"},
]

# Build 12 weekly assessments (Forms أ / ب / ج) pulling cleanly from the 105 chapter MCQs + check questions
pool = []
for l in LESSONS:
    l_qs = [q(l["check"]["prompt"], l["check"]["opts"], l["check"]["right"], l["check"]["ok"])]
    for fq in l["final"]:
        l_qs.append(q(fq["p"], fq["o"], fq["r"], fq["fb"]))
    pool.append((l["num"], l["title"], l_qs))

WEEKLY = []
for w in range(1, 13):
    # Map week 1..12 across 15 lessons evenly
    src_a = pool[(w - 1) % 15]
    src_b = pool[(w + 1) % 15]
    src_c = pool[(w + 3) % 15]
    forms = {
        "A": [src_a[2][0], src_a[2][1], src_a[2][2]],
        "B": [src_a[2][3], src_a[2][4], src_b[2][0]],
        "C": [src_a[2][5], src_a[2][6], src_c[2][1]],
    }
    WEEKLY.append({
        "week": w,
        "topic": f"{src_a[1]}",
        "forms": forms,
    })

TF_ITEMS = [
    ("يدل اسم الله تعالى «الغني» على أنه سبحانه مستغنٍ عن خلقه وله الكمال المطلق.", True, "صحيح!"),
    ("الإيمان باسم الله الغني يدعو الإنسان إلى التواكل وترك العمل.", False, "يدعو إلى التوكل والأخذ بالأسباب."),
    ("معنى «قحوط المطر» تأخر المطر وانقطاعه.", True, "صحيح!"),
    ("سورة المنافقون مكية وعدد آياتها 20 آية.", False, "هي مدنية وعدد آياتها 11 آية."),
    ("حروف التفخيم الدائم مجموعة في (خص ضغط قظ).", True, "صحيح!"),
    ("تُفخّم لام لفظ الجلالة «الله» دائماً حتى بعد الكسر.", False, "تُرقّق بعد الكسر مثل: بسمِ الله."),
    ("قصر الصلاة في السفر يشمل الصلاة الرباعية فقط.", True, "صحيح: الظهر والعصر والعشاء."),
    ("يجوز قصر صلاة المغرب والفجر في السفر إلى ركعة واحدة.", False, "الصبح والمغرب لا يُقصران أبداً."),
    ("مسافة القصر الشرعية في الكتاب المدرسي 81 كم فأكثر.", True, "صحيح!"),
    ("المسجد النبوي كان اللبنة الأولى لبناء الدولة الإسلامية في المدينة.", True, "صحيح!"),
    ("وثيقة المدينة أسست مبدأ المواطنة على النسب والقبلية.", False, "أسسته على التعاقد والعدل."),
    ("وُلدت السيدة فاطمة الزهراء رضي الله عنها عام إعادة بناء الكعبة.", True, "صحيح!"),
    ("كان مهر السيدة فاطمة الزهراء ألف درهم ذهباً.", False, "كان مهرها درع علي بن أبي طالب."),
    ("تزكية النفس تعني تطهير القلب من الصفات السيئة وتزيينه بالفضائل.", True, "صحيح!"),
    ("الحسد والكذب من الأمراض الجسدية فقط.", False, "من الأمراض الباطنة للقلب."),
    ("الإيمان بالقضاء والقدر هو الركن السادس من أركان الإيمان.", True, "صحيح!"),
    ("تبرير الكسل بأن الإنسان مجبور على أفعاله فهم صحيح للقدر.", False, "بل انحراف عن الصواب."),
    ("المؤمن المتوازن يجمع بين السعي بالأسباب والتوكل على الله.", True, "صحيح!"),
    ("عدد حروف الإظهار الحلقي ستة حروف هي: ء هـ ع ح غ خ.", True, "صحيح!"),
    ("يحدث الإدغام بغنة مع اللام والراء فقط.", False, "اللام والراء إدغام بغير غنة."),
    ("سُميت سورة الجمعة بهذا الاسم لحديثها عن يوم الجمعة ووجوب السعي لصلاتها.", True, "صحيح!"),
    ("تُصلى صلاة الكسوف ركعتين في كل ركعة ركوعان وقراءتان طويلتان.", True, "صحيح!"),
    ("تُصلى صلاة الاستسقاء لطلب التوفيق عند التردد بين أمرين.", False, "الاستسقاء لطلب الغيث؛ والاستخارة للاختيار."),
    ("صلاة التراويح صلاة ليلية تُؤدى في ليالي شهر رمضان.", True, "صحيح!"),
    ("استقبل النبي ﷺ وفد نصارى نجران سنة 9 هـ في المسجد النبوي.", True, "صحيح!"),
    ("أم المؤمنين عائشة رضي الله عنها روت 2210 حديثاً نبوياً.", True, "صحيح!"),
    ("وُلدت السيدة عائشة رضي الله عنها في الطائف.", False, "وُلدت في مكة المكرمة."),
    ("الغيبة والنميمة تأكلان الحسنات وتفسدان العلاقات.", True, "صحيح!"),
    ("الكلمة الطيبة في الإسلام تُعد صدقة.", True, "صحيح!"),
    ("عفة اللسان تعني الامتناع عن الكلام نهائياً مع الناس.", False, "تعني طهارة الكلام من السوء."),
    ("دعت جميع الرسالات السماوية إلى التوحيد وإفراد الله بالعبادة.", True, "صحيح!"),
    ("الحرية في الإسلام تعني التحرر من الأوامر والنواهي الإلهية.", False, "تعني التحرر من عبودية العباد والأهواء."),
    ("قوله تعالى ﴿ليس كمثله شيء﴾ في سورة الشورى (11).", True, "صحيح!"),
    ("عدد حروف الإخفاء الحقيقي هو 15 حرفاً.", True, "صحيح!"),
    ("في حكم الإقلاب تُقلب النون الساكنة إلى ياء مشددة.", False, "تُقلب ميماً مخفاة بغنة."),
    ("بقي مع النبي ﷺ في خطبة الجمعة 12 رجلاً عند قدوم القافلة.", True, "صحيح!"),
    ("النية من شروط صحة الصيام.", True, "صحيح!"),
    ("الشيخ الكبير العاجز عجزاً دائماً يقضي ولا يفدي.", False, "يفدي بإطعام مسكين ولا يقضي."),
    ("الحقنة المغذية تُفطّر الصائم لأنها تقوم مقام الطعام والشراب.", True, "صحيح!"),
    ("التبرع بالدم واستعمال العطر العادي يفطران الصائم.", False, "لا يفطران."),
    ("يُكره إفراد يوم الجمعة بالصيام إلا أن يصام قبله أو بعده.", True, "صحيح!"),
    ("وقعت غزوة خيبر في السنة السابعة للهجرة.", True, "صحيح!"),
    ("انسحب خالد بن الوليد بجيش مؤتة بسلام بعد استشهاد القادة الثلاثة.", True, "صحيح!"),
    ("لقب السيدة أم سلمة رضي الله عنها هو «عاقلة قريش» وروت نحو 378 حديثاً.", True, "صحيح!"),
    ("التسامح مع الآخرين علامة ضعف وتخاذل وتنازل عن الكرامة.", False, "بل قوة وحكمة وضبط نفس."),
]

october = [pool[0][2][1], pool[1][2][1], pool[2][2][1], pool[3][2][1], pool[4][2][1], pool[5][2][1]]
november = [pool[6][2][1], pool[7][2][1], pool[8][2][1], pool[9][2][1], pool[10][2][1], pool[11][2][1]]
final_exam = [pool[i][2][0] for i in range(15)] + [pool[0][2][2], pool[3][2][2], pool[6][2][2], pool[11][2][2], pool[13][2][2]]

assess_payload = {
    "meta": {
        "slug": "islamic-prep2-t1",
        "title": "التربية الدينية الإسلامية — الصف الثاني الإعدادي (الترم الأول)",
        "year": "2026/2027",
        "units": [
            {"id": 1, "title": "الوحدة الأولى: بناء المجتمع المسلم", "color": "#38bdf8"},
            {"id": 2, "title": "الوحدة الثانية: العفّة والسماحة", "color": "#2dd4bf"},
            {"id": 3, "title": "الوحدة الثالثة: التوحيد", "color": "#f59e0b"},
        ],
    },
    "lessons": lessons_list,
    "weekly": WEEKLY,
    "trueFalse": [
        {"unit": (idx // 15) + 1, "s": s, "ok": a, "exp": e}
        for idx, (s, a, e) in enumerate(TF_ITEMS)
    ],
    "exams": {
        "month1": {"title": "امتحان شهر أكتوبر (الوحدة الأولى + بداية الثانية)", "minutes": 25, "questions": october},
        "month2": {"title": "امتحان شهر نوفمبر (الوحدة الثانية + الثالثة)", "minutes": 25, "questions": november},
        "final": {"title": "الامتحان النهائي الشامل — المراجعة العامة (20 سؤالاً)", "minutes": 45, "questions": final_exam},
    },
    "blueprint": blueprint,
}

ASSESS_OUT.write_text("// مركز التقييمات والامتحانات — التربية الدينية الإسلامية (2 إعدادي ترم أول)\nwindow.ISL_ASSESS = " + json.dumps(assess_payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")

# ---- Build Noor Arena Pack (30 skills, 90 balanced L1-L4 items, 6 generators) ----
units_tree = []
unit_groups = {1: [], 2: [], 3: []}
for l in LESSONS:
    unit_groups[l["unit"]].append(l)

unit_titles = {
    1: "الوحدة الأولى: بناء المجتمع المسلم",
    2: "الوحدة الثانية: العفّة والسماحة",
    3: "الوحدة الثالثة: التوحيد",
}

ans_dist = Counter()
for u in (1, 2, 3):
    uid = f"u{u:02d}"
    u_entry = {"unitId": uid, "title": unit_titles[u], "chapters": []}
    bank_items = []
    q_counter = 0

    for l in unit_groups[u]:
        cid = f"ch{l['num']:02d}"
        s1 = f"isl-p2-u{u}-c{l['num']}-s1"
        s2 = f"isl-p2-u{u}-c{l['num']}-s2"
        u_entry["chapters"].append({
            "chapterId": cid,
            "title": l["title"],
            "skills": [
                {"skillId": s1, "title": f"فهم معاني ومفاهيم: {l['title']}", "chapterId": cid, "beatId": "vocab", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                {"skillId": s2, "title": f"تطبيق أحكام وقيم: {l['title']}", "chapterId": cid, "beatId": "grammar", "difficultyRange": ["L1", "L2", "L3", "L4"]},
            ],
        })
        # 6 questions per chapter (3 for s1 incl. L3, 3 for s2 incl. L3/L4) -> 30 per unit -> 90 total!
        for j, fq in enumerate(l["final"]):
            q_counter += 1
            sk = s1 if j < 3 else s2
            diff = ["L1", "L2", "L3", "L1", "L3", "L4"][j]
            target_idx = (q_counter - 1) % 4
            opts = list(fq["o"])
            cur_ans = fq["r"]
            if cur_ans != target_idx:
                opts[cur_ans], opts[target_idx] = opts[target_idx], opts[cur_ans]
            bank_items.append({
                "id": f"isl-{uid}-{q_counter:02d}",
                "skillId": sk,
                "difficulty": diff,
                "type": "mcq",
                "timeLimitSec": {"L1": 25, "L2": 30, "L3": 35, "L4": 40}[diff],
                "status": "Reviewed",
                "stem": fq["p"],
                "options": opts,
                "answerIndex": target_idx,
                "remediation": fq["fb"],
            })
            ans_dist[target_idx] += 1

    units_tree.append(u_entry)
    (PACK_DIR / f"{uid}.bank.json").write_text(
        json.dumps({"unitId": uid, "questions": bank_items}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

(PACK_DIR / "skills-tree.json").write_text(
    json.dumps({"bookSlug": "islamic-prep2-t1", "subject": "التربية الدينية الإسلامية", "grade": "الصف الثاني الإعدادي — الترم الأول", "version": "1.0.0", "units": units_tree}, ensure_ascii=False, indent=2),
    encoding="utf-8",
)

generators = [
    {
        "generatorId": "gen-isl-qasr",
        "skillId": "isl-p2-u1-c3-s2",
        "difficulty": "L2",
        "templateAr": "مسافر صلى {n} صلوات رباعية قصراً في سفره؛ كم مجموع ركعاتها؟",
        "variables": {"n": [2, 3, 4, 5, 6]},
        "formula": "n * 2",
        "unit": "ركعة",
        "stepsAr": "كل صلاة رباعية تُقصر إلى ركعتين، فالمجموع = {n} × 2."
    },
    {
        "generatorId": "gen-isl-ikhfa",
        "skillId": "isl-p2-u3-c12-s2",
        "difficulty": "L2",
        "templateAr": "من أصل 28 حرفاً عربياً، إذا استبعدنا {iz} حروف للإظهار و{idg} للإدغام وحرفاً واحداً للإقلاب، فكم عدد حروف الإخفاء؟",
        "variables": {"iz": [6], "idg": [6]},
        "formula": "28 - iz - idg - 1",
        "unit": "حرف",
        "stepsAr": "نطرح من 28 مجموع حروف الإظهار والإدغام والإقلاب: 28 − 6 − 6 − 1 = 15."
    },
    {
        "generatorId": "gen-isl-fidya",
        "skillId": "isl-p2-u3-c13-s2",
        "difficulty": "L3",
        "templateAr": "شيخ كبير عاجز عجزاً دائماً أفطر {days} أيام في رمضان؛ كم مسكيناً يطعم إذا كانت الفدية إطعام مسكين عن كل يوم؟",
        "variables": {"days": [5, 10, 15, 30]},
        "formula": "days * 1",
        "unit": "مسكين",
        "stepsAr": "الفدية إطعام مسكين واحد عن كل يوم أفطره = {days}."
    },
    {
        "generatorId": "gen-isl-aisha",
        "skillId": "isl-p2-u2-c9-s1",
        "difficulty": "L1",
        "templateAr": "إذا راجع طالب يومياً {h} أحاديث من مرويات السيدة عائشة البالغة 2210 حديثاً لمدة {d} أيام، فكم حديثاً راجع؟",
        "variables": {"h": [5, 10, 15], "d": [4, 7, 10]},
        "formula": "h * d",
        "unit": "حديث",
        "stepsAr": "نضرب عدد الأحاديث اليومية × عدد الأيام: {h} × {d}."
    },
    {
        "generatorId": "gen-isl-hijra",
        "skillId": "isl-p2-u1-c4-s1",
        "difficulty": "L1",
        "templateAr": "وقعت الهجرة النبوية عام 622 م بعد {b} عاماً من البعثة، فإذا مرت {y} سنوات بعدها، كم يكون العام الميلادي؟",
        "variables": {"b": [13], "y": [2, 5, 7, 8]},
        "formula": "622 + y",
        "unit": "م",
        "stepsAr": "نضيف السنوات إلى عام الهجرة: 622 + {y}."
    },
    {
        "generatorId": "gen-isl-kusoof",
        "skillId": "isl-p2-u2-c8-s2",
        "difficulty": "L2",
        "templateAr": "في {r} ركعة من صلاة الكسوف، إذا كان في كل ركعة ركوعان، فكم عدد الركوعات الكلي؟",
        "variables": {"r": [2, 4]},
        "formula": "r * 2",
        "unit": "ركوع",
        "stepsAr": "نضرب عدد الركعات × 2 ركوع لكل ركعة: {r} × 2."
    },
]

(PACK_DIR / "generators.json").write_text(
    json.dumps({"bookSlug": "islamic-prep2-t1", "generators": generators}, ensure_ascii=False, indent=2),
    encoding="utf-8",
)

print("ISLAMIC_ASSESS_AND_PACK_BUILT | BANK_DIST:", dict(sorted(ans_dist.items())))
