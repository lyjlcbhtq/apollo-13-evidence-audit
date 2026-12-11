"""Compare two recorded versions in anonymous local or published browser sessions."""
import argparse
import contextlib
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


@contextlib.contextmanager
def local_audit():
    class Handler(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    root = Path(__file__).resolve().parent
    factory = functools.partial(Handler, directory=root)
    with ThreadingHTTPServer(("127.0.0.1", 0), factory) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/site/"
        finally:
            server.shutdown()
            thread.join()


def check(browser, url, width):
    with browser.new_context(viewport={"width": width, "height": 900}) as context:
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.on("response", lambda response: errors.append(str(response.status)) if response.status >= 400 else None)
        page.goto(url)
        total, answer = page.locator("#overall"), page.locator("#answer")
        expect(total).to_have_text("6 / 6")
        expect(answer).to_contain_text("Fra Mauro")
        expect(page.locator("#citations a")).to_have_attribute("href", "https://www.nasa.gov/mission/apollo-13/")
        page.get_by_role("button", name="Answers the question").click()
        expect(page.locator("#verdict-result")).to_have_text("Retriever passed")
        page.locator("#audit-run").select_option("first")
        expect(total).to_have_text("1 / 6")
        expect(answer).to_contain_text("outbound correction")
        expect(page.locator("#reference")).to_be_hidden()
        page.locator("#insufficient").click()
        expect(page.locator("#verdict-result")).to_have_text("Retriever failed")
        page.locator("#audit-run").select_option("revised")
        expect(total).to_have_text("6 / 6")
        expect(page.locator("#answers")).to_have_attribute("aria-pressed", "true")
        if width < 740:
            page.locator("#case-index summary").click()
        page.get_by_role("button", name="Case 4, The photographer").click()
        expect(page.locator("#engine-status")).to_have_text("no_evidence")
        expect(page.locator("#citations a")).to_have_count(0)
        expect(page.locator("#raw-receipts")).to_have_attribute("href", "./revised-receipts.json")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", help="Override the local site with the published audit URL")
    args = parser.parse_args()
    with local_audit() as local, sync_playwright() as driver:
        with driver.chromium.launch(channel="chrome") as browser:
            for width in (390, 1440):
                check(browser, args.url or local, width)
    print("Two versions, both evidence verdicts, independent review choices and mobile layout passed.")
