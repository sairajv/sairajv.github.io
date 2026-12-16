#!/usr/bin/env python3
"""Refresh _data/citations.json with a "cited by" count for each publication.

Run by .github/workflows/update-citations.yml on a schedule. Counts come from the
Google Scholar profile; if Scholar refuses the request, OpenAlex is used instead.
A paper keeps its previous count when neither source answers. Standard library only.
"""
import html
import json
import pathlib
import re
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "_data" / "citations.json"
BROWSER = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
           "(KHTML, like Gecko) Chrome/130.0 Safari/537.36")


def fetch(url, agent=BROWSER):
    req = urllib.request.Request(url, headers={"User-Agent": agent})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", "replace")


def norm(title):
    return re.sub(r"[^a-z0-9]+", " ", title.lower()).strip()


def field(text, name):
    m = re.search(r"^%s:\s*(.+)$" % name, text, re.M)
    return m.group(1).strip().strip("'\"") if m else None


def publications():
    for path in sorted((ROOT / "_publications").glob("*.md")):
        front = path.read_text(encoding="utf-8").split("---")[1]
        key = field(front, "cite_key")
        if key:
            yield key, field(front, "title"), field(front, "openalex")


def scholar_rows(profile_url):
    """Title -> (count, link to the citing papers), from the public profile page."""
    sep = "&" if "?" in profile_url else "?"
    page = fetch(profile_url + sep + "cstart=0&pagesize=100")
    rows = {}
    for row in re.findall(r'<tr class="gsc_a_tr">(.*?)</tr>', page, re.S):
        title = re.search(r'class="gsc_a_at">(.*?)</a>', row, re.S)
        cited = re.search(r'<a href="([^"]*)" class="gsc_a_ac[^"]*">(\d*)</a>', row)
        if title and cited and cited.group(2):
            rows[norm(html.unescape(title.group(1)))] = (
                int(cited.group(2)), html.unescape(cited.group(1)))
    return rows


def openalex_count(work):
    url = "https://api.openalex.org/works/%s?select=cited_by_count" % urllib.parse.quote(work, safe=":/")
    return json.loads(fetch(url, "citation-updater"))["cited_by_count"]


def main():
    config = (ROOT / "_config.yml").read_text(encoding="utf-8")
    profile = re.search(r'googlescholar\s*:\s*"?([^"\s]+)', config).group(1)
    old = json.loads(OUT.read_text()) if OUT.exists() else {}

    try:
        rows = scholar_rows(profile)
    except Exception as err:  # blocked or changed markup: fall back below
        print("Google Scholar unavailable:", err)
        rows = {}
    if not rows:
        print("No rows read from Google Scholar; using OpenAlex.")

    new = {}
    for key, title, work in publications():
        entry = dict(old.get(key, {}))
        if norm(title) in rows:
            count, link = rows[norm(title)]
            entry = {"count": count, "url": link, "source": "Google Scholar"}
        elif work:
            try:
                count = openalex_count(work)
                # OpenAlex lags Scholar: never replace a higher number already recorded
                if count > entry.get("count", 0):
                    entry.update(count=count, source="OpenAlex")
                entry.setdefault("url", profile)
            except Exception as err:
                print("OpenAlex failed for %s: %s" % (key, err))
        if entry:
            new[key] = entry
            print("%s: %s (%s)" % (key, entry["count"], entry["source"]))

    OUT.write_text(json.dumps(new, indent=2, sort_keys=True) + "\n")


if __name__ == "__main__":
    main()
