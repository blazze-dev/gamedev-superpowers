"""The tests of this repository. Each checks something a visitor or an agent would notice.

Usage:
  python tools/test.py           All of them, under a minute
  python tools/test.py plugin    The lesson search finds the right lesson, and the session hook stays quiet outside games
  python tools/test.py site      The search in the header finds the right page. Build web/ first
  python tools/test.py demos     Every demo runs, with and without its art loaded, at every setting

"site" and "demos" need Playwright, and Edge on Windows or Playwright's Chromium elsewhere.
"""
import asyncio
import json
import os
import subprocess
import sys
import tempfile
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TABS = 5

# What people type, and the lessons that would help them. One of these has to be among the first three answers.
QUESTIONS = {
    "the jump feels unfair at platform edges": {"coyote-time", "input-buffering"},
    "hits have no weight": {"hit-stop", "juice-and-feedback-layers", "physical-hit-reactions", "attack-phases-and-cancel-windows"},
    "bullets go through thin walls": {"tunneling"},
    "one touch drains all my health instantly": {"invincibility-frames"},
    "enemies hit players before they can react": {"telegraphing"},
    "the game feels different on my friend's 144Hz laptop": {"fixed-timestep", "delta-time"},
    "short freezes every few seconds while fighting": {"garbage-collection-hitches", "object-pooling"},
    "white road lines flicker far away": {"z-fighting"},
    "pixel art looks blurry when the camera moves": {"pixel-scaling", "subpixel-animation"},
    "other players teleport and stutter": {"network-interpolation", "client-prediction"},
    "my character's feet slide when it walks": {"root-motion", "animation-blending-ik", "chain-ik", "procedural-animation"},
    "the ragdoll drops straight down when the enemy dies": {"ragdolls"},
    "add water to the lake": {"water-shading", "ocean-waves"},
    "o pulo ta ruim na borda da plataforma": {"coyote-time", "jump-arcs-from-height-and-time"},
}

# What people type in the header of the site, and the group and result that have to come first.
# A result starts with the text here. None is any result.
SITE_SEARCHES = {
    "water": ("Lessons", "Water shading"),
    "how to add water": ("Lessons", "Water shading"),
    "ray tracing in one weekend": ("Books and sources", "Ray Tracing in One Weekend"),
    "robert nystrom": ("People", "Robert Nystrom"),
    "gdc": ("Books and sources", None),
    "latency": ("Lessons", None),
    "how": ("Go to", "How games found players"),
}
# A search, and a lesson that has to be among the results without being the first.
SITE_LESSONS = {"floaty jump": "Jump arcs from height and time", "ray tracing in one weekend": "Real-time ray tracing"}


def plugin():
    failures = []
    for question, right in QUESTIONS.items():
        done = subprocess.run([sys.executable, "-X", "utf8", str(ROOT / "skills/gamedev/scripts/find.py"), "--json", question],
                              capture_output=True, text=True, encoding="utf-8")
        found = [hit["slug"] for hit in json.loads(done.stdout)][:3] if done.returncode == 0 else done.stderr.strip().splitlines()[-1:]
        if not right & set(found):
            failures.append(f"search: “{question}” gives {', '.join(found)}")
    git = Path(subprocess.run(["git", "--exec-path"], capture_output=True, text=True).stdout.strip())
    shell = next((str(folder / "bin/sh.exe") for folder in git.parents if (folder / "bin/sh.exe").exists()), "sh")
    for name, talks in (("project.godot", True), ("notes.txt", False)):
        with tempfile.TemporaryDirectory() as folder:
            (Path(folder) / name).touch()
            said = subprocess.run([shell, (ROOT / "hooks/game-project.sh").as_posix()], capture_output=True, text=True,
                                  env={**os.environ, "CLAUDE_PROJECT_DIR": folder}).stdout
        if bool(said.strip()) != talks:
            failures.append(f"hook: {'says nothing' if talks else 'speaks'} in a folder with {name}")
    return failures, f"{len(QUESTIONS)} questions and the hook"


