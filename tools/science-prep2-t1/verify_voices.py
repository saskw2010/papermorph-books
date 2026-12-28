"""التحقق من عمل الصوتين (سلمى 👩 / حامد 👨) على كل من HTTP و file:// وحفظ التفضيل."""
import asyncio
import os
from playwright.async_api import async_playwright

CHROME = os.environ.get("CHROME")
COVER_SHOT = r"e:\antigravity_workspace\papermorph-books\books\science-prep2-t1\review\voice_cover.png"
BAR_SHOT = r"e:\antigravity_workspace\papermorph-books\books\science-prep2-t1\review\voice_bar.png"


async def audio_state(pg):
    return await pg.evaluate(
        """() => ({
            started: P.started,
            playing: P.playing,
            lang: CHAPTER.language,
            src: P.audio?.src || '',
            paused: P.audio?.paused,
            muted: P.audio?.muted,
            vol: P.audio?.volume,
            ct: P.audio?.currentTime || 0,
            ready: P.audio?.readyState || 0,
            afail: P.afail,
            vctx: SND.vctx?.state || null,
            btn: document.querySelector('.voice-btn')?.textContent || '',
        })"""
    )


async def main():
    async with async_playwright() as p:
        kw = {"args": ["--autoplay-policy=no-user-gesture-required"]}
        if CHROME:
            kw["executable_path"] = CHROME
        b = await p.chromium.launch(**kw)

        # 1) فحص الغلاف والفهرس على HTTP
        pg = await b.new_page(viewport={"width": 1440, "height": 900})
        errs = []
        pg.on("pageerror", lambda e: errs.append(f"PAGEERROR: {e}"))
        pg.on("console", lambda m: ("outputs zeroes" in m.text or m.type == "error") and errs.append(f"{m.type}: {m.text}"))

        await pg.goto("http://127.0.0.1:8765/science-prep2-t1/")
        await pg.wait_for_timeout(2000)
        cover_btn = await pg.inner_text("#cover .voice-btn")
        assert "سلمى" in cover_btn, f"Expected Salma on cover, got: {cover_btn}"
        await pg.screenshot(path=COVER_SHOT)
        print("HTTP cover voice btn:", cover_btn)

        # 2) فحص التشغيل والتبديل المباشر داخل ch01 على HTTP
        await pg.goto("http://127.0.0.1:8765/science-prep2-t1/ch01/")
        await pg.wait_for_timeout(700)
        await pg.click(".cover")
        await pg.wait_for_timeout(1800)
        s1 = await audio_state(pg)
        print("HTTP Salma:", s1)
        assert s1["lang"] == "ar" and "/audio/ar/" in s1["src"], s1
        assert s1["paused"] is False and s1["ct"] > 0.3 and s1["ready"] >= 3, s1

        # تبديل مباشر إلى حامد
        await pg.click("#bar .voice-btn")
        await pg.wait_for_timeout(1800)
        s2 = await audio_state(pg)
        print("HTTP Hamed:", s2)
        assert s2["lang"] == "ar-m" and "/audio/ar-m/" in s2["src"], s2
        assert s2["paused"] is False and s2["ct"] > 0.3 and s2["ready"] >= 3, s2
        await pg.screenshot(path=BAR_SHOT)

        # 3) التأكد من حفظ الاختيار عند الانتقال إلى ch02
        await pg.goto("http://127.0.0.1:8765/science-prep2-t1/ch02/")
        await pg.wait_for_timeout(700)
        s3_lang = await pg.evaluate("CHAPTER.language")
        assert s3_lang == "ar-m", f"Expected persisted ar-m in ch02, got {s3_lang}"
        print("HTTP ch02 persisted lang:", s3_lang)

        # 4) فحص التشغيل المباشر على file:// (بدون حظر CORS!)
        pg2 = await b.new_page(viewport={"width": 1440, "height": 900})
        file_errs = []
        pg2.on("pageerror", lambda e: file_errs.append(f"PAGEERROR: {e}"))
        pg2.on("console", lambda m: ("outputs zeroes" in m.text or m.type == "error") and file_errs.append(f"{m.type}: {m.text}"))

        await pg2.goto("file:///e:/antigravity_workspace/papermorph-books/site/science-prep2-t1/ch01/index.html?voice=ar")
        await pg2.wait_for_timeout(700)
        await pg2.click(".cover")
        await pg2.wait_for_timeout(1800)
        f1 = await audio_state(pg2)
        print("FILE Salma:", f1)
        assert f1["vctx"] is None, f"AudioContext should be disabled on file://, got {f1['vctx']}"
        assert f1["paused"] is False and f1["ct"] > 0.3 and f1["vol"] == 1 and not f1["muted"], f1

        await pg2.click("#bar .voice-btn")
        await pg2.wait_for_timeout(1800)
        f2 = await audio_state(pg2)
        print("FILE Hamed:", f2)
        assert f2["lang"] == "ar-m" and "/audio/ar-m/" in f2["src"], f2
        assert f2["paused"] is False and f2["ct"] > 0.3 and f2["vol"] == 1 and not f2["muted"], f2

        assert not errs, f"HTTP errors: {errs}"
        assert not file_errs, f"FILE errors: {file_errs}"
        print("ALL VOICE CHECKS PASSED (HTTP + FILE + SWITCH + PERSIST)!")
        await b.close()


asyncio.run(main())
