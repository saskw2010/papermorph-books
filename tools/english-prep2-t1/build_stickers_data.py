"""Extract all 12 chapters' BOOK_STUDY.register({...}) objects into
site/english-prep2-t1/stickers/stickers-data.js + 24 curated English Exam Traps.
"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE_BOOK = ROOT / "site" / "english-prep2-t1"
OUT_FILE = SITE_BOOK / "stickers" / "stickers-data.js"
OUT_FILE.parent.mkdir(parents=True, exist_ok=True)

UNITS = [
    {"unit": 1, "title": "Unit 1: Gen Alpha", "color": "#34d399"},
    {"unit": 2, "title": "Unit 2: My Digital Footprint", "color": "#38bdf8"},
    {"unit": 3, "title": "Unit 3: Facing Challenges", "color": "#fbbf24"},
    {"unit": 4, "title": "Unit 4: Art and Expression", "color": "#f472b6"},
    {"unit": 5, "title": "Unit 5: Around the World", "color": "#a78bfa"},
    {"unit": 6, "title": "Unit 6: Young Innovators", "color": "#fb923c"},
]

CHAPTER_META = [
    (1, 1, "ch01", "Meet Gen Alpha & Present Continuous"),
    (2, 1, "ch02", "The Little Inventor (Ch. 1) & Digital Habits Blog"),
    (3, 2, "ch03", "Digital Footprint & Passive Voice"),
    (4, 2, "ch04", "The Little Inventor (Ch. 2) & Online Safety Tips"),
    (5, 3, "ch05", "Overcoming Obstacles & Past Tenses"),
    (6, 3, "ch06", "The Little Inventor (Ch. 3) & Challenge Paragraph"),
    (7, 4, "ch07", "World of Art & Connectors"),
    (8, 4, "ch08", "The Hidden Island (Ch. 1) & Art Email Writing"),
    (9, 5, "ch09", "World Landmarks & Comparatives/Superlatives"),
    (10, 5, "ch10", "The Hidden Island (Ch. 2) & Travel Post Writing"),
    (11, 6, "ch11", "Young Inventors & If Conditionals (Type 1 & 2)"),
    (12, 6, "ch12", "The Hidden Island (Ch. 3) & Zewail Biography"),
]

EXAM_TRAPS = {
    "ch01": [
        ("Stative verbs don't take -ing!", "Never write 'I am liking' or 'She is knowing'. Use Present Simple for feelings & mental states."),
        ("Present Continuous ≠ only 'right now'!", "It also expresses confirmed future arrangements: 'I am traveling to Luxor tomorrow at 9 p.m.'"),
    ],
    "ch02": [
        ("Fixed collocation: ask FOR permission!", "Never write 'ask permission on/in/at'. Always pair 'ask for permission' before downloading."),
        ("Identity vs. Empathy!", "'Identity' = who you are (Ch. 1). 'Empathy' = understanding others' feelings (Ch. 2)."),
    ],
    "ch03": [
        ("Never skip 'be' in Modal Passive!", "'Passwords should changed' is WRONG. Write: 'Passwords should BE changed' (modal + be + P.P.)."),
        ("Watch the prefix for 'comfortable'!", "The opposite is 'uncomfortable' (NOT imcomfortable / discomfortable)."),
    ],
    "ch04": [
        ("Strong passwords ≠ birthdays or names!", "Personal clues are guessed fast. Mix uppercase, lowercase, numbers & symbols like a secret code."),
        ("Unsafe content: Tell, don't ignore!", "Always report uncomfortable messages to a trusted adult — never stay silent."),
    ],
    "ch05": [
        ("While + Past Continuous | When + Past Simple!", "Remember: 'While I was walking, it began to rain' vs 'I was walking when it began to rain'."),
        ("Past Simple negative uses base verb!", "Write 'didn't fall' — NEVER 'didn't fell' or 'didn't went'!"),
    ],
    "ch06": [
        ("True pride vs. only winning!", "Amal was proud of her honest self-expression and empathy — not just winning a prize."),
        ("Listening trap: Catch the tone!", "Emotion and voice tone show how a speaker feels even more than literal words."),
    ],
    "ch07": [
        ("Never write 'Although ... but' together!", "Use ONE contrast connector only: 'Although he was tired, he worked' OR 'He was tired, but he worked'."),
        ("Cause vs. Result swap trap!", "'because' introduces the CAUSE (reason); 'so' introduces the RESULT (effect)."),
    ],
    "ch08": [
        ("Friendly email tone ≠ Formal report!", "Start with 'Hi [Name],' and end with 'Yours, [Name]' — NOT 'To Whom It May Concern'."),
        ("Know the 4 friends' roles!", "Hany (bravest), Faris (nature respect), Malik (artist/sketching), Sami (shy yet valued)."),
    ],
    "ch09": [
        ("Never double-compare ('more bigger')!", "Short adjectives use -er/-est; long adjectives use more/most — never combine both!"),
        ("Superlative needs 'the'!", "Compare 3+ items with 'the hottest' or 'the most intelligent' — NOT 'more intelligent girl in class'."),
    ],
    "ch10": [
        ("Fact vs. Opinion clue words!", "Locations and numbers = FACT (GEM near Giza Pyramids). 'Awesome / coolest / I think' = OPINION."),
        ("Freedom ≠ breaking rules!", "In Chapter 2, true freedom means respecting others, listening, and exploring safely in pairs."),
    ],
    "ch11": [
        ("NEVER put 'will' or 'would' after 'If'!", "Write 'If it rains, we will stay' (NOT 'If it will rain...'). Keep Type 1 & Type 2 pure!"),
        ("Type 2 imaginary wish: 'If I were'!", "Use 'were' with I/he/she in unreal wishes: 'If I were a bird, I would fly to school'."),
    ],
    "ch12": [
        ("Ahmed Zewail Nobel Prize field!", "He won the 1999 Nobel Prize in CHEMISTRY (NOT Physics or Medicine) and taught at Caltech."),
        ("Island Explorers nickname!", "The four friends became known as 'The Island Explorers' under the pink sunset sky."),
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
        stickers.append({"id": f"{ch_id}-trap-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "trap", "badge": "⚠️ Exam Trap", "front": front, "back": back})
        counts["trap"] += 1
    for i, lw in enumerate(reg.get("laws") or [], start=1):
        stickers.append({"id": f"{ch_id}-law-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "law", "badge": "📐 Grammar Rule", "front": f"{lw[0]}: {lw[1]}", "back": lw[2]})
        counts["law"] += 1
    for i, wh in enumerate(reg.get("whyList") or [], start=1):
        stickers.append({"id": f"{ch_id}-why-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "why", "badge": "💡 Exam Tip", "front": wh[0], "back": wh[1]})
        counts["why"] += 1
    for i, tm in enumerate(reg.get("terms") or [], start=1):
        stickers.append({"id": f"{ch_id}-term-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "term", "badge": "📖 Vocab (EN/AR)", "front": f"{tm[0]} — {tm[1]}", "back": tm[2]})
        counts["term"] += 1
    for i, cp in enumerate(reg.get("comparisons") or [], start=1):
        rows_txt = " | ".join(" / ".join(str(v) for v in r) for r in (cp.get("rows") or []))
        stickers.append({"id": f"{ch_id}-cmp-{i}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "compare", "badge": "⚖️ Compare", "front": cp.get("title", "Comparison"), "back": rows_txt})
        counts["compare"] += 1

payload = {
    "bookSlug": "english-prep2-t1",
    "bookTitle": "English — Grade 8 (Term 1)",
    "liveUrl": "https://saskw2010.github.io/papermorph-books/english-prep2-t1/",
    "units": UNITS,
    "chapters": chapters,
    "counts": counts,
    "stickers": stickers,
}
OUT_FILE.write_text("// Auto-generated English Exam-Night Stickers.\nwindow.STICKERS_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(f"STICKERS_BUILT: {len(stickers)} stickers | {counts}")
