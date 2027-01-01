"""Generate all 6 interactive chapters (ch01..ch06) and 12 dual narration JSONs
for Antibiotics — CPS Summary (PEBC Part I) (`pebc-antibiotics-cps`).

Outputs:
  - site/pebc-antibiotics-cps/ch01..ch06/index.html
  - content/pebc-antibiotics-cps/ch01..ch06/narration.en.json   (en-US-JennyNeural)
  - content/pebc-antibiotics-cps/ch01..ch06/narration.en-m.json (en-US-GuyNeural)
"""
import json
import pathlib
import re
import sys
from collections import Counter

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))

from chapters_unit1 import UNIT1_LESSONS
from chapters_unit2 import UNIT2_LESSONS
from chapters_unit3 import UNIT3_LESSONS

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE = ROOT / "site" / "pebc-antibiotics-cps"
CONTENT = ROOT / "content" / "pebc-antibiotics-cps"

LESSONS = UNIT1_LESSONS + UNIT2_LESSONS + UNIT3_LESSONS

# Deterministically balance correct answer positions across 0, 1, 2, 3 (anti-first-choice bias)
_global_q_idx = 0
for _les in LESSONS:
    _chk = _les["check"]
    _target = _global_q_idx % 4
    _cur = _chk["right"]
    if _cur != _target:
        _o = list(_chk["opts"])
        _b = list(_chk["bad"])
        _o[_cur], _o[_target] = _o[_target], _o[_cur]
        _b[_cur], _b[_target] = _b[_target], _b[_cur]
        _chk["opts"], _chk["bad"], _chk["right"] = _o, _b, _target
    _global_q_idx += 1
    for _fq in _les["final"]:
        _target = _global_q_idx % 4
        _cur = _fq["r"]
        if _cur != _target:
            _o = list(_fq["o"])
            _w = list(_fq.get("why_wrong") or [None] * 4)
            _o[_cur], _o[_target] = _o[_target], _o[_cur]
            _w[_cur], _w[_target] = _w[_target], _w[_cur]
            _fq["o"], _fq["why_wrong"], _fq["r"] = _o, _w, _target
        _global_q_idx += 1

# Verify balanced answer distribution across all 42 chapter MCQs (6 checks + 36 finals)
dist = Counter()
for les in LESSONS:
    dist[les["check"]["right"]] += 1
    for q in les["final"]:
        dist[q["r"]] += 1
print("CHAPTER_MCQ_ANSWER_DISTRIBUTION:", dict(sorted(dist.items())))


def js(val):
    return json.dumps(val, ensure_ascii=False)


def speak_clean(text: str) -> str:
    """Convert dense clinical abbreviations to natural spoken English for TTS voices."""
    t = str(text)
    repls = [
        ("≥", " greater than or equal to "),
        ("≤", " less than or equal to "),
        ("↔", " cross-reacts with "),
        ("→", " leads to "),
        ("↓", " decreases "),
        ("↑", " increases "),
        ("÷", " divided "),
        ("×", " for "),
        ("·", ". "),
        (" | ", ". "),
        ("mL/min", "millilitres per minute"),
        ("mg·h/L", "milligram hours per litre"),
        ("mg/kg/d", "milligrams per kilogram per day"),
        ("mg/kg/day", "milligrams per kilogram per day"),
        ("mg/kg", "milligrams per kilogram"),
        ("mg/L", "milligrams per litre"),
        ("Q4H", "every 4 hours"),
        ("Q6–8H", "every 6 to 8 hours"),
        ("Q6H", "every 6 hours"),
        ("Q8–12H", "every 8 to 12 hours"),
        ("Q8H", "every 8 hours"),
        ("Q12H", "every 12 hours"),
        ("Q24H", "every 24 hours"),
        ("BID", "twice daily"),
        ("TID", "three times daily"),
        ("QID", "four times daily"),
        ("PO", "by mouth"),
        ("IV", "intravenous"),
        ("IM", "intramuscular"),
        ("CrCl", "creatinine clearance"),
        ("AUC/MIC", "area under the curve to minimum inhibitory concentration ratio"),
        ("T>MIC", "time above minimum inhibitory concentration"),
        ("MIC", "minimum inhibitory concentration"),
        ("TMP-SMX", "trimethoprim sulfamethoxazole"),
        ("PK/PD", "pharmacokinetics and pharmacodynamics"),
        ("MRSA", "methicillin-resistant staph aureus"),
        ("MSSA", "methicillin-susceptible staph aureus"),
        ("VRE", "vancomycin-resistant enterococci"),
        ("ESBL", "extended-spectrum beta-lactamase"),
        ("CBC", "complete blood count"),
        ("CPK", "creatine phosphokinase"),
        ("INR", "international normalized ratio"),
        ("MAOI", "monoamine oxidase inhibitor"),
        ("SSRIs", "selective serotonin reuptake inhibitors"),
        ("SSRI", "selective serotonin reuptake inhibitor"),
        ("G6PD", "glucose-6-phosphate dehydrogenase"),
        ("PHAC", "Public Health Agency of Canada"),
        ("PEBC", "P-E-B-C"),
        ("CPS", "C-P-S"),
        ("wk", "weeks"),
        ("d ", "days "),
        ("h ", "hours "),
    ]
    for a, b in repls:
        t = t.replace(a, b)
    t = re.sub(r"\s+", " ", t).strip()
    return t


