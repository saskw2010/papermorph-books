"""تحديث صفحات الدروس ch01..ch11 لتحميل voice-picker.js قبل engine.js ودعم توقيتات الصوتين (سلمى/شاكر)."""
from pathlib import Path

ROOT = Path(r"e:\antigravity_workspace\papermorph-books\site\science-prep2-t1")

ENGINE_OLD = '<script src="../lib/engine.js"></script>'
ENGINE_NEW = '<script src="../lib/voice-picker.js"></script>\n<script src="../lib/engine.js"></script>'

TIMINGS_OLD = '<script src="audio/ar/timings.js"></script>'
TIMINGS_NEW = (
    '<script src="audio/ar/timings.js"></script>\n'
    '<script>window.TIMINGS_AR = window.TIMINGS;</script>\n'
    '<script src="audio/ar-m/timings.js"></script>\n'
    '<script>window.TIMINGS_ARM = window.TIMINGS; '
    'window.TIMINGS = (window.VOICE_PICK && window.VOICE_PICK.lang === \'ar-m\') ? window.TIMINGS_ARM : window.TIMINGS_AR;</script>'
)

BOOT_OLD = 'boot();'
BOOT_NEW = 'if (window.VOICE_PICK) window.VOICE_PICK.apply(CHAPTER);\nboot();'

for i in range(1, 12):
    ch = f"ch{i:02d}"
    p = ROOT / ch / "index.html"
    txt = p.read_text(encoding="utf-8")
    changed = False
    if 'lib/voice-picker.js' not in txt:
        assert ENGINE_OLD in txt, f"{ch}: missing engine.js tag"
        txt = txt.replace(ENGINE_OLD, ENGINE_NEW, 1)
        changed = True
    if 'window.TIMINGS_AR =' not in txt:
        assert TIMINGS_OLD in txt, f"{ch}: missing audio/ar/timings.js tag"
        txt = txt.replace(TIMINGS_OLD, TIMINGS_NEW, 1)
        changed = True
    if 'VOICE_PICK.apply(CHAPTER)' not in txt:
        assert BOOT_OLD in txt, f"{ch}: missing boot()"
        txt = txt.replace(BOOT_OLD, BOOT_NEW, 1)
        changed = True
    if changed:
        p.write_text(txt, encoding="utf-8")
        print(f"updated {ch}/index.html")
    else:
        print(f"already wired {ch}/index.html")