async def browser(playwright):
    return await playwright.chromium.launch(channel="msedge" if sys.platform == "win32" else None,
                                            args=["--allow-file-access-from-files", "--enable-gpu", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])


async def side_by_side(items, work):
    """work(item) for every item, a few at a time. Returns the failures."""
    waiting, failures = list(items), []

    async def lane():
        while waiting:
            item = waiting.pop(0)
            try:
                failures.extend(await work(item) or [])
            except Exception as error:
                failures.append(f"{item}: {str(error).splitlines()[0]}")
    await asyncio.gather(*(lane() for _ in range(TABS)))
    return failures


async def demos(chrome):
    address = (ROOT / "tools/demo-test.html").as_uri()
    page = await chrome.new_page()
    await page.goto(f"{address}#none")
    slugs = await page.evaluate("Object.keys(Demo.defs)")
    await page.close()

    async def work(part):
        tab = await chrome.new_page()
        # The page runs its demos while it loads, so only the wait for DONE gets to time out.
        await tab.goto(f"{address}#{','.join(slugs[part::TABS])}", wait_until="commit")
        await tab.wait_for_function("window.DONE", timeout=240000)
        log = await tab.inner_text("#log")
        await tab.close()
        return [line for line in log.splitlines() if "FAIL" in line]
    return await side_by_side(range(TABS), work), f"{len(slugs)} demos"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


async def site(chrome):
    dist = ROOT / "web/dist"
    if not (dist / "search.json").exists():
        return ["web/dist is missing: run npm run build in web/ first"], "the search in the header"
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(dist)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    page = await chrome.new_page()
    await page.goto(f"http://127.0.0.1:{server.server_port}/library/")
    await page.keyboard.press("Control+k")
    await page.wait_for_selector("#search-results a")

    async def search(text):
        """The results of a search, as [group, name] pairs from the top."""
        await page.evaluate("document.querySelector('#search-results').replaceChildren()")
        await page.fill(".site-search input", text)
        await page.wait_for_function("document.querySelector('#search-results a') || !document.querySelector('[data-none]').hidden", timeout=10000)
        return await page.evaluate("[...document.querySelectorAll('#search-results a')].map((a) => [a.parentElement.ariaLabel, a.firstChild.textContent])")

    failures = []
    for text, (group, name) in SITE_SEARCHES.items():
        first = (await search(text) or [["nothing", ""]])[0]
        if first[0] != group or not first[1].startswith(name or ""):
            failures.append(f"site search: “{text}” starts with {first[0]}: {first[1]}")
    for text, lesson in SITE_LESSONS.items():
        if ["Lessons", lesson] not in await search(text):
            failures.append(f"site search: “{text}” does not show the lesson “{lesson}”")
    await page.close()
    server.shutdown()
    return failures, f"{len(SITE_SEARCHES) + len(SITE_LESSONS)} searches in the header"


async def in_browser(wanted):
    from playwright.async_api import async_playwright
    async with async_playwright() as playwright:
        chrome = await browser(playwright)
        results = [(name, await run(chrome)) for name, run in (("site", site), ("demos", demos)) if name in wanted]
        await chrome.close()
    return results


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    wanted = sys.argv[1:] or ["plugin", "site", "demos"]
    if set(wanted) - {"plugin", "site", "demos"}:
        sys.exit(__doc__)
    results = [("plugin", plugin())] if "plugin" in wanted else []
    if {"site", "demos"} & set(wanted):
        results.extend(asyncio.run(in_browser(wanted)))
    for name, (failures, what) in results:
        print(f"{'FAIL' if failures else 'ok  '} {name}: {what}")
        for failure in failures:
            print(f"     {failure}")
    sys.exit(any(failures for _, (failures, _) in results))


if __name__ == "__main__":
    main()
