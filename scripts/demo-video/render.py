#!/usr/bin/env python3
"""Render the two narrated walkthroughs from verified captures and aligned speech.

Input: ignored output/demo-production/screens, narration WAVs and alignment.json.
Output: public/media/demos/{product,course}-v2.*. No credentials or voice samples
are copied into the public directory. Requires Pillow, fonttools, FFmpeg.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
import argparse, json, math, subprocess, textwrap

ROOT=Path(__file__).resolve().parents[2]
WORK=ROOT/'output/demo-production-v2'
OUT=ROOT/'public/media/demos'
W,H,FPS=1600,900,24
BG='#f4f7f6'; GREEN='#183e32'; INK='#142d25'; MUTED='#53665b'; LINE='#cdd8ce'; PALE='#dce8de'
STORY=json.loads((ROOT/'scripts/demo-video/storyboard.json').read_text())
FONTS={}

def font(size,weight=400):
 key=(size,weight)
 if key not in FONTS:
  dest=WORK/f'public-sans-{weight}.ttf'
  if not dest.exists():
   f=TTFont(ROOT/'public/fonts/public-sans-latin-variable-normal.woff2');f.flavor=None
   instantiateVariableFont(f,{'wght':weight},inplace=True);f.save(dest)
  FONTS[key]=ImageFont.truetype(str(dest),size)
 return FONTS[key]

def text(d,xy,s,size=24,color=INK,weight=400):
 d.text(xy,s,font=font(size,weight),fill=color)

def wrapped(d,xy,s,width,size=24,color=INK,weight=400,line=1.35):
 words=s.split();rows=[];row=''
 for word in words:
  candidate=(row+' '+word).strip()
  if d.textlength(candidate,font=font(size,weight))>width and row:rows.append(row);row=word
  else:row=candidate
 rows.append(row)
 for i,row in enumerate(rows):text(d,(xy[0],xy[1]+i*size*line),row,size,color,weight)
 return len(rows)*size*line

def ease(t):
 t=max(0,min(1,t));return t*t*(3-2*t)

def stamp(t):
 ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}.{ms%1000:03}'

def screen(path,focus=None):
 im=Image.open(WORK/'screens'/path).convert('RGB')
 if focus=='right': im=im.crop((int(im.width*.40),0,im.width,im.height))
 return im

def stage(im,p=0):
 # Small camera move, anchored to the actual UI, without inventing interactions.
 box=(1488,610)
 ratio=min(box[0]/im.width,box[1]/im.height)
 size=(round(im.width*ratio),round(im.height*ratio))
 result=Image.new('RGB',box,'#ffffff')
 im=im.resize(size,Image.Resampling.LANCZOS)
 result.paste(im,((box[0]-size[0])//2,(box[1]-size[1])//2))
 return result

def diagram(scene,p):
 im=Image.new('RGB',(1488,610),BG);d=ImageDraw.Draw(im)
 kind=scene['diagram']
 if kind=='agent':
  nodes=[('Your coding agent','Codex · Claude · Cursor'),('Hosted MCP','Connect once. Authorize your team.'),('Collavibe','Shared context and session handoffs')]
  bottom='Your code and conversation stay in your coding tool.'
 elif kind=='start':
  nodes=[('Read the context','Recent sessions and repository state'),('Choose a feature','You decide what to work on'),('Build and test','Many prompts. One working session.')]
  bottom='A feature can grow across several sessions and contributors.'
 else:
  nodes=[('Start','Read what changed'),('Build','Work in your own agent'),('Sync','Leave the next person useful context')]
  bottom='collavibe.vercel.app'
 for i,(title,detail) in enumerate(nodes):
  x=40+i*485;y=160
  active=p>i*.22
  fill=GREEN if active else '#e0e6dd';fg='white' if active else MUTED
  d.rounded_rectangle((x,y,x+435,y+226),radius=18,fill=fill)
  text(d,(x+28,y+24),f'0{i+1}',22,'#bcd4c1' if active else MUTED,600)
  text(d,(x+28,y+65),title,34,fg,600)
  wrapped(d,(x+28,y+123),detail,378,24,fg)
  if i<2:
   d.line((x+447,y+112,x+477,y+112),fill=GREEN,width=3)
   d.polygon([(x+477,y+112),(x+466,y+106),(x+466,y+118)],fill=GREEN)
 text(d,(40,450),bottom,29,GREEN,500)
 return im

def base(film,scene,index,count):
 im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im)
 text(d,(56,25),scene['kicker'],19,MUTED,600)
 size=42
 while d.textlength(scene['title'],font=font(size,600))>1488:size-=1
 text(d,(56,59),scene['title'],size,INK,600)
 text(d,(56,787),scene['callout'],26,GREEN,500)
 d.line((56,846,1544,846),fill=LINE,width=1)
 text(d,(56,863),STORY[film]['title'],18,INK,600)
 label='Example workspace · fictional data' if film=='product' else 'Course overview · eight sessions'
 text(d,(400,863),label,17,MUTED)
 text(d,(1250,863),f'{index+1:02} / {count:02}   ·   AI voice',17,MUTED)
 return im

def frame(base_im,scene,p,images):
 im=base_im.copy();d=ImageDraw.Draw(im)
 if scene.get('diagram'): view=diagram(scene,p)
 else:
  first=images[0]
  if len(images)>1:
   position=min(p*len(images),len(images)-1);index=int(position)
   mix=ease((position-index-.85)/.15)
   view=Image.blend(images[index],images[min(index+1,len(images)-1)],mix)
  else:view=first
  # Subtle push-in on the UI while the top-level instructional text remains fixed.
  scale=1+0.024*ease(p)
  cw,ch=round(view.width/scale),round(view.height/scale)
  view=view.crop(((view.width-cw)//2,(view.height-ch)//2,(view.width+cw)//2,(view.height+ch)//2)).resize(view.size,Image.Resampling.BICUBIC)
  d.rounded_rectangle((54,139,1546,753),radius=12,fill=LINE)
 im.paste(view,(56,141))
 # A quiet chapter-progress rule, no flashing or bouncing.
 d.line((56,847,56+round(1488*p),847),fill=GREEN,width=3)
 return im

def render(kind,preview=False,selected=None):
 film=STORY[kind]; timing=json.loads((WORK/'alignment.json').read_text())[kind]
 folder=WORK/'render'/kind;folder.mkdir(parents=True,exist_ok=True);OUT.mkdir(parents=True,exist_ok=True)
 clips=[];chapters=[];offset=0
 for i,(scene,times) in enumerate(zip(film['scenes'],timing['scenes'])):
  length=times['end']-times['start'];n=math.ceil(length*FPS);length=n/FPS
  bg=base(kind,scene,i,len(film['scenes']))
  images=[stage(screen(scene[k],scene.get('focus'))) for k in ['image','image2','image3','image4'] if scene.get(k)]
  still=frame(bg,scene,.38,images);still.save(folder/f'{i+1:02}.jpg',quality=92)
  if i==0:
   # Clear, readable poster instead of a screenshot with a tiny native play button.
   poster=still.copy();d=ImageDraw.Draw(poster)
   d.rounded_rectangle((90,245,870,607),radius=20,fill=GREEN)
   text(d,(132,280),'WATCH THE WALKTHROUGH',20,'#c9dfce',600)
   wrapped(d,(132,329),'See the team workflow.' if kind=='product' else 'See what you’ll build.',670,62,'white',600,1.14)
   d.ellipse((132,498,198,564),fill='white');d.polygon([(158,517),(158,545),(179,531)],fill=GREEN)
   total=round(timing['duration']);text(d,(218,516),f'{total//60}:{total%60:02}  ·  Narrated by Shayan’s AI voice',23,'white')
   poster.save(OUT/f'{kind}-v2.jpg',quality=88)
  if preview:continue
  clip=folder/f'{i+1:02}.mp4';clips.append(clip)
  if selected is None or scene['id'] in selected or not clip.exists():
   cmd=['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-vcodec','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','pipe:0','-ss',str(times['start']),'-i',str(WORK/timing['audio']),'-map','0:v','-map','1:a','-t',str(length),'-af',f'atrim=duration={times["end"]-times["start"]},apad','-c:v','libx264','-threads','4','-preset','veryfast','-crf','22','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-ar','48000','-movflags','+faststart',str(clip)]
   proc=subprocess.Popen(cmd,stdin=subprocess.PIPE)
   for j in range(n):proc.stdin.write(frame(bg,scene,j/max(1,n-1),images).tobytes())
   proc.stdin.close()
   if proc.wait()!=0:raise RuntimeError(f'Failed to render {clip}')
  chapters.append({'id':scene['id'],'title':scene['title'],'start':round(offset,3),'end':round(offset+length,3),'narration':scene['narration']})
  # Captions follow measured words, adjusted for the frame-rounded clip boundaries.
  scene['renderOffset']=offset-times['start'];offset+=length
  print(f'{kind} {i+1}/{len(film["scenes"])} {length:.1f}s',flush=True)
 if preview:return
 concat=folder/'concat.txt';concat.write_text('\n'.join(f"file '{p}'" for p in clips))
 subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',str(concat),'-c','copy','-movflags','+faststart',str(OUT/f'{kind}-v2.mp4')],check=True)
 captions=['WEBVTT',''];cvtt=['WEBVTT','']
 for scene,times,ch in zip(film['scenes'],timing['scenes'],chapters):
  cvtt.extend([f'{stamp(ch["start"])} --> {stamp(ch["end"])}',ch['title'],''])
  for cue in times['captions']:
   start=max(ch['start'],cue['start']+scene['renderOffset']);end=min(ch['end'],cue['end']+scene['renderOffset'])
   if end>start:captions.extend([f'{stamp(start)} --> {stamp(end)}','\n'.join(textwrap.wrap(cue['text'],width=46)),''])
 (OUT/f'{kind}-v2.en.vtt').write_text('\n'.join(captions))
 (OUT/f'{kind}-v2.chapters.vtt').write_text('\n'.join(cvtt))
 manifest={'title':film['title'],'duration':round(offset,3),'voice':'AI-generated narration using Shayan Ahmad’s voice, with permission','chapters':chapters}
 (OUT/f'{kind}-v2.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
 print(f'Completed {kind}: {offset:.1f}s',flush=True)

if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('film',choices=['product','course','both']);parser.add_argument('--preview',action='store_true');parser.add_argument('--scenes',nargs='+',help='Re-render selected scenes using other existing clips; only for visual edits with unchanged timings.');args=parser.parse_args()
 for kind in (['product','course'] if args.film=='both' else [args.film]):render(kind,args.preview,args.scenes)
