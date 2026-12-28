"""توليد ملفات السرد الصوتي بصوت الرجل العربي الفصيح (ar-SA-HamedNeural) لجميع الدروس ch01..ch11."""
import json
from pathlib import Path

ROOT = Path(r"e:\antigravity_workspace\papermorph-books\content\science-prep2-t1")

count = 0
for i in range(1, 12):
    ch = f"ch{i:02d}"
    src = ROOT / ch / "narration.ar.json"
    dst = ROOT / ch / "narration.ar-m.json"
    data = json.loads(src.read_text(encoding="utf-8"))
    data["voice"] = "ar-SA-HamedNeural"
    dst.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    count += 1
    print(f"wrote {dst} (voice={data['voice']}, beats={len(data['beats'])})")

print(f"Done: {count} male narration files generated.")
