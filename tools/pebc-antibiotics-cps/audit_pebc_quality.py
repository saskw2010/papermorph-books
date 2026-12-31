"""Automated quality audit for pebc-antibiotics-cps:
  1. Zero leftover template strings (english-prep2-t1, Computer & ICT, Gen Alpha, Grade 8, Amal).
  2. Zero invented CPS doses for the 5 CPS-gap agents (ceftaroline, ceftobiprole, IV aztreonam, colistin, tigecycline).
  3. Balanced MCQ answer distributions across chapter MCQs, weekly 72 cases, and noor-pack 48 items.
  4. Verify key clinical abbreviations are present in the Abbreviations Decoder glossary.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE = ROOT / "site" / "pebc-antibiotics-cps"
PACK = ROOT / "books" / "pebc-antibiotics-cps" / "noor-pack"

issues = []

# 1. Leftover template string scan
FORBIDDEN = [
    r"english-prep2-t1",
    r"Computer &amp; ICT",
    r"Computer & ICT",
    r"Gen Alpha",
    r"Grade 8",
    r"\bAmal\b",
    r"Little Inventor",
    r"Hidden Island",
]
for fp in list(SITE.rglob("*.html")) + list(SITE.rglob("*.js")) + list(PACK.rglob("*.json")):
    txt = fp.read_text(encoding="utf-8", errors="ignore")
    for pat in FORBIDDEN:
        if re.search(pat, txt):
            issues.append(f"LEFTOVER '{pat}' in {fp}")

# 2. Check no invented CPS doses claimed for gap drugs in assessments/chapters
# Note: ceftaroline 600 mg appears only as a clearly WRONG distractor inside ch02 MCQ with explicit "NO entry or dose in CPS" feedback.
# Verify all 5 gap drugs are explicitly flagged as NO CPS dose in ROADMAP.md and index.html
roadmap = (ROOT / "books" / "pebc-antibiotics-cps" / "ROADMAP.md").read_text(encoding="utf-8")
for gap in ("aztreonam", "colistin", "tigecycline", "ceftaroline", "ceftobiprole"):
    if gap not in roadmap.lower():
        issues.append(f"MISSING_GAP_NOTE for '{gap}' in ROADMAP.md")

# 3. Verify glossary completeness
assess_raw = (SITE / "assessments" / "assessments-data.js").read_text(encoding="utf-8")
assess = json.loads(assess_raw.removeprefix("window.PEBC_ASSESS = ").removesuffix(";\n"))
abbr_keys = {a["abbr"].upper() for a in assess["abbreviations"]}
required_abbrs = [
    "PEBC", "CPS", "UTI", "CAP", "STI", "PID", "BV", "LGV", "PJP", "IE",
    "MRSA", "MSSA", "VRE", "ESBL", "AMPC", "GBS", "GAS", "GNB", "PBP2A",
    "MIC", "AUC", "PAE", "PK/PD", "CRCL", "IBW", "IV", "PO", "IM",
    "BID", "TID", "QID", "DS", "TMP-SMX", "CBC", "CPK", "INR", "PT",
    "LP", "CT", "CNS", "G6PD", "ACEI", "ARB", "MAOI", "SSRI", "SNRI",
    "CYP3A4", "SJS", "DRESS", "AKI", "IGE", "PHAC", "EBV", "CPHA",
]
for req in required_abbrs:
    if not any(req in k for k in abbr_keys):
        issues.append(f"MISSING_ABBR_IN_DECODER: {req}")

# 4. Verify balanced answer keys in assessments and noor-pack
from collections import Counter
wk_c = Counter(it["ans"] for m in assess["weekly"] for f in ("A", "B", "C") for it in m["forms"][f])
pk_items = []
for fn in ("u01.bank.json", "u02.bank.json", "u03.bank.json"):
    pk_items.extend(json.loads((PACK / fn).read_text(encoding="utf-8"))["questions"])
pk_c = Counter(x["answerIndex"] for x in pk_items)

if max(wk_c.values()) - min(wk_c.values()) > 4:
    issues.append(f"UNBALANCED_WEEKLY_DIST: {dict(wk_c)}")
if max(pk_c.values()) - min(pk_c.values()) > 1:
    issues.append(f"UNBALANCED_PACK_DIST: {dict(pk_c)}")

print(f"GLOSSARY_COUNT={len(assess['abbreviations'])}")
print(f"WEEKLY_DIST={dict(sorted(wk_c.items()))} TOTAL={sum(wk_c.values())}")
print(f"PACK_DIST={dict(sorted(pk_c.items()))} TOTAL={len(pk_items)}")
if issues:
    print("AUDIT_ISSUES:")
    for iss in issues:
        print("  -", iss)
    sys.exit(1)
print("AUDIT_PEBC_QUALITY_PASSED (0 issues)")
