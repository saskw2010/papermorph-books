"""Extract all 8 ICT chapters' BOOK_STUDY.register({...}) objects into stickers/stickers-data.js
and append 16 curated Exam Traps (2 per lesson) including official MOE Week 14 & 15 traps.
"""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(r"e:\antigravity_workspace\papermorph-books")
SITE_BOOK = ROOT / "site" / "ict-prep2-t1"
OUT_FILE = SITE_BOOK / "stickers" / "stickers-data.js"
OUT_FILE.parent.mkdir(parents=True, exist_ok=True)

UNITS = [
    {"unit": 1, "title": "Unit 1: AI & Protecting Our Digital Data", "color": "#22d3ee"},
    {"unit": 2, "title": "Unit 2: Website Design and Creation", "color": "#fbbf24"},
]

CHAPTER_META = [
    (1, 1, "ch01", "Intelligent Systems & Climate Change"),
    (2, 1, "ch02", "Advanced Cyber Threats"),
    (3, 1, "ch03", "Big Data"),
    (4, 1, "ch04", "Big Data & Artificial Intelligence"),
    (5, 2, "ch05", "Website Interface Design Principles"),
    (6, 2, "ch06", "Web Page Format (CSS)"),
    (7, 2, "ch07", "My Digital Project for My School"),
    (8, 2, "ch08", "Creating Your Website with AI"),
]

EXAM_TRAPS = {
    "ch01": [
        ("IoT ≠ AI — Do not confuse them!", "IoT connects devices and gathers live sensor data; AI analyzes that data and makes decisions."),
        ("Smart Irrigation uses sensors, NOT fixed timers!", "Soil moisture sensors water crops only when dry, cutting drought waste."),
    ],
    "ch02": [
        ("Social Engineering hacks MINDS, not hardware!", "Phishing, pretexting, and baiting trick human trust into revealing secrets."),
        ("DoS vs DDoS — spot the Botnet!", "A DDoS attack floods a server from thousands of infected devices (botnet) at once."),
    ],
    "ch03": [
        ("Social media data is NOT always reliable!", "Always check Veracity (trustworthiness) before making decisions from posts or comments."),
        ("Email & JSON are Semi-Structured!", "Headers/tags are structured while message text is flexible — not purely unstructured."),
    ],
    "ch04": [
        ("Cleaning comes BEFORE Analysis!", "Never feed duplicates or errors into AI models. Order: Collect → Store → Clean → Analyze → Extract."),
        ("Final stage = Information Extraction!", "Collection is first; Information Extraction delivers strategic decisions at the end."),
    ],
    "ch05": [
        ("UX ≠ UI — know the difference!", "UX is how easy & enjoyable a site feels to use; UI is colors, fonts, buttons & visual layout."),
        ("Avoid low contrast!", "Readable websites keep strong contrast between text color and background color."),
    ],
    "ch06": [
        ("CSS punctuation trap: colon vs semicolon!", "Syntax is `selector { property: value; }` — colon inside pair, semicolon at the end."),
        ("External CSS is best for multi-page sites!", "One cached `style.css` file linked in `<head>` formats all pages faster and consistently."),
    ],
    "ch07": [
        ("Put `<link rel=\"stylesheet\">` inside `<head>`!", "Never put stylesheet links inside `<footer>` — `<head>` loads styles before `<body>` renders."),
        ("Root tag `<html>` vs `<title>`!", "`<html>` wraps the whole document; `<title>` sets only the browser tab bar text."),
    ],
    "ch08": [
        ("[Week 15 Trap] Designer's name ≠ Contact info!", "Website contact info includes Email, Phone number, and Social media link — NOT the designer's name."),
        ("[Week 14/15] AI sites CAN be edited after creation!", "No expert coding needed: use clear Prompts in Wegic.ai or Jimdo Dolphin (mobile-friendly)."),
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
    js_obj = html_text[start:end]
    node_script = "const vm = require('vm'); console.log(JSON.stringify(vm.runInNewContext('(' + process.argv[1] + ')')));"
    res = subprocess.run(["node", "-e", node_script, js_obj], capture_output=True, text=True, encoding="utf-8", check=True)
    return json.loads(res.stdout)


def main():
    stickers = []
    chapters_out = []
    counts = {"trap": 0, "law": 0, "why": 0, "term": 0, "compare": 0}

    for ch_num, unit_num, ch_id, ch_title in CHAPTER_META:
        html_text = (SITE_BOOK / ch_id / "index.html").read_text(encoding="utf-8")
        data = extract_register_obj(html_text, ch_id)
        chapters_out.append({"chapter": ch_num, "unit": unit_num, "chapterId": ch_id, "title": ch_title})

        for ti, (front, back) in enumerate(EXAM_TRAPS.get(ch_id, []), 1):
            stickers.append({"id": f"{ch_id}-trap-{ti}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "trap", "badge": "⚠️ Exam Trap", "front": front, "back": back})
            counts["trap"] += 1

        for li, item in enumerate(data.get("laws", []), 1):
            stickers.append({"id": f"{ch_id}-law-{li}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "law", "badge": "📐 Core Rule", "front": item[0], "formula": item[1], "back": item[2]})
            counts["law"] += 1

        for wi, item in enumerate(data.get("whyList", []), 1):
            stickers.append({"id": f"{ch_id}-why-{wi}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "why", "badge": "💡 Exam Tip", "front": item[0], "back": item[1]})
            counts["why"] += 1

        for ki, item in enumerate(data.get("terms", []), 1):
            stickers.append({"id": f"{ch_id}-term-{ki}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "term", "badge": "📖 Bilingual Term", "front": item[0], "sub": item[1], "back": item[2]})
            counts["term"] += 1

        for ci, tb in enumerate(data.get("comparisons", []), 1):
            rows = tb.get("rows", [])
            stickers.append({"id": f"{ch_id}-cmp-{ci}", "unit": unit_num, "chapter": ch_num, "chapterId": ch_id, "chapterTitle": ch_title, "type": "compare", "badge": "⚖️ Quick Comparison", "front": tb.get("title", "Comparison"), "table": {"headers": tb.get("headers", []), "rows": rows}, "back": " · ".join(f"{r[0]}: {r[1]}" for r in rows[:2] if len(r) >= 2)})
            counts["compare"] += 1

    payload = {
        "bookSlug": "ict-prep2-t1",
        "bookTitle": "Computer & ICT — Grade 8 (Term 1)",
        "liveUrl": "https://saskw2010.github.io/papermorph-books/ict-prep2-t1/",
        "units": UNITS,
        "chapters": chapters_out,
        "counts": counts,
        "stickers": stickers,
    }
    js = "// Auto-generated ICT Exam-Night Stickers.\nwindow.STICKERS_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"
    OUT_FILE.write_text(js, encoding="utf-8")
    print(f"BUILT {OUT_FILE}: {len(stickers)} stickers | breakdown={counts}")


if __name__ == "__main__":
    main()
