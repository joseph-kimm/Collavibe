#!/usr/bin/env python3
"""Regenerate static accessible players after rendering, with no client fetch needed."""
from pathlib import Path
from html import escape
import argparse,json,re
ROOT=Path(__file__).resolve().parents[2]
parser=argparse.ArgumentParser()
parser.add_argument('--public-dir',type=Path,default=ROOT/'public',help='An isolated preview directory may be used for player testing.')
parser.add_argument('--kind', choices=['product','course'], required=True)
parser.add_argument('--version', default='v2')
args=parser.parse_args()
PUBLIC=args.public_dir.absolute()
VERSION=args.version
if not re.fullmatch(r'v[0-9]+',VERSION):raise ValueError('Use a numeric media version')
for kind,file,anchor in [(args.kind, 'index.html' if args.kind=='product' else 'course.html', '<section id="how-it-works"' if args.kind=='product' else '<section id="overview"')]:
 manifest=json.loads((PUBLIC/f'media/demos/{kind}-{VERSION}.json').read_text())
 for suffix in ['mp4','jpg','en.vtt','chapters.vtt']:
  if not (PUBLIC/f'media/demos/{kind}-{VERSION}.{suffix}').is_file():raise FileNotFoundError(f'Missing {kind} {suffix}; render all media before integrating.')
 n=round(manifest['duration']);runtime=f'{n//60}:{n%60:02}'
 title='Watch a project take shape.' if kind=='product' else 'What you’ll build in this course'
 desc='A walkthrough of setup, building with an agent, and handing work to your team.' if kind=='product' else 'The projects, tools, and collaboration you’ll work through, session by session.'
 label='Product walkthrough' if kind=='product' else 'Course overview'
 ident='product-walkthrough' if kind=='product' else 'course-walkthrough'
 attrs='' if kind=='product' else ' data-course-view="overview"'
 rows=[]
 for ch in manifest['chapters']:
  t=int(ch['start']); ts=f'{t//60}:{t%60:02}'
  rows.append(f'<li><button type="button" class="walkthrough-chapter" data-video-seek="{ch["start"]}" aria-controls="{kind}-video"><time>{ts}</time><span>{escape(ch["title"])}</span></button><p>{escape(ch["narration"])}</p></li>')
 snippet=f'''<!-- BEGIN {kind.upper()} WALKTHROUGH -->
<section id="{ident}" class="walkthrough {'landing' if kind=='product' else 'course'}-walkthrough" aria-labelledby="{ident}-title"{attrs}>
<div class="walkthrough-heading"><div><p class="overline">{label}</p><h2 id="{ident}-title">{title}</h2><p>{desc}</p></div><span class="walkthrough-runtime">{runtime} · Captions available</span></div>
<div class="walkthrough-frame"><video id="{kind}-video" controls playsinline preload="none" width="1600" height="900" poster="/media/demos/{kind}-{VERSION}.jpg" aria-label="{label}" aria-describedby="{ident}-note" tabindex="0"><source src="/media/demos/{kind}-{VERSION}.mp4" type="video/mp4"/><track kind="captions" src="/media/demos/{kind}-{VERSION}.en.vtt" srclang="en" label="English"/><track kind="chapters" src="/media/demos/{kind}-{VERSION}.chapters.vtt" srclang="en" label="Chapters"/><p>Your browser cannot play this video. <a href="/media/demos/{kind}-{VERSION}.mp4">Open the MP4</a> or read the transcript below.</p></video></div>
<div class="walkthrough-meta"><p id="{ident}-note">{escape(manifest['voice'])}. Recorded interface with fictional demonstration data.</p><a href="/media/demos/{kind}-{VERSION}.mp4" download>Download video ↗</a></div>
<p class="walkthrough-error" role="status" hidden>The video couldn’t load. Try the download link, or read the transcript below.</p>
<details><summary>Chapters &amp; full transcript</summary><ol class="walkthrough-transcript">{''.join(rows)}</ol></details>
</section>
<!-- END {kind.upper()} WALKTHROUGH -->
'''
 p=PUBLIC/file;s=p.read_text()
 marker=f'<!-- BEGIN {kind.upper()} WALKTHROUGH -->'
 if marker in s:s=re.sub(marker+'.*?'+f'<!-- END {kind.upper()} WALKTHROUGH -->\n?',lambda m:snippet,s,flags=re.S)
 else:
  if anchor not in s:raise ValueError(f'Missing insertion anchor in {file}')
  s=s.replace(anchor,snippet+anchor,1)
 if '/walkthrough.css' not in s:s=s.replace('</head>','<link rel="stylesheet" href="/walkthrough.css"/></head>',1)
 if '/walkthrough.js' not in s:s=s.replace('</body>','<script type="module" src="/walkthrough.js"></script></body>',1)
 if kind=='product':s=s.replace('<a class="button quiet" href="#how-it-works">See how it works</a>','<a class="button quiet" href="#product-walkthrough">Watch the demo</a>')
 p.write_text(s)
 print('Integrated',kind,runtime)
