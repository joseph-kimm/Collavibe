# Workspace simplification, December 5

## Design decision
Visual thesis: a clear slate-and-white working canvas, deep green project identity, blue session records, and warm contributor markers. The tree is the main surface, with strong text contrast and a consistent Inter type scale.

Content plan: one primary row for the project, Tree, Work, Sessions, Tickets and Meetings. Repository details, project access, portfolio and export live in the Project menu. Search and filters open on demand. The sidebar identifies the team and projects and can be hidden. Course navigation stays in the course.

Interaction thesis: progressive disclosure, not smaller text. View options open only when requested; changing them preserves keyboard focus. Tree controls stay next to the canvas. Zoom, scroll, pan, branch exploration and details remain available. Manual feature creation and the branches/files page are removed from the website; the agent's session workflow still creates features and supplies Git evidence.

## Ten-product reference audit
Inspected public product, curriculum and documentation pages visually in Chrome. No accounts were created or enrolled in courses. These are observations of the inspected surfaces, not claims about private dashboards.

| Product / inspected source | Useful pattern | Application / boundary |
| --- | --- | --- |
| [Khan Academy](https://www.khanacademy.org/math/algebra) | Stable left unit navigation, main area devoted to learning content | Keep project location in sidebar; avoid stacked promotional banners |
| [Coursera](https://www.coursera.org/learn/learning-how-to-learn) | Distinct course identity and content sections; supporting information below primary task | Separate project actions from primary navigation; no marketing metrics in the workspace |
| [Udemy](https://www.udemy.com/courses/development/) | Strong topic headings, recognizable labels, restrained accent colors | Clear section names and useful hierarchy; avoid catalog-card repetition in a work tool |
| [Duolingo design rationale](https://blog.duolingo.com/core-tabs-redesign/) | Consistent navigation and spacing across surfaces, expressive content color | Consistent controls with semantic node colors; no gamification added |
| [Codecademy](https://www.codecademy.com/learn/learn-html) | Numbered syllabus rows with expandable detail | Collapse settings and secondary information instead of permanently occupying rows |
| [Brilliant](https://brilliant.org/courses/) | Neutral reading surfaces, colorful content cues, grouped subjects | Let project structure and node kinds carry color, with quiet chrome |
| [edX](https://www.edx.org/learn) | Strong contrast, clear search and category navigation | Make location and navigation legible; do not copy its large marketing hero into the app |
| [freeCodeCamp](https://www.freecodecamp.org/learn/) | Compact top navigation and direct, high-contrast curriculum choices | Content should begin quickly, controls should say exactly what they do |
| [Linear](https://linear.app/docs/projects) | Slim context bar, grouped sidebar, current location clearly selected | Compact project bar and strong sidebar grouping; project actions in a menu |
| [Notion](https://www.notion.com/help) | Expandable sidebar categories, restrained separators, broad content area | Progressive disclosure and a collapsible navigation rail |

## Acceptance checks
- No manual New feature entry point or Branches & files tab.
- One primary project navigation row on desktop; narrow screens may wrap identity and scroll the same navigation row.
- Tree visible immediately, without repository/settings/filter rows above it.
- Search, filters, repository URL, invitations, agent setup and portfolio remain discoverable.
- View options and project menu support keyboard, outside click and Escape dismissal.
- Existing session links, comments, recorded commit links, project switching and permission rules remain intact.
- Test desktop and phone widths, collapse/focus modes, tree pan/zoom, primary views, and live deployment.
