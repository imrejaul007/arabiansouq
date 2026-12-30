"""Run with Python and Playwright Chromium. Inspect public links without sending orders."""
import csv
import json
import os
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
SITE = "https://arabiansouq-sourcing.work848984.chatgpt.site/"
stones = json.loads((ROOT / "tenstone/products.json").read_text())
with (ROOT / "price-sources.csv").open() as stream:
    prices = {r["Product"]: r["AED reference on 2026-12-30"] for r in csv.DictReader(stream)}
assert len(prices) == 22 and len({s["id"] for s in stones}) == len(stones) == 37


def check(page, arabic):
    path = "jewellery-ar" if arabic else "jewellery"
    response = page.goto(SITE + path, wait_until="domcontentloaded")
    assert response.status == 200 and page.url == SITE + path
    assert page.locator("html").get_attribute("lang") == ("ar" if arabic else "en")
    cards = page.locator("#tenstone article")
    assert cards.count() == len(stones)
    for kind in ("Pendant", "Bracelet", ""):
        page.select_option("#ts-kind", kind)
        visible = page.locator("#tenstone article:visible").evaluate_all("els => els.map(e => e.id)")
        assert set(visible) == {"stone-" + str(s["id"]) for s in stones if not kind or kind == s["type"]}
    options = page.locator("#ts-scent option").evaluate_all("els => els.map(e => e.value)")
    assert len(options) == 23 and options[0] == ""
    assert {v.split(" · ")[-1] for v in options[1:]} == set(prices)
    for value in options[1:] + [""]:
        if value:
            sku = value.split(" · ")[-1]
            assert value.endswith(" · AED " + prices[sku] + " · " + sku), value
        page.select_option("#ts-scent", value)
        rows = cards.evaluate_all("""els => Object.fromEntries(els.map(e => [
            e.id, [e.querySelector('.ts-order').href, e.querySelector('.ts-source').textContent,
                   e.querySelector('.ts-order').textContent, e.querySelector('img').getAttribute('src')]
        ]))""")
        for s in stones:
            href, price, action, photo = rows["stone-" + str(s["id"])]
            assert photo == s["file"] and price == "10STONE · INR " + s["price"]
            if arabic:
                expected = "اطلب عبر واتساب" if s["available"] else "استفسر عن التوفر"
            else:
                expected = "Order via WhatsApp" if s["available"] else "Ask about restocking"
            assert action == expected
            url = urlsplit(href)
            assert (url.scheme, url.netloc, url.path) == ("https", "wa.me", "/971503764345")
            message, = parse_qs(url.query)["text"]
            lines = message.splitlines()
            assert lines[0].endswith(s["title"] + " · 10STONE " + s["sku"] + " · " + s["source"])
            assert lines[1:] == (["+ " + value] if value else [])
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    print(path, page.viewport_size["width"], len(stones) * len(options), "links passed")


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("CHROMIUM"),
            proxy={"server": os.environ["HTTPS_PROXY"]} if os.getenv("HTTPS_PROXY") else None,
            args=["--disable-gpu", "--no-zygote"],
        )
        for width, height in [(390, 844), (1440, 900)]:
            page = browser.new_page(ignore_https_errors=os.getenv("TEST_PROXY_CERT") == "1", viewport={"width": width, "height": height})
            errors = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            for arabic in (False, True):
                check(page, arabic)
                assert not errors, errors
            page.close()
        browser.close()
