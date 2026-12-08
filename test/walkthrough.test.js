import { describe, expect, it, vi } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { currentChapter, seekToChapter, pauseHiddenVideos } from '../public/walkthrough.js';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

describe('walkthrough navigation', () => {
 it('selects chapter boundaries, including the last chapter', () => {
  const chapters = [{start:0},{start:15},{start:30}];
  expect(currentChapter(chapters, 0)).toBe(0);
  expect(currentChapter(chapters, 14.99)).toBe(0);
  expect(currentChapter(chapters, 15)).toBe(1);
  expect(currentChapter(chapters, 90)).toBe(2);
 });
 it('seeks a ready player and rejects invalid chapter times', async () => {
  const video={readyState:1,duration:50,currentTime:0,play:vi.fn().mockResolvedValue(),closest:()=>null};
  expect(await seekToChapter(video,32)).toBe(true);
  expect(video.currentTime).toBe(32);
  expect(await seekToChapter(video,NaN)).toBe(false);
  expect(await seekToChapter(video,-2)).toBe(false);
  expect(video.play).toHaveBeenCalledTimes(1);
 });
 it('loads metadata before seeking a player with preload none', async () => {
  const events=new Map();
  const video={readyState:0,duration:60,play:vi.fn().mockResolvedValue(),closest:()=>null,addEventListener:(k,f)=>events.set(k,f),removeEventListener:k=>events.delete(k),load:()=>queueMicrotask(()=>events.get('loadedmetadata')())};
  expect(await seekToChapter(video,20)).toBe(true);
  expect(video.currentTime).toBe(20);expect(events.size).toBe(0);
 });
 it('does not start audio if the user left while metadata loaded', async () => {
  const video={readyState:1,duration:30,play:vi.fn(),closest:()=>({hidden:true})};
  expect(await seekToChapter(video,10)).toBe(false);expect(video.play).not.toHaveBeenCalled();
 });
 it('does not start audio in a background browser tab', async () => {
  vi.stubGlobal('document',{hidden:true});
  try {
   const video={readyState:1,duration:30,play:vi.fn(),closest:()=>null};
   expect(await seekToChapter(video,10)).toBe(false);expect(video.play).not.toHaveBeenCalled();
  } finally {vi.unstubAllGlobals();}
 });
 it('does not report an interrupted play request as a broken media file', async () => {
  const error=new Error('Playback interrupted');error.name='AbortError';
  const video={readyState:4,duration:90,closest:()=>null,play:vi.fn().mockRejectedValue(error)};
  await expect(seekToChapter(video,20)).resolves.toBe(false);
  expect(video.currentTime).toBe(20);
 });
 it('cleans up listeners and reports a failed media load', async () => {
  const events=new Map();
  const video={readyState:0,addEventListener:(k,f)=>events.set(k,f),removeEventListener:k=>events.delete(k),load:()=>queueMicrotask(()=>events.get('error')())};
  await expect(seekToChapter(video,10)).rejects.toThrow('could not load');
  expect(events.size).toBe(0);
 });
 it('pauses a player hidden by navigation without pausing the visible player', () => {
  vi.stubGlobal('document',{hidden:false});
  const hidden={closest:()=>({hidden:true}),pause:vi.fn()},visible={closest:()=>null,pause:vi.fn()};
  pauseHiddenVideos({querySelectorAll:()=>[hidden,visible]});
  expect(hidden.pause).toHaveBeenCalledOnce();expect(visible.pause).not.toHaveBeenCalled();vi.unstubAllGlobals();
 });
});

describe('published walkthrough assets', () => {
 for (const kind of ['product']) {
  it(`${kind}: complete, accessible media with ordered chapter and caption timings`, () => {
   const manifest=JSON.parse(read(`public/media/demos/${kind}-v2.json`));
   const html=read(kind==='product'?'public/index.html':'public/course.html');
   const video=html.match(new RegExp(`<video id="${kind}-video"[\\s\\S]*?</video>`))[0];
   expect(video).toContain('preload="none"');expect(video).toContain('playsinline');expect(video).toContain('controls');expect(video).not.toContain('autoplay');
   for(const suffix of ['mp4','jpg','en.vtt','chapters.vtt'])expect(existsSync(new URL(`public/media/demos/${kind}-v2.${suffix}`,root))).toBe(true);
   expect(video).toContain(`${kind}-v2.mp4`);expect(video).toContain(`${kind}-v2.en.vtt`);expect(video).toContain('kind="captions"');expect(html).toContain('AI-generated narration');
   expect(manifest.chapters.length).toBe(kind==='product'?12:11);
   let last=0;for(const c of manifest.chapters){expect(c.start).toBeGreaterThanOrEqual(last-.001);expect(c.end).toBeGreaterThan(c.start);expect([...html.matchAll(/data-video-seek="([^"]+)"/g)].map(m=>Number(m[1]))).toContain(c.start);last=c.end;}
   const vtt=read(`public/media/demos/${kind}-v2.en.vtt`);expect(vtt.startsWith('WEBVTT')).toBe(true);
   const secs=s=>s.split(':').reduce((a,n)=>a*60+Number(n),0);
   const cues=[...vtt.matchAll(/(\d\d:\d\d:\d\d\.\d{3}) --> (\d\d:\d\d:\d\d\.\d{3})/g)];expect(cues.length).toBeGreaterThan(35);
   last=0;for(const [,start,end] of cues){const a=secs(start),b=secs(end);expect(a).toBeGreaterThanOrEqual(last-.002);expect(b).toBeGreaterThan(a);expect(b).toBeLessThanOrEqual(manifest.duration+.05);last=b;}
  });
 }
 it('serves large media directly instead of through a size-limited function', () => {
  const config=JSON.parse(read('vercel.json'));
  const fallback=new RegExp('^'+config.rewrites.at(-1).source+'$');
  expect(fallback.test('/course')).toBe(true);expect(fallback.test('/')).toBe(true);
  expect(fallback.test('/media/demos/product-v1.mp4')).toBe(false);
 });
});
