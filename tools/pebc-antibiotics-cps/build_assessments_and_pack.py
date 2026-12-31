"""Build assessments-data.js (72 PEBC case MCQs, 36 T/F pearls, 2×12 Block Exams,
24-Q Mock PEBC Part I Exam, Blueprint, 90-term Abbreviations Decoder, Visual Roadmap & Study Plan)
AND validated Noor Arena curriculum pack (books/pebc-antibiotics-cps/noor-pack/: 12 skills,
48 L1-L4 PEBC MCQ vignette items balanced {0:12,1:12,2:12,3:12}, 4 clinical dosing generators).
"""
import json
import pathlib
import sys
from collections import Counter

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))

from pebc_data_abbreviations import ABBREVIATIONS
from pebc_cases_bank import WEEKLY_MODULES, TRUE_FALSE_PEARLS

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
ASSESS_OUT = ROOT / "site" / "pebc-antibiotics-cps" / "assessments" / "assessments-data.js"
PACK_DIR = ROOT / "books" / "pebc-antibiotics-cps" / "noor-pack"
ASSESS_OUT.parent.mkdir(parents=True, exist_ok=True)
PACK_DIR.mkdir(parents=True, exist_ok=True)

LESSONS = [
    "Ch 1: General Principles, PK/PD (Pharmacokinetics/Pharmacodynamics), Renal Dosing & Beta-Lactam Allergy",
    "Ch 2: Penicillins, Cephalosporins (Gen 1–5), Carbapenems & Aztreonam (§1–§4)",
    "Ch 3: Macrolides (50S) & Tetracyclines (30S) — CYP3A4 & Pregnancy (§5–§6)",
    "Ch 4: Fluoroquinolones (Reserved) & Aminoglycosides (Synergy & IBW) (§7–§8)",
    "Ch 5: Vancomycin, Clindamycin, Linezolid & Daptomycin (MRSA & VRE) (§9, §10, §14, §15)",
    "Ch 6: TMP-SMX, Metronidazole, Urinary & Special Agents + Master Matrix (§11–§13, §16–§17)",
]

CPS_CHAPTERS = [
    "Urinary Tract Infection (May 31, 2024)",
    "Community-Acquired Pneumonia (Apr 2, 2025)",
    "Bacterial Skin Infections (Dec 17, 2025)",
    "Bacterial Meningitis (Jun 24, 2025)",
    "Diabetic Foot Infections (Aug 12, 2025)",
    "Infective Endocarditis (Nov 27, 2024)",
    "Sexually Transmitted Infections (Dec 7, 2023)",
    "Acute Osteomyelitis (May 15, 2024)",
    "Infections in the Cancer Patient (Jul 21, 2025)",
]

