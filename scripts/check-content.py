"""Quality gate for articles in _content/. Run before every publish:

    python3 scripts/check-content.py

Exits with code 1 (and lists the problems) if any article breaks the editorial rules in
CLAUDE.md. Automated runs must not push when this check fails.
"""
import glob, json, os, re, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, "_content")
DATA = os.path.join(ROOT, "app", "data")

PROTECTED = {"peptider-muskeltillvaxt"}  # owner wants these left as they are

TRUSTED_SOURCE_DOMAINS = (
    "pubmed.ncbi.nlm.nih.gov", "pmc.ncbi.nlm.nih.gov", "ncbi.nlm.nih.gov", "doi.org",
    "cochranelibrary.com", "clinicaltrials.gov", "eur-lex.europa.eu", "curia.europa.eu",
    "ema.europa.eu", "echa.europa.eu", "health.ec.europa.eu", "riksdagen.se", "lakemedelsverket.se",
    "tullverket.se", "folkhalsomyndigheten.se", "livsmedelsverket.se", "1177.se", "fda.gov",
    "nih.gov", "who.int", "wada-ama.org", "antidoping.se", "fass.se", "legemiddelverket.no",
    "cosmileeurope.eu", "mdpi.com", "nature.com", "thelancet.com", "nejm.org", "bmj.com",
    "jamanetwork.com", "dermatologytimes.com", "academic.oup.com", "springer.com", "wiley.com", "sciencedirect.com",
)

PARTNER_DOMAINS = (
    "penpeptider.com", "premiumpeptides.se", "premiumpeptides.fi", "premiumpeptides.dk",
    "premiumpeptid.de", "premiumpeptides.pl", "scandinavianpenpeptides",
)

# Dosing / administration instructions are not allowed in hand-written articles.
DOSING_PATTERNS = [
    (re.compile(r"\b\d+(?:[.,]\d+)?\s*(?:mcg|µg|μg|IE|IU)\b", re.I), "dosangivelse i mcg/IE"),
    (re.compile(r"\b(?:doseringsschema|doseringsprotokoll|dosering:|exempelprotokoll|stack(?:ning)?sprotokoll)\b", re.I), "doseringsschema/protokoll"),
    (re.compile(r"\b(?:injicera|subkutan(?:t)?)\b[^.<]{0,120}\b\d+(?:[.,]\d+)?\s*mg\b", re.I), "injektionsdos i mg"),
    (re.compile(r"\b\d+(?:[.,]\d+)?\s*mg\b[^.<]{0,120}\b(?:injicera|subkutan(?:t)?|per injektion)\b", re.I), "injektionsdos i mg"),
    (re.compile(r"\bbakteriostatiskt vatten\b[^.<]{0,120}\b(?:blanda|rekonstituera|ml)\b", re.I), "instruktion för rekonstituering"),
]


def existing_slugs():
    slugs = set()
    for name in ("guides.js", "blog-articles.js", "blog-articles-2.js"):
        with open(os.path.join(DATA, name), encoding="utf-8") as f:
            slugs.update(re.findall(r"slug:\s*['\"]([^'\"]+)['\"]", f.read()))
    slugs.update(os.path.splitext(os.path.basename(p))[0] for p in glob.glob(os.path.join(CONTENT, "*.json")))
    return slugs


def check(slug, meta, html, slugs):
    errs = []
    if slug in PROTECTED:
        errs.append("artikeln är skyddad och får inte ändras automatiskt")
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        errs.append("ogiltig slug (endast a-z, 0-9 och bindestreck)")
    title = meta.get("title", "")
    if not title:
        errs.append("title saknas")
    elif len(title) > 65:
        errs.append(f"title är {len(title)} tecken (max 65)")
    summary = meta.get("summary", "")
    if not 70 <= len(summary) <= 200:
        errs.append(f"summary är {len(summary)} tecken (70–200)")
    for key in ("updated",) + (("date", "category") if meta.get("new") else ()):
        if not meta.get(key):
            errs.append(f"{key} saknas i metadata")
    for key in ("updated", "date"):
        if meta.get(key):
            try:
                d = datetime.date.fromisoformat(meta[key])
                if d > datetime.date.today() + datetime.timedelta(days=1):
                    errs.append(f"{key} ligger i framtiden")
            except ValueError:
                errs.append(f"{key} är inte ett datum (ÅÅÅÅ-MM-DD)")

    if '<div class="sources">' not in html:
        errs.append("källförteckning (<div class=\"sources\">) saknas")
    else:
        src = html.split('<div class="sources">', 1)[1]
        items = re.findall(r"<li>.*?</li>", src, re.S)
        if len(items) < 3:
            errs.append(f"för få källor ({len(items)}, minst 3)")
        for it in items:
            links = re.findall(r'href="(https?://[^"]+)"', it)
            if not links:
                errs.append("en källa saknar länk")
            elif not any(any(d in l for d in TRUSTED_SOURCE_DOMAINS) for l in links):
                errs.append(f"källa från ej godkänd domän: {links[0]}")
    if 'class="updated-note"' not in html:
        errs.append("rad med uppdateringsdatum (class=\"updated-note\") saknas")
    if "<h1" in html:
        errs.append("artikeln får inte innehålla <h1> (sidan har redan en rubrik)")
    if html.count("<h2>") < 3:
        errs.append("för få H2-rubriker (minst 3)")
    words = len(re.sub(r"<[^>]+>", " ", html).split())
    if words < 900:
        errs.append(f"för kort ({words} ord, minst 900)")
    for href in re.findall(r'href="([^"]+)"', html):
        if any(d in href for d in PARTNER_DOMAINS):
            errs.append(f"butikslänk i brödtexten är inte tillåten: {href}")
        m = re.match(r"/articles/([^/#?\"]+)", href)
        if m and m.group(1) not in slugs:
            errs.append(f"intern länk till artikel som inte finns: {href}")
    text = re.sub(r"<[^>]+>", " ", html)
    for pat, label in DOSING_PATTERNS:
        hit = pat.search(text)
        if hit:
            errs.append(f"{label}: \"{hit.group(0)[:80]}\"")
    return errs


def main():
    slugs = existing_slugs()
    problems = {}
    for meta_path in sorted(glob.glob(os.path.join(CONTENT, "*.json"))):
        slug = os.path.splitext(os.path.basename(meta_path))[0]
        html_path = os.path.join(CONTENT, slug + ".html")
        try:
            meta = json.load(open(meta_path, encoding="utf-8"))
        except json.JSONDecodeError as e:
            problems[slug] = [f"ogiltig JSON: {e}"]
            continue
        if not os.path.exists(html_path):
            problems[slug] = ["HTML-filen saknas"]
            continue
        errs = check(slug, meta, open(html_path, encoding="utf-8").read(), slugs)
        if errs:
            problems[slug] = errs
    if problems:
        print("KONTROLLEN STOPPADE PUBLICERING:")
        for slug, errs in problems.items():
            print(f"\n  {slug}")
            for e in errs:
                print(f"    - {e}")
        sys.exit(1)
    print(f"OK – {len(glob.glob(os.path.join(CONTENT, '*.json')))} artiklar klarar kontrollen.")


if __name__ == "__main__":
    main()
