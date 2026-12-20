"""Post-build step that makes the GeoPo Samvid site agent-ready.

Usage:  python agent_ready.py <built site folder, e.g. dist>
Safe to run repeatedly. Needs Python 3.9+, no packages.
"""
import datetime, json, pathlib, re, sys, urllib.request
from html import unescape
from html.parser import HTMLParser
from urllib.parse import urljoin

SITE = "https://www.geoposamvid.in"
NAME = "GeoPo Samvid"
EMAIL = "contactus@geoposamvid.in"
SAME_AS = ["https://www.linkedin.com/company/geoposamvid"]  # official profile URLs
ABOUT = ("Market intelligence with a geopolitical lens. GeoPo Samvid turns what happens "
         "around the world into clear foresight for decision-makers.")

ORG, WEB = SITE + "/#organization", SITE + "/#website"


def write(path, text):
    path.write_bytes(text.encode("utf-8"))  # same line endings on every system


class Markdown(HTMLParser):
    """Small HTML-to-Markdown converter for this site's <main> markup."""
    SKIP = {"script", "style", "svg", "form", "button"}

    def __init__(self, base):
        super().__init__(convert_charrefs=True)
        self.base, self.out, self.skip, self.lists, self.links = base, [], 0, [], []

    def block(self, s=""):
        self.out.append("\n\n" + s)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in self.SKIP: self.skip += 1
        if self.skip: return
        if re.fullmatch("h[1-6]", tag): self.block("#" * int(tag[1]) + " ")
        elif tag in ("p", "div", "section", "article", "header", "footer", "figure", "figcaption", "table", "aside", "dl"): self.block()
        elif tag in ("ul", "ol"):
            self.lists.append([tag, 0]); self.out.append("\n" if len(self.lists) > 1 else "\n\n")
        elif tag == "li":
            kind = self.lists[-1] if self.lists else ["ul", 0]
            kind[1] += 1
            self.out.append("\n" + "  " * (len(self.lists) - 1) + (f"{kind[1]}. " if kind[0] == "ol" else "- "))
        elif tag in ("strong", "b"): self.out.append("**")
        elif tag in ("em", "i"): self.out.append("*")
        elif tag in ("br", "tr", "dt", "dd"): self.out.append("\n")
        elif tag in ("td", "th"): self.out.append(" | ")
        elif tag == "a":
            self.links.append((urljoin(self.base, a.get("href", "")), len(self.out)))
        elif tag == "img" and a.get("alt") and not self.links:
            self.out.append(f"![{a['alt']}]({urljoin(self.base, a.get('src', ''))})")

    def handle_endtag(self, tag):
        if tag in self.SKIP: self.skip = max(0, self.skip - 1); return
        if self.skip: return
        if tag in ("strong", "b"): self.out.append("**")
        elif tag in ("em", "i"): self.out.append("*")
        elif tag in ("ul", "ol") and self.lists: self.lists.pop(); self.out.append("\n" if self.lists else "\n\n")
        elif tag in ("p", "div") or re.fullmatch("h[1-6]", tag): self.block()
        elif tag == "a" and self.links:
            href, at = self.links.pop()
            text = re.sub(r"\s+", " ", "".join(self.out[at:])).strip()
            del self.out[at:]
            if text: self.out.append(f"[{text}]({href})")

    def handle_data(self, data):
        if not self.skip: self.out.append(re.sub(r"\s+", " ", data))

    def text(self):
        t = "".join(self.out)
        t = re.sub(r"[ \t]+\n", "\n", t)
        t = re.sub(r"\n[ \t]+(?![ ]*(?:-|\d+\.) )", "\n", t)
        t = re.sub(r"(\]\([^)\s]*\))(?=\[)", r"\1 ", t)
        return re.sub(r"\n{3,}", "\n\n", t).strip() + "\n"


def meta(html, pattern):
    m = re.search(pattern, html, re.S)
    return unescape(m.group(1)).strip() if m else ""


def main_of(html):
    m = re.search(r"<main.*?</main>", html, re.S)
    return m.group(0) if m else ""


def page_kind(path):
    if path.startswith("/publications/") and path.count("/") == 4: return "article"
    if path.startswith("/services/") and path.count("/") == 3: return "service"
    return "page"


def json_ld(path, title, desc):
    org = {"@type": "Organization", "@id": ORG, "name": NAME, "url": SITE + "/", "description": ABOUT,
           "slogan": "Read the world. Move first.", "email": EMAIL,
           "logo": {"@type": "ImageObject", "url": SITE + "/logo-dark.svg"}, "image": SITE + "/og-image.png",
           "contactPoint": {"@type": "ContactPoint", "contactType": "customer support", "email": EMAIL, "url": SITE + "/contact/"},
           "knowsAbout": ["Geopolitics", "Conflict and civil unrest", "Defence and wargaming", "Energy security",
                          "AI, cyber and future conflict", "Supply chain and trade", "Health security"]}
    if SAME_AS: org["sameAs"] = SAME_AS
    site = {"@type": "WebSite", "@id": WEB, "url": SITE + "/", "name": NAME, "description": ABOUT, "inLanguage": "en",
            "publisher": {"@id": ORG},
            "potentialAction": {"@type": "SearchAction", "target": {"@type": "EntryPoint", "urlTemplate": SITE + "/search/?q={search_term_string}"},
                                "query-input": "required name=search_term_string"}}
    kind = {"/about/": "AboutPage", "/contact/": "ContactPage", "/search/": "SearchResultsPage"}.get(path, "WebPage")
    page = {"@type": kind, "@id": SITE + path + "#webpage", "url": SITE + path, "name": title, "description": desc,
            "isPartOf": {"@id": WEB}, "publisher": {"@id": ORG}, "inLanguage": "en"}
    graph = [org, site, page]
    if path == "/": page["about"] = {"@id": ORG}
    if page_kind(path) == "service":
        graph.append({"@type": "Service", "@id": SITE + path + "#service", "name": title, "description": desc,
                      "url": SITE + path, "provider": {"@id": ORG}})
    data = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False).replace("<", "\\u003c")
    return f'<script type="application/ld+json">{data}</script>'