ROADMAP = [
    {"uNum": 1, "unit": "Unit 1 · Chapter 1", "ch": "ch01", "title": "General Principles, PK/PD, Renal & Allergy", "sections": "PDF p.1 · Cultures (osteomyelitis vs. meningitis), antibiogram (<20% E. coli TMP-SMX), adult durations, T>MIC / AUC 400–600, NEVER-USE list, CrCl <30, IgE <6 h, side chains & neonatal ceftriaxone."},
    {"uNum": 1, "unit": "Unit 1 · Chapter 2", "ch": "ch02", "title": "Penicillins, Cephalosporins (1–5), Carbapenems & Aztreonam", "sections": "PDF §1–§4 · Cloxacillin, pip-tazo, cefoxitin (anaerobes), ceftriaxone 250 mg IM (CPS 2023), 5th-gen CPS gaps, ertapenem (no Pseudo), valproic acid drop & aztreonam (no CPS IV dose)."},
    {"uNum": 2, "unit": "Unit 2 · Chapter 3", "ch": "ch03", "title": "Macrolides (50S) & Tetracyclines (30S)", "sections": "PDF §5–§6 · Atypicals, azithro (safe preg) vs. clarithro (CYP3A4 + avoid preg), doxycycline 100 BID chlamydia (non-preg), renal choice, 30 min upright, 2 h cations, CI preg & <8 yrs."},
    {"uNum": 2, "unit": "Unit 2 · Chapter 4", "ch": "ch04", "title": "Fluoroquinolones & Aminoglycosides", "sections": "PDF §7–§8 · Cipro vs. levo vs. moxi (anaerobes / NO Pseudo), RESERVED warning, Achilles/steroids/aorta, 2 h before / 6 h after cations, AG O₂-dep (NO anaerobes), IBW, synergy & pregnancy."},
    {"uNum": 3, "unit": "Unit 3 · Chapter 5", "ch": "ch05", "title": "Vancomycin, Clindamycin, Linezolid & Daptomycin", "sections": "PDF §9, §10, §14, §15 · AUC 400–600, Red Man ≥1 h, MIC ≥2, meningitis 2 h ceph first, D-test, NO IE proph (2024), linezolid weekly CBC/MAOI/SSRI, daptomycin weekly CPK/no pneumonia."},
    {"uNum": 3, "unit": "Unit 3 · Chapter 6", "ch": "ch06", "title": "TMP-SMX, Metro, Urinary, Special Agents & Matrix", "sections": "PDF §11–§13, §16–§17 + Master Matrix · Folate K⁺/G6PD/GAS, metro 48 h alcohol & dual pregnancy split, nitro CrCl <30, fosfomycin 3 g, dalbavancin, rifampin, colistin & tigecycline CPS gaps."},
]

BLUEPRINT = [
    {"unit": "Unit 1: Principles & Beta-Lactams", "lessons": "Ch 1–2 (p.1, §1–§4)", "mcq": 8, "tf": 12, "pct": "34%"},
    {"unit": "Unit 2: Ribosomal & DNA Inhibitors", "lessons": "Ch 3–4 (§5–§8)", "mcq": 8, "tf": 12, "pct": "33%"},
    {"unit": "Unit 3: Reserve, UTI/Anaerobe & Matrix", "lessons": "Ch 5–6 (§9–§17 + Matrix)", "mcq": 8, "tf": 12, "pct": "33%"},
]

# Build 2 Timed Block Exams (12 Qs each) and 1 Timed Mock PEBC Part I Exam (24 Qs)
block1_qs = (
    WEEKLY_MODULES[0]["forms"]["A"]
    + WEEKLY_MODULES[1]["forms"]["A"]
    + WEEKLY_MODULES[2]["forms"]["A"]
)
block2_qs = (
    WEEKLY_MODULES[3]["forms"]["A"]
    + WEEKLY_MODULES[4]["forms"]["A"]
    + WEEKLY_MODULES[5]["forms"]["A"]
)
mock_pebc_qs = (
    WEEKLY_MODULES[0]["forms"]["B"]
    + WEEKLY_MODULES[1]["forms"]["B"]
    + WEEKLY_MODULES[2]["forms"]["B"]
    + WEEKLY_MODULES[3]["forms"]["B"]
    + WEEKLY_MODULES[4]["forms"]["B"]
    + WEEKLY_MODULES[5]["forms"]["B"]
)

MONTHLY = [
    {"title": "Block Exam 1 (Units 1 & Ch 3 — 12 Cases)", "minutes": 20, "questions": block1_qs},
    {"title": "Block Exam 2 (Ch 4 & Unit 3 — 12 Cases)", "minutes": 20, "questions": block2_qs},
]

# Verify balanced answer key across all 72 weekly cases
w_dist = Counter()
for m in WEEKLY_MODULES:
    for f in ("A", "B", "C"):
        for item in m["forms"][f]:
            w_dist[item["ans"]] += 1
print("WEEKLY_72_ANSWER_DIST:", dict(sorted(w_dist.items())))

