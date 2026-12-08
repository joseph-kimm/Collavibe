/** Enhances native players; playback, captions and direct downloads work without JS. */
export function currentChapter(chapters, time) {
  return chapters.findLastIndex(chapter => Number(chapter.start) <= time);
}
export async function seekToChapter(video, seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return false;
  if (video.readyState < 1) {
    await new Promise((resolve, reject) => {
      const cleanup = () => { clearTimeout(timer); video.removeEventListener('loadedmetadata', ready); video.removeEventListener('error', failed); };
      const ready = () => { cleanup(); resolve(); };
      const failed = () => { cleanup(); reject(new Error('The video could not load.')); };
      const timer = setTimeout(failed, 20000);
      video.addEventListener('loadedmetadata', ready, { once: true });
      video.addEventListener('error', failed, { once: true });
      video.load();
    });
  }
  if (video.closest?.('[hidden]') || (typeof document !== 'undefined' && document.hidden)) return false;
  video.currentTime = Math.min(seconds, Math.max(0, video.duration - .1));
  try { await video.play(); }
  catch (error) {
    // A pause, navigation, or new load can cancel playback while buffering.
    // That is an interrupted request, not a failed media file.
    if (error?.name === 'AbortError') return false;
    throw error;
  }
  return true;
}
export function pauseHiddenVideos(root = document) {
  root.querySelectorAll('.walkthrough video').forEach(video => {
    if (video.closest('[hidden]') || document.hidden) video.pause();
  });
}
export function initializeWalkthroughs(root = document) {
  root.querySelectorAll('.walkthrough').forEach(section => {
    const video = section.querySelector('video');
    const error = section.querySelector('.walkthrough-error');
    const buttons = [...section.querySelectorAll('[data-video-seek]')];
    const chapters = buttons.map(button => ({ start: Number(button.dataset.videoSeek) }));
    let pending = false;
    buttons.forEach(button => button.addEventListener('click', async () => {
      if (pending) return;
      pending = true;
      error.hidden = true;
      section.setAttribute('aria-busy', 'true');
      try {
        if (await seekToChapter(video, Number(button.dataset.videoSeek))) {
          video.scrollIntoView({ block: 'center', behavior: 'instant' });
          video.focus({ preventScroll: true });
        }
      } catch { error.hidden = false; }
      finally { pending = false; section.removeAttribute('aria-busy'); }
    }));
    video.addEventListener('timeupdate', () => {
      const current = currentChapter(chapters, video.currentTime);
      buttons.forEach((button, i) => button.setAttribute('aria-current', String(i === current)));
    });
    video.addEventListener('error', () => { error.hidden = false; });
    video.addEventListener('playing', () => { error.hidden = true; });
    video.addEventListener('play', () => root.querySelectorAll('.walkthrough video').forEach(other => { if (other !== video) other.pause(); }));
  });
  document.addEventListener('visibilitychange', () => pauseHiddenVideos(root));
  // Account sign-in and course navigation hide ancestor containers. Stop their audio too.
  const observer = new MutationObserver(() => pauseHiddenVideos(root));
  observer.observe(document.body, { attributes: true, attributeFilter: ['hidden'], subtree: true });
  return observer;
}
if (typeof document !== 'undefined') initializeWalkthroughs();
