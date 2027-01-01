#!/usr/bin/env python3
"""Turns the live blog's articles into motion-v1/public/articles/<slug>.json for the article page.

Usage: import-blog-articles.py [folder with already downloaded <slug>.html files]
The slugs come from motion-v1/src/blog-posts.json. Text is copied as it is; pictures are left out,
because the live blog's pictures are not in the new design's style.
"""
import html, json, re, sys, urllib.request
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / "motion-v1"
OUT = ROOT / "public" / "articles"
POSTS = json.loads((ROOT / "src" / "blog-posts.json").read_text())
SLUGS = {p[2] for p in POSTS}
BASE = "/v1/"
SITE = re.compile(r"^(?:https?:)?//(?:www\.)?925studios\.co")
PAGES = {
    "/contact": "#Let's Talk", "/about": BASE + "about/", "/blog": BASE + "blog/", "/projects": BASE + "#Case study",
    "/projects/offa": BASE + "case-studies/offa/", "/industries/web3": BASE + "industries/web3/", "": BASE,
}
INLINE = {"strong": "b", "b": "b", "em": "i", "i": "i", "code": "code"}


def link(href, own):
    if href.startswith("#"):
        return "#to:" + href[1:]
    if not SITE.match(href) and not href.startswith("/"):
        return href
    path = SITE.sub("", href).split("?")[0].split("#")[0].rstrip("/")
    if path.startswith("/blog/"):
        slug = path[6:]
        if slug == own and "#" in href:
            return "#to:" + href.split("#")[1]
        return f"{BASE}blog/{slug}/" if slug in SLUGS else "https://www.925studios.co" + path
    return PAGES.get(path, "https://www.925studios.co" + path)


class Body(HTMLParser):
    """Collects the rich text as blocks: p, h2-h4, ul, ol, quote, table and pre."""

    def __init__(self, slug):
        super().__init__()
        self.slug = slug
        self.blocks, self.buf, self.open = [], None, []
        self.lists, self.table, self.quote = [], None, None

    def flush(self, keep_space=False):
        text = "".join(self.buf or [])
        self.buf = None
        if keep_space:
            return re.sub(r"</?(?:b|i|code)>", "", text.replace("<br>", "\n")).strip()
        return re.sub(r"(?:<br>\s*)+$", "", re.sub(r"[ \t\r\n]+", " ", text)).strip()

    def put(self, kind, value):
        if value:
            self.blocks.append([kind, value])

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("p", "h2", "h3", "h4", "pre"):
            if self.buf is None:
                self.buf = []
            elif self.buf and tag == "p":
                self.buf.append("<br>")
        elif tag in ("ul", "ol"):
            if self.lists:  # a list inside a list item: keep the item so far, then carry on in the same list
                self.item()
            self.lists.append([tag, []])
        elif tag == "li":
            self.buf = []
        elif tag == "blockquote":
            self.quote, self.buf = True, []
        elif tag == "table":
            self.table = []
        elif tag == "tr" and self.table is not None:
            self.table.append([])
        elif tag in ("td", "th"):
            self.buf = []
        elif self.buf is not None:
            if tag == "br":
                self.buf.append("<br>")
            elif tag in INLINE:
                self.buf.append(f"<{INLINE[tag]}>")
            elif tag == "a" and a.get("href"):
                self.buf.append(f'<a href="{html.escape(link(a["href"], self.slug))}">')
                self.open.append(True)
            elif tag == "a":
                self.open.append(False)

    def item(self):
        text = self.flush() if self.buf is not None else ""
        if text:
            self.lists[-1][1].append(text)

    def handle_endtag(self, tag):
        nested = self.lists or self.quote or self.table is not None
        if tag in ("h2", "h3", "h4") or (tag in ("p", "pre") and not nested):
            if self.buf is not None:
                self.put(tag, self.flush(tag == "pre"))
        elif tag == "li" and self.lists:
            self.item()
        elif tag in ("ul", "ol") and self.lists:
            kind, items = self.lists.pop()
            if self.lists:
                self.lists[-1][1].extend(items)
            else:
                self.put(kind, items)
        elif tag == "blockquote":
            self.put("quote", self.flush())
            self.quote = None
        elif tag in ("td", "th") and self.table:
            self.table[-1].append(self.flush())
        elif tag == "table":
            self.put("table", [r for r in self.table if any(r)])
            self.table = None
        elif self.buf is not None and tag in INLINE:
            self.buf.append(f"</{INLINE[tag]}>")
        elif tag == "a" and self.open and self.open.pop() and self.buf is not None:
            self.buf.append("</a>")

    def handle_data(self, data):
        if self.buf is not None:
            self.buf.append(html.escape(data, quote=False))


def rich_text(page):
    page = re.sub(r"<(script|style|svg)\b[\s\S]*?</\1>", "", page)
    top = page.index("<h1")
    first = re.search(r'<p[^>]*dir="auto"', page[top:])
    start = page.rfind("<div", 0, top + first.start())
    depth = 0
    for t in re.finditer(r"<(/?)div\b[^>]*>", page[start:]):
        depth += -1 if t[1] else 1
        if not depth:
            return page[start:start + t.end()]
    raise ValueError("article text has no end")


plain = lambda s: html.unescape(re.sub(r"<[^>]+>", " ", s))
short = lambda d, m: f"{int(d)} {m[:3]} 2026"


def convert(slug, page):
    body = Body(slug)
    body.feed(rich_text(page))
    blocks, meta = [], {}
    for kind, value in body.blocks:
        text = re.sub(r"\s+", " ", plain(value)).strip() if isinstance(value, str) else ""
        if kind == "p" and not blocks:
            if re.fullmatch(r"Reviewed by Yusuf, Lead Designer at 925Studios\.?", text):
                continue
            if "min read" in text and len(text) < 200:
                meta["author"] = "Mohammad Yusuf"
                meta["read"] = int(re.search(r"(\d+) min read", text)[1])
                up = re.search(r"Last updated (\d+) (\w+) 2026", text)
                if up:
                    meta["updated"] = short(up[1], up[2])
                continue
        if kind == "pre" and blocks and blocks[-1] == [kind, value]:
            continue  # the live page repeats code once per screen size
        blocks.append([kind, value])
    words = len(plain(json.dumps(blocks)).split())
    meta.setdefault("read", max(1, round(words / 220)))
    return {**meta, "blocks": blocks}


def main():
    folder = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    OUT.mkdir(parents=True, exist_ok=True)
    for _, _, slug in POSTS:
        if folder:
            page = (folder / f"{slug}.html").read_text()
        else:
            page = urllib.request.urlopen(f"https://www.925studios.co/blog/{slug}", timeout=30).read().decode()
        (OUT / f"{slug}.json").write_text(json.dumps(convert(slug, page), ensure_ascii=False, separators=(",", ":")))
    print(len(POSTS), "articles")


if __name__ == "__main__":
    main()
