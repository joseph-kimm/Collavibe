import { describe, it, expect } from 'vitest';
import { course } from '../src/course-content.js';
// Browser renderer is deliberately dependency-free and shared with this test.
// @ts-expect-error browser module has no declaration file
import { renderLessons, lessonVideos } from '../public/course-lessons.js';

describe('student lesson views', () => {
  it('keeps each agreed session and its old section links without exposing timed agendas', () => {
    const html = renderLessons(course);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const session of course.sessions) {
      expect(ids).toContain(`session-${session.number}`);
      for (const part of ['prepare', 'class', 'project', 'resources']) expect(ids).toContain(`session-${session.number}-${part}`);
      for (const assignment of session.assignmentIds) expect(html).toContain(`href="#assignment-${assignment}"`);
      expect(html).toContain(session.outcome.replaceAll('&', '&amp;'));
    }
    expect(html).not.toContain('120 minutes');
    expect(html).not.toContain('agenda-time');
    expect(html.match(/class="lesson-page"/g)).toHaveLength(8);
    expect(html.match(/aria-live="polite"/g)).toHaveLength(8);
  });
  it('defers video loading and retains source and transcript alternatives', () => {
    const html = renderLessons(course);
    expect(html).not.toContain('<iframe');
    for (const id of Object.keys(lessonVideos)) {
      const resource = course.resources.find(row => row.id === id)!;
      expect(html).toContain(`data-load-video="${id}"`);
      expect(html).toContain(resource.url);
      expect(html).toContain(resource.transcriptUrl);
      expect(lessonVideos[id].id).toMatch(/^[A-Za-z0-9_-]{11}$/);
    }
  });
  it('escapes authored content before placing it in HTML', () => {
    const unsafe = { ...course, sessions: course.sessions.map(s => ({ ...s, title: '<img src=x onerror=alert(1)>', outcome: '<script>bad()</script>' })) };
    const html = renderLessons(unsafe);
    expect(html).not.toContain('<script>bad()');
    expect(html).not.toContain('<img src=x');
    expect(html).toContain('&lt;script&gt;bad()&lt;/script&gt;');
  });
});
