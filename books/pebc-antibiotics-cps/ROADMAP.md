# Curriculum Roadmap — Antibiotics (CPS Summary · PEBC Part I)

**Book Slug:** `pebc-antibiotics-cps`  
**Target Exam:** PEBC (Pharmacy Examining Board of Canada) Qualifying Examination — Part I (Multiple-Choice Questions [MCQ], February 2027: Feb 10–12, 16–20, 22–25)  
**Primary Source:** CPS (Compendium of Pharmaceuticals and Specialties) Therapeutic Choices — 9 Infectious Diseases chapters checked November 22, 2026 (University of Victoria access).

> **Important Scope Note:** There is **no** standalone "Antimicrobial Therapy" chapter in CPS (Compendium of Pharmaceuticals and Specialties) Therapeutic Choices. All spectrum, adult dosing, toxicity, interaction, and pregnancy notes are synthesized from the 9 infection-specific chapters below. Mechanism of action and bactericidal vs. bacteriostatic classifications reflect standard pharmacology (flagged where CPS explicitly states them). Paediatric dosing is abbreviated — always verify full paediatric tables in CPS.

---

## 9 CPS Source Chapters Mapped

1. Urinary Tract Infection (UTI — rev. May 31, 2024)
2. Community-Acquired Pneumonia (CAP — rev. Apr 2, 2025)
3. Bacterial Skin Infections (rev. Dec 17, 2025)
4. Bacterial Meningitis (rev. Jun 24, 2025)
5. Diabetic Foot Infections (DFI — rev. Aug 12, 2025)
6. Infective Endocarditis (IE — Management and Prevention, rev. Nov 27, 2024)
7. Sexually Transmitted Infections (STI — rev. Dec 7, 2023)
8. Acute Osteomyelitis (rev. May 15, 2024)
9. Infections in the Cancer Patient (incl. Febrile Neutropenia [FN] — rev. Jul 21, 2025)

*Not read (out of scope for antibiotics):* 14 other Infectious Diseases chapters (e.g., Tuberculosis, Human Immunodeficiency Virus [HIV], Lyme Disease, Malaria, Influenza, Herpesvirus, Acute Otitis Media, Group A Streptococcal [GAS] Pharyngitis).

---

## 3-Unit / 6-Chapter Learning Architecture

| Unit | Chapter | Title | PDF Sections Covered | Companion Assets |
|---|---|---|---|---|
| **Unit 1: Principles & Beta-Lactams** | `ch01` | General Antimicrobial Principles, PK/PD, Renal Dosing & Beta-Lactam Allergy | Page 1 (All General Principles, Durations, NEVER-USE Rules, Allergy Side Chains, Neonatal Ca²⁺ Warning) | 11 animated beats · 1+6 PEBC MCQs · Clinical Decision Lab · Study Sheet |
| **Unit 1: Principles & Beta-Lactams** | `ch02` | Penicillins, Cephalosporins (Gen 1–5), Carbapenems & Aztreonam | §1 Penicillins · §2 Cephalosporins (incl. Ceftaroline/Ceftobiprole CPS gaps) · §3 Carbapenems · §4 Aztreonam (CPS gap) | 11 animated beats · 1+6 PEBC MCQs · Beta-Lactam Selector Lab · Study Sheet |
| **Unit 2: Ribosomal & DNA Inhibitors** | `ch03` | Macrolides & Tetracyclines | §5 Macrolides · §6 Tetracyclines | 11 animated beats · 1+6 PEBC MCQs · Pregnancy & CYP3A4 Lab · Study Sheet |
| **Unit 2: Ribosomal & DNA Inhibitors** | `ch04` | Fluoroquinolones & Aminoglycosides | §7 Fluoroquinolones · §8 Aminoglycosides | 11 animated beats · 1+6 PEBC MCQs · Stewardship & Toxicity Lab · Study Sheet |
| **Unit 3: Gram-Positive Reserve, UTI/Anaerobe & Matrix** | `ch05` | Vancomycin, Clindamycin, Linezolid & Daptomycin | §9 Vancomycin · §10 Clindamycin · §14 Linezolid · §15 Daptomycin | 11 animated beats · 1+6 PEBC MCQs · MRSA/VRE Monitoring Lab · Study Sheet |
| **Unit 3: Gram-Positive Reserve, UTI/Anaerobe & Matrix** | `ch06` | TMP-SMX, Metronidazole, Urinary & Special Agents + Master Spectrum Matrix | §11 TMP-SMX · §12 Metronidazole · §13 Nitrofurantoin · §16 Other Agents · §17 Colistin & Tigecycline (CPS gaps) · Master Matrix · Gaps & Flags | 11 animated beats · 1+6 PEBC MCQs · Master Spectrum & Contraindication Lab · Study Sheet |

