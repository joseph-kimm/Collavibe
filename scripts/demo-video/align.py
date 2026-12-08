#!/usr/bin/env python3
"""Align the reviewed script to local Whisper word timestamps.

Run with a Python environment containing openai-whisper. Input is the final
processed voice recording, never the private voice-cloning reference sample.
Uncertain alignments fail for review rather than publishing guessed subtitles.
"""
import argparse
import difflib
import hashlib
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
WORK = ROOT / 'output/demo-production-v2'

def norm(word):
    return re.sub(r'[^a-z0-9]', '', word.lower())

def align(kind, audio):
    import torch
    import whisper
    torch.set_num_threads(4)
    story = json.loads((ROOT / 'scripts/demo-video/storyboard.json').read_text())[kind]
    cache = WORK / f'{kind}-whisper.json'
    digest = hashlib.sha256(audio.read_bytes()).hexdigest()
    cached = json.loads(cache.read_text()) if cache.exists() else {}
    if cached.get('audioSha256') == digest:
        result = cached['result']
    else:
        model = whisper.load_model('base.en')
        result = model.transcribe(str(audio), language='en', word_timestamps=True,
                                  fp16=False, temperature=0, verbose=False)
        cache.write_text(json.dumps({'audioSha256': digest, 'result': result}, indent=2))
    spoken = [w for s in result['segments'] for w in s.get('words', []) if norm(w['word'])]
    script = [w for scene in story['scenes'] for w in scene['narration'].split()]
    matcher = difflib.SequenceMatcher(None, [norm(w) for w in script],
                                     [norm(w['word']) for w in spoken], autojunk=False)
    matches = {}
    for block in matcher.get_matching_blocks():
        for j in range(block.size):
            matches[block.a+j] = spoken[block.b+j]
    coverage = len(matches)/len(script)
    if coverage < .86:
        raise ValueError(f'Only {coverage:.1%} of script words matched. Review the recording and transcript.')
    # Fill short ASR spelling errors between confidently matched neighbors.
    words = []
    for i, word in enumerate(script):
        if i in matches:
            start, end = matches[i]['start'], matches[i]['end']
        else:
            left = max((j for j in matches if j < i), default=-1)
            right = min((j for j in matches if j > i), default=len(script))
            if right-left > 9:
                raise ValueError(f'Unaligned phrase near word {i}: review before rendering.')
            a = matches[left]['end'] if left >= 0 else 0
            b = matches[right]['start'] if right < len(script) else a+.3*(right-left-1)
            step = max(.01, (b-a)/(right-left-1))
            start, end = a+step*(i-left-1), a+step*(i-left)
        words.append(dict(text=word, start=start, end=max(start+.01,end)))
    duration = float(subprocess.check_output(['ffprobe','-v','error','-show_entries',
        'format=duration','-of','default=noprint_wrappers=1:nokey=1',str(audio)]))
    scenes=[]; cursor=0
    for scene in story['scenes']:
        count=len(scene['narration'].split()); section=words[cursor:cursor+count]
        end_index=cursor+count
        start=0 if cursor==0 else (words[cursor-1]['end']+section[0]['start'])/2
        end=duration if end_index==len(words) else (section[-1]['end']+words[end_index]['start'])/2
        captions=[];group=[]
        for word in section:
            group.append(word)
            if len(group)>=9 or word['text'].endswith(('.', '?', '!')):
                captions.append(dict(start=group[0]['start'],end=group[-1]['end'],text=' '.join(w['text'] for w in group)))
                group=[]
        if group: captions.append(dict(start=group[0]['start'],end=group[-1]['end'],text=' '.join(w['text'] for w in group)))
        scenes.append(dict(start=start,end=end,captions=captions))
        cursor=end_index
    path=WORK/'alignment.json'
    data=json.loads(path.read_text()) if path.exists() else {}
    data[kind]=dict(audio=str(audio.relative_to(WORK)),duration=duration,scenes=scenes,
                    scriptMatch=round(coverage,4),alignmentMethod='Local Whisper words matched to reviewed narration')
    path.write_text(json.dumps(data,indent=2)+'\n')
    print(f'{kind}: {duration:.1f}s, {coverage:.1%} matched, {len(scenes)} chapters')

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('kind',choices=['product','course']);parser.add_argument('audio',type=Path)
    args=parser.parse_args();align(args.kind,args.audio.absolute())
