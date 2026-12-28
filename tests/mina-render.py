"""Verify the existing article renderer produces exactly one consent loader."""
from pathlib import Path
import json,runpy
root=Path(__file__).resolve().parents[1]
render=runpy.run_path(str(root/'scripts/render-entries.py'))['render']
mina=runpy.run_path(str(root/'scripts/mina_analytics.py'))
entries=json.loads((root/'entries.json').read_text())
registry=json.loads((root/'artists.json').read_text())
entry=next(x for x in entries if x['slug']=='flat-design')
template=(root/'entries/flat-design.html').read_text()
out=render(entry,template,'2026-12-28T00:00:00+09:00','',registry)
for key in ['LINK','SCRIPT','PANEL']:
    assert out.count(mina[key])==1, key
assert 'G-3HF3LB4BMR' not in out and 'googletagmanager.com' not in out
assert mina['decorate'](out,True)==out
assert 'https://djnaoyaman.github.io/design-lineage/entries/flat-design.html' in out
print('PASS existing renderer: consent markup exactly once, canonical unchanged, no legacy tag')