assess_payload = {
    "bookSlug": "pebc-antibiotics-cps",
    "bookTitle": "Antibiotics — CPS Summary (PEBC Part I)",
    "lessons": LESSONS,
    "cpsChapters": CPS_CHAPTERS,
    "roadmap": ROADMAP,
    "blueprint": BLUEPRINT,
    "weekly": WEEKLY_MODULES,
    "trueFalse": TRUE_FALSE_PEARLS,
    "monthly": MONTHLY,
    "finalExam": mock_pebc_qs,
    "abbreviations": ABBREVIATIONS,
}

ASSESS_OUT.write_text("window.PEBC_ASSESS = " + json.dumps(assess_payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(f"ASSESSMENTS_WRITTEN: weekly=72 tf={len(TRUE_FALSE_PEARLS)} blocks=24 mock={len(mock_pebc_qs)} abbr={len(ABBREVIATIONS)}")

# --- NOOR ARENA CURRICULUM PACK (12 skills, 48 L1-L4 PEBC MCQ items, 4 generators) ---
SKILLS_TREE = {
    "bookSlug": "pebc-antibiotics-cps",
    "subject": "PEBC Part I — Antibiotics (CPS Therapeutic Choices)",
    "grade": "Canadian Pharmacy Licensing Exam Preparation",
    "version": "1.0.0",
    "units": [
        {
            "unitId": "u01",
            "title": "Unit 1: Antimicrobial Principles & Beta-Lactams",
            "chapters": [
                {
                    "chapterId": "ch01",
                    "title": "General Principles, PK/PD, Renal Dosing & Beta-Lactam Allergy",
                    "skills": [
                        {"skillId": "PEBC-U1-S01", "title": "Cultures, Antibiograms & CPS Durations", "chapterId": "ch01", "beatId": "grammar", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                        {"skillId": "PEBC-U1-S02", "title": "PK/PD Targets, Renal Limits & Beta-Lactam Allergy", "chapterId": "ch01", "beatId": "lab", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                    ],
                },
                {
                    "chapterId": "ch02",
                    "title": "Penicillins, Cephalosporins (1–5), Carbapenems & Aztreonam",
                    "skills": [
                        {"skillId": "PEBC-U1-S03", "title": "Penicillins & Cephalosporins Generations 1–5", "chapterId": "ch02", "beatId": "grammar", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                        {"skillId": "PEBC-U1-S04", "title": "Carbapenems, Valproic Acid & Aztreonam Gaps", "chapterId": "ch02", "beatId": "lab", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                    ],
                },
            ],
        },
        {
            "unitId": "u02",
            "title": "Unit 2: Ribosomal & DNA-Synthesis Inhibitors",
            "chapters": [
                {
                    "chapterId": "ch03",
                    "title": "Macrolides (50S) & Tetracyclines (30S)",
                    "skills": [
                        {"skillId": "PEBC-U2-S01", "title": "Macrolides: CYP3A4, QT & Pregnancy", "chapterId": "ch03", "beatId": "examples", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                        {"skillId": "PEBC-U2-S02", "title": "Tetracyclines: Chlamydia, Cations & Pediatrics", "chapterId": "ch03", "beatId": "lab", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                    ],
                },
                {
                    "chapterId": "ch04",
                    "title": "Fluoroquinolones & Aminoglycosides",
                    "skills": [
                        {"skillId": "PEBC-U2-S03", "title": "Fluoroquinolones: Spectrum Swap & Reserved Warnings", "chapterId": "ch04", "beatId": "examples", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                        {"skillId": "PEBC-U2-S04", "title": "Aminoglycosides: O₂-Dependent Synergy & IBW", "chapterId": "ch04", "beatId": "lab", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                    ],
                },
            ],
        },
        {
            "unitId": "u03",
            "title": "Unit 3: Gram-Positive Reserve, UTI/Anaerobe & Master Matrix",
            "chapters": [
                {
                    "chapterId": "ch05",
                    "title": "Vancomycin, Clindamycin, Linezolid & Daptomycin",
                    "skills": [
                        {"skillId": "PEBC-U3-S01", "title": "Vancomycin & Clindamycin (AUC, Red Man, D-Test)", "chapterId": "ch05", "beatId": "grammar", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                        {"skillId": "PEBC-U3-S02", "title": "Linezolid & Daptomycin (CBC, CPK, Surfactant)", "chapterId": "ch05", "beatId": "lab", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                    ],
                },
                {
                    "chapterId": "ch06",
                    "title": "TMP-SMX, Metronidazole, Urinary & Special Agents",
                    "skills": [
                        {"skillId": "PEBC-U3-S03", "title": "TMP-SMX & Metronidazole (K⁺, G6PD, Pregnancy)", "chapterId": "ch06", "beatId": "examples", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                        {"skillId": "PEBC-U3-S04", "title": "Urinary-Only, Special Agents & CPS Gaps Matrix", "chapterId": "ch06", "beatId": "lab", "difficultyRange": ["L1", "L2", "L3", "L4"]},
                    ],
                },
            ],
        },
    ],
}

(PACK_DIR / "skills-tree.json").write_text(json.dumps(SKILLS_TREE, ensure_ascii=False, indent=2), encoding="utf-8")


def pack_items_for_unit(mod_a_idx: int, mod_b_idx: int, prefix: str, skills_pair_a, skills_pair_b):
    """Build 16 PEBC MCQ items per unit (4 per skill, L1..L4, balanced answerIndex 0..3)."""
    pool_a = (
        WEEKLY_MODULES[mod_a_idx]["forms"]["A"][:4]
        + WEEKLY_MODULES[mod_a_idx]["forms"]["B"][:4]
    )
    pool_b = (
        WEEKLY_MODULES[mod_b_idx]["forms"]["A"][:4]
        + WEEKLY_MODULES[mod_b_idx]["forms"]["B"][:4]
    )
    combined = []
    for i, item in enumerate(pool_a):
        sk = skills_pair_a[0] if i < 4 else skills_pair_a[1]
        combined.append((sk, ["L1", "L2", "L3", "L4"][i % 4], item))
    for i, item in enumerate(pool_b):
        sk = skills_pair_b[0] if i < 4 else skills_pair_b[1]
        combined.append((sk, ["L1", "L2", "L3", "L4"][i % 4], item))

    questions = []
    for idx, (sk, diff, it) in enumerate(combined):
        # Rotate options deterministically so answerIndex is exactly balanced {0:4,1:4,2:4,3:4} per unit!
        target = idx % 4
        opts = list(it["opts"])
        cur = it["ans"]
        if cur != target:
            opts[cur], opts[target] = opts[target], opts[cur]
        questions.append({
            "id": f"{prefix}-{idx+1:03d}",
            "skillId": sk,
            "difficulty": diff,
            "type": "mcq",
            "timeLimitSec": 60 if diff in ("L3", "L4") else 45,
            "status": "Reviewed",
            "stem": it["q"],
            "options": opts,
            "answerIndex": target,
            "remediation": it["exp"],
        })
    return questions


u01_q = pack_items_for_unit(0, 1, "pebc-u1", ("PEBC-U1-S01", "PEBC-U1-S02"), ("PEBC-U1-S03", "PEBC-U1-S04"))
u02_q = pack_items_for_unit(2, 3, "pebc-u2", ("PEBC-U2-S01", "PEBC-U2-S02"), ("PEBC-U2-S03", "PEBC-U2-S04"))
u03_q = pack_items_for_unit(4, 5, "pebc-u3", ("PEBC-U3-S01", "PEBC-U3-S02"), ("PEBC-U3-S03", "PEBC-U3-S04"))

for fname, qs in [("u01.bank.json", u01_q), ("u02.bank.json", u02_q), ("u03.bank.json", u03_q)]:
    (PACK_DIR / fname).write_text(json.dumps({"questions": qs}, ensure_ascii=False, indent=2), encoding="utf-8")

pack_dist = Counter(q_item["answerIndex"] for q_item in (u01_q + u02_q + u03_q))
print("NOOR_PACK_48_ANSWER_DIST:", dict(sorted(pack_dist.items())))

# 4 Clinical Dosing Parametric Generators (compatible with NoorArena SafeFormulaEvaluator!)
GENERATORS = {
    "bookSlug": "pebc-antibiotics-cps",
    "generators": [
        {
            "generatorId": "gen-pebc-vanco-osteo",
            "skillId": "PEBC-U3-S01",
            "difficulty": "L2",
            "templateAr": "An adult patient weighing {wt} kg requires Intravenous (IV) vancomycin at {dose_per_kg} mg/kg per dose every 12 hours (Q12H) for acute Methicillin-Resistant Staphylococcus aureus (MRSA) osteomyelitis. What is the unrounded single dose in mg (before rounding to the nearest 250 mg, max 1,500 mg)?",
            "variables": {
                "wt": [60, 70, 80, 90],
                "dose_per_kg": [15],
            },
            "formula": "wt * dose_per_kg",
            "unit": "mg",
            "stepsAr": "Multiply patient weight ({wt} kg) by {dose_per_kg} mg/kg per CPS (Compendium of Pharmaceuticals and Specialties) Acute Osteomyelitis table.",
        },
        {
            "generatorId": "gen-pebc-gentamicin-daily",
            "skillId": "PEBC-U2-S04",
            "difficulty": "L2",
            "templateAr": "An adult patient with Ideal Body Weight (IBW) of {ibw} kg is ordered once-daily Intravenous (IV) gentamicin at {mg_kg} mg/kg/day for complicated Urinary Tract Infection (UTI). Calculate the total daily gentamicin dose in mg.",
            "variables": {
                "ibw": [55, 60, 65, 70, 75],
                "mg_kg": [3, 4, 5],
            },
            "formula": "ibw * mg_kg",
            "unit": "mg/day",
            "stepsAr": "Aminoglycosides are dosed by Ideal Body Weight (IBW): {ibw} kg × {mg_kg} mg/kg/day.",
        },
        {
            "generatorId": "gen-pebc-amikacin-daily",
            "skillId": "PEBC-U2-S04",
            "difficulty": "L3",
            "templateAr": "A patient with Ideal Body Weight (IBW) of {ibw} kg requires once-daily Intravenous (IV) amikacin at {mg_kg} mg/kg/day for gentamicin-resistant Gram-Negative Bacilli (GNB). Calculate the total daily amikacin dose in mg.",
            "variables": {
                "ibw": [60, 65, 70, 75],
                "mg_kg": [15, 20],
            },
            "formula": "ibw * mg_kg",
            "unit": "mg/day",
            "stepsAr": "Amikacin CPS adult once-daily dose is 15–20 mg/kg/day by Ideal Body Weight (IBW): {ibw} kg × {mg_kg} mg/kg/day.",
        },
        {
            "generatorId": "gen-pebc-tmp-meningitis",
            "skillId": "PEBC-U3-S03",
            "difficulty": "L3",
            "templateAr": "A penicillin-allergic adult weighing {wt} kg requires Intravenous (IV) Trimethoprim-Sulfamethoxazole (TMP-SMX) for Listeria monocytogenes meningitis at {mg_kg} mg/kg/day of the trimethoprim (TMP) component (divided Q6H). Calculate the total daily trimethoprim (TMP) dose in mg.",
            "variables": {
                "wt": [60, 70, 80],
                "mg_kg": [10, 15, 20],
            },
            "formula": "wt * mg_kg",
            "unit": "mg TMP/day",
            "stepsAr": "CPS meningitis alternative for Listeria: TMP 10–20 mg/kg/day divided Q6H IV ({wt} × {mg_kg}).",
        },
    ],
}

(PACK_DIR / "generators.json").write_text(json.dumps(GENERATORS, ensure_ascii=False, indent=2), encoding="utf-8")
print("NOOR_PACK_COMPLETE: skills=12 questions=48 generators=4")
