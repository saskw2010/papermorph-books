"""Extract all 6 chapters' BOOK_STUDY.register({...}) objects into
site/pebc-antibiotics-cps/stickers/stickers-data.js + 18 high-yield PEBC Exam Traps.
Matches the exact schema expected by stickers.js: badge, front, sub, formula, back, table.
"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE_BOOK = ROOT / "site" / "pebc-antibiotics-cps"
OUT_FILE = SITE_BOOK / "stickers" / "stickers-data.js"
OUT_FILE.parent.mkdir(parents=True, exist_ok=True)

UNITS = [
    {"unit": 1, "title": "Unit 1: Principles & Beta-Lactams", "color": "#14b8a6"},
    {"unit": 2, "title": "Unit 2: Ribosomal & DNA Inhibitors", "color": "#38bdf8"},
    {"unit": 3, "title": "Unit 3: Reserve, UTI/Anaerobe & Matrix", "color": "#f59e0b"},
]

CHAPTER_META = [
    (1, 1, "ch01", "General Principles, PK/PD, Renal Dosing & Allergy"),
    (2, 1, "ch02", "Penicillins, Cephalosporins (1–5), Carbapenems & Aztreonam"),
    (3, 2, "ch03", "Macrolides & Tetracyclines (50S & 30S Inhibitors)"),
    (4, 2, "ch04", "Fluoroquinolones & Aminoglycosides (Reserved & Synergy)"),
    (5, 3, "ch05", "Vancomycin, Clindamycin, Linezolid & Daptomycin"),
    (6, 3, "ch06", "TMP-SMX, Metronidazole, Urinary, Special Agents & Matrix"),
]

# 3 curated PEBC Part I Exam Traps per chapter = 18 high-yield traps!
EXAM_TRAPS = {
    "ch01": [
        ("Meningitis: NEVER Delay Antibiotics for CT/LP!", "Give Intravenous (IV) dexamethasone + empiric antibiotics FIRST, then perform Computed Tomography (CT) and Lumbar Puncture (LP). Osteomyelitis is the one you delay for cultures if stable."),
        ("Side-Chain Cross-Reactivity, NOT Beta-Lactam Ring!", "Cephalexin/cefadroxil share a side chain with ampicillin/amoxicillin. Aztreonam cross-reacts ONLY with ceftazidime. True IgE (Immunoglobulin E) penicillin allergy is <1% (<6 h onset)."),
        ("Neonates: NO Ceftriaxone + IV Calcium!", "Fatal calcium-ceftriaxone precipitation + bilirubin displacement (kernicterus). Prefer cefazolin or cefotaxime (infants <6 weeks)."),
    ],
    "ch02": [
        ("Ertapenem Misses Pseudomonas & Acinetobacter!", "Meropenem and imipenem cover Pseudomonas aeruginosa; ertapenem does NOT. All carbapenems are on the PHAC (Public Health Agency of Canada) Reserve List."),
        ("Carbapenems + Valproic Acid = Breakthrough Seizures!", "ALL carbapenems sharply drop valproic acid concentrations. And NEVER use imipenem for bacterial meningitis (higher seizure risk — use meropenem 2 g IV Q8H)."),
        ("NO CPS Dose for Ceftaroline, Ceftobiprole, or IV Aztreonam!", "5th-gen cephalosporins bind PBP2a (Penicillin-Binding Protein 2a) for MRSA, and aztreonam covers Gram-negative aerobes ONLY — never invent CPS (Compendium of Pharmaceuticals and Specialties) doses for them."),
    ],
    "ch03": [
        ("Chlamydia: Non-Pregnant vs. Pregnant Split!", "Non-pregnant FIRST-LINE = doxycycline 100 mg PO (Per Os) BID (twice daily) × 7 d. Pregnant = AZITHROMYCIN 1 g PO single dose (re-dose if vomits!) or amoxicillin 500 mg PO TID × 7 d."),
        ("Clarithromycin = Potent CYP3A4 Inhibitor + AVOID in Pregnancy!", "CYP3A4 (Cytochrome P450 3A4) inhibition spikes statins, CCBs, benzodiazepines & warfarin INR (International Normalized Ratio). Azithromycin is safer in pregnancy & with CYP3A4 substrates."),
        ("Doxycycline: Upright 30 Min + 2 h Cations + NO <8 yrs!", "Esophageal injury warning! Separate Al/Bi/Fe/Mg by 2 hours. Contraindicated in pregnancy and children <8 years (teeth/bone). No renal adjustment needed!"),
    ],
    "ch04": [
        ("Moxifloxacin Trap: Anaerobes YES, Pseudomonas/UTI NO!", "Ciprofloxacin covers Pseudomonas (NO anaerobes/atypicals). Levofloxacin covers respiratory + Pseudomonas. Moxifloxacin covers Bacteroides fragilis anaerobes, NOT Pseudomonas or UTI!"),
        ("Fluoroquinolone Warnings: Tendons, Aorta & Cations (2 h/6 h)!", "RESERVED class! Achilles rupture risk jumps in older adults + corticosteroids. Separate 2 hours BEFORE or 6 hours AFTER antacids/calcium/iron/sucralfate. Avoid <18 yrs & pregnancy."),
        ("Aminoglycosides: O₂-Dependent (NO Anaerobes) + IBW!", "Never monotherapy for Gram-positives/enterococci (require cell-wall synergy!). Dose by Ideal Body Weight (IBW), prefer once-daily dosing, avoid in pregnancy (fetal ototoxicity/nephrotoxicity)."),
    ],
    "ch05": [
        ("Daptomycin + Pneumonia = Treatment Failure!", "Pulmonary surfactant inactivates daptomycin! Monitor weekly CPK (Creatine Phosphokinase) & hold statins. Remember linezolid for MRSA/VRE pneumonia (stop >48 h empiric if MRSA unconfirmed)."),
        ("Vancomycin Red Man Syndrome ≠ True Allergy!", "Infuse slowly over ≥1 hour! Target AUC/MIC 400–600 mg·h/L (meningitis trough 15–20 mg/L; give ceftriaxone 2 h FIRST!). Consider alternative if MIC ≥2 mg/L. PO vancomycin = C. difficile ONLY."),
        ("Clindamycin: D-Test for MRSA + NO IE Prophylaxis (CPS 2024)!", "POSITIVE D-test = inducible resistance → DO NOT use clindamycin! Highest risk of Clostridioides difficile infection among antibiotics."),
    ],
    "ch06": [
        ("TMP-SMX: NOT Group A Strep, NOT Pseudomonas, Watch K⁺ & G6PD!", "First-line cystitis ONLY if local E. coli resistance <20%. Hyperkalaemia w/ ACEi/ARB/spironolactone, G6PD haemolysis, SJS/DRESS. Avoid 1st trimester (neural tube) & last 6 wk (kernicterus)!"),
        ("Metronidazole: 48 h Alcohol + DUAL Pregnancy Nuance!", "Disulfiram-like reaction during & 48 h after ethanol. CAP chapter says avoid 1st trimester; STI chapter says 500 mg PO BID × 7 d is safe & preferred for trichomoniasis/BV! Zero aerobes!"),
        ("Nitrofurantoin/Fosfomycin/Pivmecillinam: NEVER Pyelonephritis!", "Urine-only levels! Nitrofurantoin contraindicated if CrCl (Creatinine Clearance) <30 mL/min. Also NO CPS dose for colistin or tigecycline (tigecycline: black-box mortality, NO Pseudo/Proteus/UTI/bacteraemia)."),
    ],
}

NODE_EXTRACT = r"""
const fs = require('fs');
const vm = require('vm');
const files = JSON.parse(process.argv[1]);
const out = {};
for (const [chId, fp] of files) {
  const html = fs.readFileSync(fp, 'utf8');
  const m = html.match(/BOOK_STUDY\.register\((\{[\s\S]*?\})\);\s*\n/);
  if (!m) { out[chId] = null; continue; }
  out[chId] = vm.runInNewContext('(' + m[1] + ')');
}
process.stdout.write(JSON.stringify(out));
"""

file_pairs = [[ch_id, str(SITE_BOOK / ch_id / "index.html")] for _, _, ch_id, _ in CHAPTER_META]
raw = subprocess.check_output(["node", "-e", NODE_EXTRACT, json.dumps(file_pairs)], text=True, encoding="utf-8")
extracted = json.loads(raw)

stickers = []
sid = 1
for ch_num, unit_num, ch_id, ch_title in CHAPTER_META:
    u_info = next(u for u in UNITS if u["unit"] == unit_num)
    data = extracted.get(ch_id) or {}

    for trap_title, trap_body in EXAM_TRAPS.get(ch_id, []):
        stickers.append({
            "id": f"{ch_id}-trap-{sid}",
            "unit": unit_num,
            "chapter": ch_num,
            "chapterId": ch_id,
            "chapterTitle": ch_title,
            "type": "trap",
            "badge": "⚠️ PEBC Exam Trap",
            "front": trap_title,
            "back": trap_body,
        })
        sid += 1

    for law_title, law_formula, law_note in (data.get("laws") or []):
        stickers.append({
            "id": f"{ch_id}-law-{sid}",
            "unit": unit_num,
            "chapter": ch_num,
            "chapterId": ch_id,
            "chapterTitle": ch_title,
            "type": "law",
            "badge": "💊 Dosing & PK/PD",
            "front": law_title,
            "formula": law_formula,
            "back": law_note,
        })
        sid += 1

    for term_en, sub_lbl, def_txt in (data.get("terms") or []):
        stickers.append({
            "id": f"{ch_id}-term-{sid}",
            "unit": unit_num,
            "chapter": ch_num,
            "chapterId": ch_id,
            "chapterTitle": ch_title,
            "type": "term",
            "badge": "🔤 Term & Abbr",
            "front": term_en,
            "sub": sub_lbl,
            "back": def_txt,
        })
        sid += 1

    for comp in (data.get("comparisons") or []):
        stickers.append({
            "id": f"{ch_id}-cmp-{sid}",
            "unit": unit_num,
            "chapter": ch_num,
            "chapterId": ch_id,
            "chapterTitle": ch_title,
            "type": "compare",
            "badge": "⚖️ Spectrum Table",
            "front": comp.get("title", "Comparison"),
            "table": {
                "headers": comp.get("headers") or [],
                "rows": comp.get("rows") or [],
            },
        })
        sid += 1

    for q_txt, a_txt in (data.get("whyList") or []):
        stickers.append({
            "id": f"{ch_id}-why-{sid}",
            "unit": unit_num,
            "chapter": ch_num,
            "chapterId": ch_id,
            "chapterTitle": ch_title,
            "type": "why",
            "badge": "💡 Clinical Why",
            "front": q_txt,
            "back": a_txt,
        })
        sid += 1

counts = {}
for s in stickers:
    counts[s["type"]] = counts.get(s["type"], 0) + 1

payload = {
    "bookSlug": "pebc-antibiotics-cps",
    "bookTitle": "Antibiotics — CPS Summary (PEBC Part I)",
    "liveUrl": "https://saskw2010.github.io/papermorph-books/pebc-antibiotics-cps/",
    "total": len(stickers),
    "counts": counts,
    "units": UNITS,
    "chapters": [
        {"chapter": n, "unit": u, "chapterId": cid, "title": t}
        for n, u, cid, t in CHAPTER_META
    ],
    "stickers": stickers,
}

OUT_FILE.write_text("window.STICKERS_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(f"STICKERS_WRITTEN: total={len(stickers)} counts={counts}")