---

## Companion Modules Included

- **Dual-Voice Audio Narration (`en` Jenny / `en-m` Guy):** 6 chapters × 11 beats × 2 voices = **132 MP3 files** + `timings.js` (with ready-to-run `tools/pebc-antibiotics-cps/gemini_tts.py` for upgrading to Gemini 2.5 TTS).
- **Interactive Mind Maps (`site/pebc-antibiotics-cps/mindmaps/`):** Full-curriculum overview + 3 unit mind maps with Recall Mode, Search, Tree view, Print A4 landscape, and SVG/PNG export.
- **Assessments, Mock PEBC Exam, Abbreviations Decoder & Roadmap (`site/pebc-antibiotics-cps/assessments/`):**
  - 6 Clinical Module Case Sets × 3 Parallel Forms (A / B / C) × 4 PEBC MCQ vignettes = **72 MCQs**
  - **36 True / False Rapid Pearls**
  - **2 Timed Block Exams** (12 Qs each = **24 MCQs**)
  - **1 Timed Mock PEBC Part I Exam** (**24 MCQs**, 35 minutes) + Official Exam Blueprint
  - **Abbreviations Decoder (A–Z):** searchable & printable glossary of **75+ clinical, microbiological, dosing, and PK/PD abbreviations**
  - **Interactive Curriculum Roadmap & Study Plan** (persisted in `localStorage`)
- **Exam-Night Stickers (`site/pebc-antibiotics-cps/stickers/`):** **90 rapid-revision sticker cards** (including **18 high-yield PEBC Exam Traps**) with Reel Mode, Printable Wall, Quiz Mode, and mastery tracking.
- **NoorArena Curriculum Pack (`books/pebc-antibiotics-cps/noor-pack/`):**
  - `skills-tree.json`: **12 clinical skills** across 3 units
  - `u01.bank.json`, `u02.bank.json`, `u03.bank.json`: **48 L1–L4 PEBC MCQ vignette items** (balanced `{0:12, 1:12, 2:12, 3:12}`)
  - `generators.json`: **4 parametric clinical dosing generators** (Vancomycin, Gentamicin, Amikacin, Meningitis Ampicillin)

---

## CPS Gaps & Exam Flags (Explicitly Preserved)

1. **No CPS Therapeutic Choices dose** for IV **aztreonam**, **colistin**, **tigecycline**, **ceftaroline**, or **ceftobiprole** — never invent doses for these 5 agents.
2. **Ceftriaxone gonorrhoea dose:** CPS 2023 chapter states **250 mg IM (Intramuscular) single dose + azithromycin 1 g PO (Per Os / By Mouth)** — know this exact CPS figure while noting newer public health guidelines use higher doses.
3. **Metronidazole in pregnancy:** CAP (Community-Acquired Pneumonia) chapter advises avoiding in the 1st trimester; STI (Sexually Transmitted Infection) chapter states 500 mg PO BID × 7 days is safe & treatment of choice for trichomoniasis/BV (Bacterial Vaginosis) — know both statements and their clinical context.
4. **Clindamycin endocarditis prophylaxis:** Explicitly **NOT recommended** (CPS 2024).
5. **All abbreviations expanded everywhere** in standalone questions, explanations, stickers, and glossary.
