#!/usr/bin/env python3
"""Decorate the current public edition, without re-rendering or editing article bodies."""
import argparse, json, re, xml.etree.ElementTree as ET
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
PREFIX = '/design-lineage/'
ORIGIN = 'https://djnaoyaman.github.io'
LINK = '<link rel="stylesheet" href="/design-lineage/mina-consent.css?v=20261228">'
SCRIPT = '<script src="/design-lineage/mina-analytics.js?v=20261228" defer></script>'
PANEL = '<div class="mina-consent" data-mina-consent aria-label="アクセス解析の設定"></div>'
LEGACY = re.compile(r'<script async src="https://www\.googletagmanager\.com/gtag/js\?id=G-3HF3LB4BMR"></script>\s*<script>\s*window\.dataLayer = window\.dataLayer \|\| \[\];\s*function gtag\(\)\s*\{ window\.dataLayer\.push\(arguments\); \}\s*gtag\(\'js\', new Date\(\)\);\s*gtag\(\'config\', \'G-3HF3LB4BMR\'(?:, \{page_location: \'https://djnaoyaman\.github\.io/design-lineage/404\.html\', page_referrer: \'\'\})?\);\s*</script>')
def decorate(text, allowed):
    text = LEGACY.sub('', text).replace(LINK, '').replace(SCRIPT, '').replace(PANEL, '')
    if not allowed:
        return text
    assert '</head>' in text and '</body>' in text
    return text.replace('</head>', LINK+'</head>',1).replace('</body>', PANEL+SCRIPT+'</body>',1)
def page_map():
    urls = [x.text for x in ET.parse(ROOT/'sitemap.xml').findall('.//{*}loc')]
    assert len(urls) == len(set(urls)) and all(u.startswith(ORIGIN+PREFIX) for u in urls)
    result = {u[len(ORIGIN):]:ROOT/(u[len(ORIGIN+PREFIX):] or 'index.html') for u in urls}
    for url,file in result.items():
        assert file.is_file(), file
        assert f'<link rel="canonical" href="{ORIGIN+url}"' in file.read_text(), file
        assert not re.search(r'<meta[^>]+name=["\']robots["\'][^>]+noindex', file.read_text(),re.I), file
    return result
def rendered_loader(paths):
    cat=json.loads((ROOT/'catalog.json').read_text())
    vals={k:sorted({'all'} | {x[k] for x in cat}) for k in ('category','region')}
    vals['field']=sorted({'all'} | {f.strip() for x in cat for f in x['field'].split('・') if f.strip()})
    vals['period']=['all','pre1900','1900-1949','1950-1999','2000-','unreviewed']
    artworks=['klee_'+str(i) for i,_ in enumerate(json.loads((ROOT/'image-rights.json').read_text())['images'])]
    return (ROOT/'src/mina-analytics.in.js').read_text().replace('@@PATHS@@',json.dumps(sorted(paths),ensure_ascii=False)).replace('@@FILTERS@@', json.dumps(vals,ensure_ascii=False)).replace('@@ARTWORKS@@',json.dumps(artworks))
def main():
    parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true');args=parser.parse_args()
    pages=page_map()
    files=set(pages.values())
    for file in sorted(set(ROOT.glob('*.html')) | set((ROOT/'entries').glob('*.html'))):
        before=file.read_text(); after=decorate(before,file in files)
        assert 'G-3HF3LB4BMR' not in after and 'googletagmanager.com' not in after and 'gtag(' not in after, file
        if args.check:
            assert after == before, f'Unapplied or stale MINA decoration: {file}'
        elif before!=after:
            file.write_text(after)
    loader=rendered_loader(pages)
    output=ROOT/'mina-analytics.js'
    if args.check: assert output.read_text()==loader, 'Regenerate fixed public path / event allowlist.'
    else: output.write_text(loader)
    print(f'PASS {len(pages)} canonical public pages; 404 and non-public pages excluded')
if __name__=='__main__':main()