def patch_html(html, path, title, desc):
    html = re.sub(r"<!--agent-ready-->.*?<!--/agent-ready-->", "", html, flags=re.S)
    head = ("<!--agent-ready-->" + json_ld(path, title, desc) +
            '<link rel="alternate" type="text/markdown" href="index.md">'
            '<script src="/webmcp.js" defer></script><!--/agent-ready-->')
    html = html.replace("</head>", head + "</head>", 1)
    return html


def previous_pages():
    """The index on the live site, used to tell which pages have changed since the last deploy."""
    try:
        req = urllib.request.Request(SITE + "/agent-index.json", headers={"User-Agent": "site-build"})
        with urllib.request.urlopen(req, timeout=30) as r:
            return {p["path"]: p for p in json.load(r)}
    except (OSError, ValueError) as e:
        print(f"Warning: no previous index ({e}); changed dates fall back to today.")
        return {}


def main(root):
    root = pathlib.Path(root)
    today = datetime.date.today().isoformat()
    old = previous_pages()
    pages = []
    for f in sorted(root.rglob("index.html")):
        rel = f.parent.relative_to(root).as_posix()
        path = "/" if rel == "." else f"/{rel}/"
        html = f.read_text("utf-8")
        if '<link rel="canonical"' not in html: continue
        title = re.sub(r"\s*\|\s*GeoPo Samvid$", "", meta(html, r"<title>(.*?)</title>"))
        desc = meta(html, r'<meta name="description" content="([^"]*)"')
        html = patch_html(html, path, title, desc)
        write(f, html)
        body = re.sub(r"</strong>(?=<span|\w)", "</strong> ", re.sub(r"</h(\d)>\s*<a ", r"</h\1> <a ", main_of(html)))
        conv = Markdown(SITE + path); conv.feed(body); md = conv.text()
        text = re.sub(r"\s+", " ", re.sub(r"\]\([^)]*\)|[\[\]#*|!]", " ", md)).strip()
        mod = meta(html, r'"dateModified":"(\d{4}-\d\d-\d\d)') if page_kind(path) == "article" else ""
        if not mod: mod = old[path]["lastModified"] if path in old and old[path]["text"] == text else today
        front = f"---\ntitle: {json.dumps(title, ensure_ascii=False)}\nurl: {SITE}{path}\nlast_modified: {mod}\n---\n\n"
        write((f.parent / "index.md"), front + md)
        pages.append({"path": path, "url": SITE + path, "title": title, "description": desc, "type": page_kind(path),
                      "lastModified": mod, "text": text})
    by = {p["path"]: p for p in pages}

    # Sitemap: lastmod on every URL
    sm = root / "sitemap-0.xml"
    xml = re.sub(r"<lastmod>.*?</lastmod>", "", sm.read_text("utf-8"))
    def stamp(m):
        p = by.get(m.group(1)[len(SITE):])
        return m.group(0) + (f"<lastmod>{p['lastModified']}</lastmod>" if p else "")
    write(sm, re.sub(r"<loc>([^<]+)</loc>", stamp, xml))
    ix = root / "sitemap-index.xml"
    newest = max(p["lastModified"] for p in pages)
    xml = re.sub(r"<lastmod>.*?</lastmod>", "", ix.read_text("utf-8"))
    write(ix, xml.replace("</loc>", f"</loc><lastmod>{newest}</lastmod>"))

    # llms.txt
    def rows(test): return "\n".join(f"- [{p['title']}]({p['url']}index.md): {p['description']}" for p in pages if test(p["path"]))
    articles = sorted((p for p in pages if p["type"] == "article"), key=lambda p: p["lastModified"], reverse=True)
    llms = [f"# {NAME}", f"> {ABOUT}",
            f"Every page is also available as Markdown: add `index.md` to its URL, or request it with `Accept: text/markdown`. "
            f"A read-only MCP server is at {SITE}/mcp.php (Streamable HTTP, no login). Contact: {EMAIL}",
            "## Latest research", "\n".join(f"- [{p['title']}]({p['url']}index.md): {p['description']}" for p in articles),
            "## Centres", rows(lambda p: re.fullmatch("/centres/[^/]+/", p)),
            "## Services", rows(lambda p: re.fullmatch("/services/[^/]+/", p)),
            "## Company", rows(lambda p: p in ("/about/", "/methodology/", "/contact/", "/terms/")),
            "## Optional", rows(lambda p: re.fullmatch("/regions/[^/]+/", p) or p == "/topics/"),
            f"- [RSS feed]({SITE}/rss.xml): New publications\n- [Sitemap]({SITE}/sitemap-index.xml): Every page"]
    write((root / "llms.txt"), "\n\n".join(llms) + "\n")

    write((root / "agent-index.json"), json.dumps(pages, ensure_ascii=False))
    print(f"Done: {len(pages)} pages, {len(articles)} articles.")
    if not SAME_AS: print("Note: SAME_AS is empty, so no sameAs links were written.")


if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit(__doc__)
    main(sys.argv[1])