for les in LESSONS:
    ch_id = f"ch{les['num']:02d}"
    next_link = f"'../ch{les['num']+1:02d}/'" if les["num"] < 6 else "null"
    col = les["color"]
    ch_dir = SITE / ch_id
    ch_dir.mkdir(parents=True, exist_ok=True)
    nar_dir = CONTENT / ch_id
    nar_dir.mkdir(parents=True, exist_ok=True)

    q_chk = les["check"]
    chk_opts = [[o] for o in q_chk["opts"]]
    final_items_js = []
    for qi, fq in enumerate(les["final"], start=1):
        fbs = fq.get("why_wrong") or [None if j == fq["r"] else "Review the CPS (Compendium of Pharmaceuticals and Specialties) clinical rule." for j in range(4)]
        final_items_js.append(
            f"      {{\n"
            f"        id: 'p-{ch_id}-f{qi}',\n"
            f"        prompt: [{js(fq['p'])}],\n"
            f"        build: choice({js([[o] for o in fq['o']])}, {fq['r']}, {js(fq['fb'])}, {js(fbs)}),\n"
            f"      }}"
        )

    lab_items_js = js([
        {"label": it[0], "meta": it[1], "out": it[2], "note": it[3]}
        for it in les["lab"]["items"]
    ])

    study_terms_js = js([[t[0], t[1], t[2]] for t in les["vocab"]])
    study_laws_js = js([[l[0], l[1], l[2]] for l in les["laws"]])
    study_comp_js = js([les["comparison"]])
    study_why_js = js([[w[0], w[1]] for w in les["why"]])

    html_text = f"""<!doctype html>
<html lang="en" dir="ltr" data-book-slug="pebc-antibiotics-cps">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Chapter {les['num']}: {les['title']} | PEBC Part I</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23071318'/%3E%3Crect x='14' y='24' width='36' height='16' rx='8' transform='rotate(-35 32 32)' fill='none' stroke='%2314b8a6' stroke-width='4'/%3E%3Cpath d='M26 24l12 16' stroke='%23f59e0b' stroke-width='4'/%3E%3C/svg%3E">
<link rel="stylesheet" href="../lib/engine.css">
<link rel="expect" href="#bar" blocking="render">
<style>
  /* Ensure PEBC clinical vignette stems and 4 options wrap cleanly with high readability */
  :root .card.band {{
    grid-template-columns: auto minmax(340px, 1.3fr) auto auto;
    max-height: 46vh;
    overflow-y: auto;
  }}
  :root .card .prompt, :root .card p {{ line-height: 1.48; }}
  :root .opts button {{ text-align: left; white-space: normal; line-height: 1.35; padding: 10px 14px; }}
  @media (max-width: 720px) {{
    :root .card.band {{ grid-template-columns: 1fr; max-height: 58vh; }}
  }}
</style>
</head>
<body>
<script src="../lib/voice-picker.js"></script>
<script src="../lib/engine.js"></script>
<script src="../lib/study-kit.js"></script>
<script src="../lib/student-card.js"></script>
<script src="../lib/noor-bridge.js"></script>
<script src="audio/en/timings.js"></script>
<script>window.TIMINGS_EN = window.TIMINGS;</script>
<script src="audio/en-m/timings.js"></script>
<script>window.TIMINGS_ENM = window.TIMINGS; window.TIMINGS = (window.VOICE_PICK && window.VOICE_PICK.lang === 'en-m') ? window.TIMINGS_ENM : window.TIMINGS_EN;</script>
<script>
'use strict';
const CHAPTER = {{ number: {les['num']}, title: {js(les['title'])}, minutes: 10, language: 'en', next: {next_link} }};
const EC = {{ main: {js(col)}, acc: '#f59e0b', sec: '#38bdf8', pink: '#fb7185', vio: '#a78bfa', bad: '#fb7185' }};

const et = (p, str, x, y, t0, {{ size = 28, fill = COL.chalk, anchor = 'middle', weight = 700, dur = 0.42 }} = {{}}) => {{
  const e = T(p, str, {{ x, y, size, fill, anchor, weight, o: 0 }});
  if (t0 !== null) show(e, t0, dur);
  return e;
}};
const en_card = (p, x, y, w, h, colr, t0, {{ fill = '#0f252e', rx = 20, sw = 2.6 }} = {{}}) => {{
  const g = G(p, {{ x, y, o: 0 }});
  mk('rect', {{ x: -w / 2, y: -h / 2, width: w, height: h, rx, fill, stroke: colr, 'stroke-width': sw }}, g);
  if (t0 !== null) show(g, t0, 0.42);
  return g;
}};
const epill = (p, label, x, y, w, colr, t0, size = 18) => {{
  const g = G(p, {{ x, y, o: 0 }});
  mk('rect', {{ x: -w / 2, y: -19, width: w, height: 38, rx: 19, fill: colr, 'fill-opacity': 0.18, stroke: colr, 'stroke-width': 2 }}, g);
  T(g, label, {{ x: 0, y: 7, size, fill: colr, weight: 800, anchor: 'middle' }});
  if (t0 !== null) show(g, t0, 0.38);
  return g;
}};
const ewrap = (s, n) => {{
  const w = String(s || '').split(' ');
  const out = []; let cur = '';
  for (const x of w) {{
    if ((cur + ' ' + x).trim().length <= n) cur = (cur + ' ' + x).trim();
    else {{ if (cur) out.push(cur); cur = x; }}
  }}
  if (cur) out.push(cur);
  return out;
}};
const ebox = (p, x, y, w, h, tag, head, body, colr, t0) => {{
  const g = en_card(p, x, y, w, h, colr, t0);
  const tw = Math.min(w - 48, Math.max(150, tag.length * 9.8 + 34));
  mk('rect', {{ x: -w / 2 + 18, y: -h / 2 + 14, width: tw, height: 28, rx: 14, fill: colr, 'fill-opacity': 0.2, stroke: colr, 'stroke-width': 1.5 }}, g);
  T(g, tag, {{ x: -w / 2 + 18 + tw / 2, y: -h / 2 + 34, size: 14.5, fill: colr, weight: 800, anchor: 'middle' }});
  const hl = ewrap(head, Math.floor((w - 42) / 11.2));
  hl.slice(0, 1).forEach(ln => T(g, ln, {{ x: -w / 2 + 20, y: -h / 2 + 72, size: 21, fill: COL.chalk, weight: 800, anchor: 'start' }}));
  const lines = ewrap(body, Math.floor((w - 44) / 9.2));
  lines.slice(0, h > 165 ? 4 : 3).forEach((ln, i) => T(g, ln, {{ x: -w / 2 + 20, y: -h / 2 + 102 + i * 22, size: 16.5, fill: COL.dim, weight: 600, anchor: 'start' }}));
  return g;
}};

BOOK_STUDY.configure({{
  slug: 'pebc-antibiotics-cps',
  labTag: {js(les['lab_tag'])},
  tabLabels: {{ terms: 'Terms & Abbr', laws: 'Dosing & PK/PD', comparisons: 'Spectrum Tables', why: 'Clinical Why' }},
}});

BOOK_STUDY.register({{
  title: {js(f"Chapter {les['num']}: {les['title']}")},
  subtitle: {js(les['subtitle'])},
  terms: {study_terms_js},
  laws: {study_laws_js},
  comparisons: {study_comp_js},
  whyList: {study_why_js},
}});

const LAB_ITEMS = {lab_items_js};
const labState = {{ idx: 0, g: null }};
function renderLab(s) {{
  const g = labState.g;
  if (!g) return;
  g.replaceChildren();
  const it = LAB_ITEMS[s.idx] || LAB_ITEMS[0];
  const box = en_card(g, 800, 355, 1260, 360, EC.main, null);
  epill(box, it.label, 0, -130, Math.min(500, Math.max(280, it.label.length * 11 + 44)), EC.main, null, 19);
  T(box, it.meta, {{ x: 0, y: -66, size: 23, fill: EC.acc, anchor: 'middle', weight: 700 }});
  const lines = ewrap(it.out, 72);
  lines.slice(0, 3).forEach((ln, i) => T(box, ln, {{ x: 0, y: -8 + i * 36, size: 24, fill: COL.chalk, anchor: 'middle', weight: 800 }}));
  ewrap(it.note, 86).slice(0, 2).forEach((ln, i) => T(box, ln, {{ x: 0, y: 112 + i * 25, size: 18, fill: EC.sec, anchor: 'middle', weight: 600 }}));
}}

const BEATS = [
  ['intro', {js(les['title'])}, (m) => {{
    const p = panel(0);
    epill(p, {js(f"PEBC Part I · Unit {les['unit']} · Chapter {les['num']}")}, 800, 200, 420, EC.main, 0.1, 18);
    const tl = ewrap({js(les['title'])}, 34);
    tl.forEach((ln, i) => et(p, ln, 800, 295 + i * 60, 0.2, {{ size: 46, fill: COL.chalk, weight: 800 }}));
    et(p, {js(les['grammar_title'])}, 800, 455, 0.35, {{ size: 24, fill: EC.acc }});
    ewrap({js(les['intro_sub'])}, 78).slice(0, 2).forEach((ln, i) => et(p, ln, 800, 520 + i * 30, m('sub'), {{ size: 21, fill: COL.dim, weight: 600 }}));
  }}],

  ['hook', 'Core Clinical Rule', (m) => {{
    const p = panel(0);
    et(p, {js(les['hook_title'])}, 800, 120, 0.1, {{ size: 34, fill: EC.main, weight: 800 }});
    const g = en_card(p, 800, 360, 1280, 290, EC.main, 0.2);
    ewrap({js(les['hook_eq'])}, 64).forEach((ln, i) => T(g, ln, {{ x: 0, y: -56 + i * 38, size: 26, fill: COL.chalk, anchor: 'middle', weight: 800 }}));
    show(T(g, {js(les['hook_result'])}, {{ x: 0, y: 66, size: 28, fill: EC.acc, anchor: 'middle', weight: 800, o: 0 }}), m('hit'), 0.5);
    epill(p, 'CPS (Compendium of Pharmaceuticals and Specialties) · PEBC Part I', 800, 595, 680, EC.sec, m('hit') + 0.25, 18);
  }}],

  ['vocab', 'Terms & Abbreviations', (m) => {{
    const p = panel(0);
    et(p, 'Key Clinical Terms & Abbreviations (Expanded)', 800, 76, 0.1, {{ size: 32, fill: EC.sec, weight: 800 }});
    const items = {js(les['vocab'])};
    items.forEach((v, i) => {{
      const col = i < 3 ? 425 : 1175;
      const row = i < 3 ? (212 + i * 182) : (300 + (i - 3) * 182);
      ebox(p, col, row, 710, 166, v[1], v[0], v[2], EC.main, m('v' + (i + 1)));
    }});
  }}],

  ['grammar', 'Mechanism & CPS Doses', (m) => {{
    const p = panel(0);
    et(p, {js(les['grammar_title'])}, 800, 84, 0.1, {{ size: 32, fill: EC.acc, weight: 800 }});
    const laws = {js(les['laws'])};
    laws.forEach((lw, i) => {{
      ebox(p, 800, 224 + i * 186, 1300, 168, 'RULE ' + (i + 1) + ' — ' + lw[0], lw[1], lw[2], i === 1 ? EC.sec : EC.acc, m('r' + (i + 1)));
    }});
  }}],

  ['examples', 'Clinical Pearls in Practice', (m) => {{
    const p = panel(0);
    et(p, 'High-Yield Clinical Scenarios (CPS)', 800, 84, 0.1, {{ size: 32, fill: EC.main, weight: 800 }});
    const ex = {js(les['examples'])};
    ex.forEach((e, i) => {{
      ebox(p, 800, 224 + i * 186, 1300, 168, e[0], e[1], e[2], [EC.main, EC.sec, EC.acc][i % 3], m('e' + (i + 1)));
    }});
  }}],

  ['check1', 'PEBC Quick Case', () => {{
    const p = panel(0);
    et(p, 'PEBC (Pharmacy Examining Board of Canada) Quick Case', 800, 145, 0.1, {{ size: 34, fill: EC.sec, weight: 800 }});
    const g = en_card(p, 800, 275, 1180, 140, EC.sec, 0.2);
    T(g, {js(q_chk['short_board'])}, {{ x: 0, y: -12, size: 25, fill: EC.acc, anchor: 'middle', weight: 800 }});
    T(g, 'Read the full clinical vignette & 4 options below', {{ x: 0, y: 28, size: 20, fill: COL.dim, anchor: 'middle', weight: 600 }});
  }}, {{
    ask: done => quiz(BAND, [{{
      id: 'c-{ch_id}-q1',
      prompt: [{js(q_chk['prompt'])}],
      build: choice({js(chk_opts)}, {q_chk['right']}, {js(q_chk['ok'])}, {js(q_chk['bad'])}),
    }}], done, 'PEBC Quick Case'),
  }}],

  ['skills', 'Red Flags & Spectrum Traps', (m) => {{
    const p = panel(0);
    et(p, {js(les['skill_title'])}, 800, 90, 0.1, {{ size: 33, fill: EC.pink, weight: 800 }});
    const sc = {js(les['skill_cards'])};
    sc.forEach((c, i) => {{
      const g = en_card(p, 305 + i * 495, 385, 455, 355, [EC.main, EC.sec, EC.acc][i % 3], m('s' + (i + 1)));
      epill(g, c[0], 0, -125, 360, [EC.main, EC.sec, EC.acc][i % 3], null, 15.5);
      ewrap(c[1], 24).slice(0, 2).forEach((ln, li) => T(g, ln, {{ x: 0, y: -56 + li * 30, size: 23, fill: COL.chalk, anchor: 'middle', weight: 800 }}));
      ewrap(c[2], 34).slice(0, 6).forEach((ln, li) => T(g, ln, {{ x: 0, y: 18 + li * 25, size: 17.5, fill: COL.dim, anchor: 'middle', weight: 600 }}));
    }});
  }}],

  ['lab', {js(les['lab']['title'])}, () => {{
    const p = panel(0);
    et(p, {js(les['lab']['title'])}, 800, 78, 0.1, {{ size: 33, fill: EC.main, weight: 800 }});
    et(p, {js(les['lab']['desc'])}, 800, 122, 0.2, {{ size: 20, fill: COL.dim }});
    labState.g = G(p, {{}});
    labState.idx = 0;
    renderLab(labState);
  }}, {{
    ask: BOOK_STUDY.labAsk({{
      title: {js(les['lab']['title'])},
      prompt: {js(les['lab']['desc'])},
      initial: {{ idx: 0 }},
      controls: [
        {{ type: 'pills', key: 'idx', label: 'Clinical Case:', options: LAB_ITEMS.map((it, i) => [i, it.label, EC.main]) }},
      ],
      readout: s => (LAB_ITEMS[s.idx] || LAB_ITEMS[0]).out,
      onChange: s => {{ labState.idx = s.idx; renderLab(s); }},
      onLock: () => {{ labState.g = null; }},
    }}),
  }}],

  ['why_apply', 'Clinical Why & PEBC Traps', (m) => {{
    const p = panel(0);
    et(p, 'PEBC (Pharmacy Examining Board of Canada) Clinical Why', 800, 78, 0.1, {{ size: 31, fill: EC.acc, weight: 800 }});
    const wh = {js(les['why'])};
    wh.forEach((w, i) => {{
      const col = i % 2 === 0 ? 425 : 1175;
      const row = i < 2 ? 268 : 495;
      ebox(p, col, row, 710, 198, 'WHY #' + (i + 1), w[0], w[1], i % 2 === 0 ? EC.sec : EC.acc, m('t' + (i + 1)));
    }});
  }}],

  ['final1', 'PEBC Part I Clinical Cases', () => {{
    const p = panel(0);
    et(p, {js(f"PEBC Part I Cases — Chapter {les['num']}")}, 800, 165, 0.1, {{ size: 38, fill: EC.main, weight: 800 }});
    et(p, '6 Clinical Vignettes · Full Abbreviation Expansions · Distractor Rationales', 800, 230, 0.2, {{ size: 22, fill: COL.dim }});
  }}, {{
    ask: done => quiz(BAND, [
{chr(44).join(chr(10) + x for x in final_items_js)}
    ], done, 'PEBC Part I Cases'),
  }}],

  ['finish', 'Chapter Complete', () => {{ panel(0); }}, {{ ask: finishCard }}],
].map(([id, title, run, extra]) => ({{ id, title, run, ...extra }}));

if (window.VOICE_PICK) window.VOICE_PICK.apply(CHAPTER);
boot();
</script>
</body>
</html>
"""
    (ch_dir / "index.html").write_text(html_text, encoding="utf-8")

    # Build natural spoken dual narration JSONs (identical beat IDs & markers!)
    v_texts = " ".join(f"[[v{i+1}]]{speak_clean(v[0])}. {speak_clean(v[2])}" for i, v in enumerate(les["vocab"]))
    r_texts = " ".join(f"[[r{i+1}]]Rule {i+1}: {speak_clean(lw[0])}. {speak_clean(lw[1])}. {speak_clean(lw[2])}" for i, lw in enumerate(les["laws"]))
    e_texts = " ".join(f"[[e{i+1}]]{speak_clean(e[1])}. {speak_clean(e[2])}" for i, e in enumerate(les["examples"]))
    s_texts = " ".join(f"[[s{i+1}]]{speak_clean(c[1])}. {speak_clean(c[2])}" for i, c in enumerate(les["skill_cards"]))
    t_texts = " ".join(f"[[t{i+1}]]{speak_clean(w[0])} {speak_clean(w[1])}" for i, w in enumerate(les["why"]))

    beats_nar = {
        "intro": f"Unit {les['unit']}, Chapter {les['num']}. {speak_clean(les['title'])}. [[sub]]{speak_clean(les['intro_sub'])}.",
        "hook": f"{speak_clean(les['hook_title'])}. {speak_clean(les['hook_eq'])}. [[hit]]{speak_clean(les['hook_result'])}",
        "vocab": f"Let us review five essential clinical terms and abbreviations with their full meanings. {v_texts}",
        "grammar": f"Now let us review the key doses and pharmacodynamic rules from C-P-S Therapeutic Choices. {r_texts}",
        "examples": f"Here are three high-yield clinical pearls for the P-E-B-C Part One exam. {e_texts}",
        "check1": f"Quick P-E-B-C clinical case! {speak_clean(q_chk['prompt'])}",
        "skills": f"{speak_clean(les['skill_title'])}. {s_texts}",
        "lab": f"Explore the {speak_clean(les['lab']['title'])}. {speak_clean(les['lab']['desc'])}",
        "why_apply": f"Keep these four clinical rationales in mind. {t_texts}",
        "final1": f"Time for six P-E-B-C Part One style multiple-choice patient vignettes on {speak_clean(les['title'])}. Read every abbreviation and option carefully.",
        "finish": f"Excellent work! You completed Chapter {les['num']}: {speak_clean(les['title'])}. [[next]]" + (
            f"Continue to Chapter {les['num']+1}." if les["num"] < 6 else "Congratulations on finishing all six chapters of the C-P-S Antibiotics Summary for P-E-B-C Part One! Remember to try the Mock Exam, Abbreviations Decoder, Mind Maps, and Stickers."
        ),
    }

    (nar_dir / "narration.en.json").write_text(
        json.dumps({"voice": "en-US-JennyNeural", "rate": "-3%", "beats": beats_nar}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    (nar_dir / "narration.en-m.json").write_text(
        json.dumps({"voice": "en-US-GuyNeural", "rate": "-3%", "beats": beats_nar}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

print("GENERATED_6_PEBC_CHAPTERS_AND_12_NARRATION_FILES")
