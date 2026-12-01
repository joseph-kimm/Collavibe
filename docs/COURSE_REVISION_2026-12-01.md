# Eight-session curriculum revision

This release replaces the earlier five-meeting teaching edition with the current eight-session Vibecode 101 design. The source of truth is the collaborators' latest Paper Draft and confirmed planning decisions, read together with the session draft, weekly reflections and project discussions. Older brainstorming is not treated as a new requirement.

## Plan preserved

| Session | Confirmed structure |
| --- | --- |
| 1 | Introduction, agent setup, simple GitHub/version history and Vercel deployment; solo static personal portfolio between meetings. |
| 2 | Frontend/backend/API architecture; randomly assigned pairs or trios combine two APIs, without Collavibe. |
| 3 | Debrief coordination before introducing Collavibe; databases and architecture; new random groups build a database app with Collavibe. |
| 4 | AI inside applications, API keys and security; new random groups build an AI app; introduce the final project at the end. |
| 5 | Form self-selected final teams of about four; investigate an existing application as homework and begin building. |
| 6 | Every team presents its existing-app analysis and progress; current AI developments and build time. |
| 7 | Progress, current AI developments, building and testing. |
| 8 | Every final team presents its project; reflection and portfolio. |

The course is for 20–24 adults with varied backgrounds and little or no programming experience. Coding agents implement; learners make and explain product decisions. Short-project presentations are voluntary. The intake supports relevant teaching, not group allocation. Forum participation is expected without a penalty or reply quota. The portfolio contains five projects, with a separate planning brief supporting the final project.

## Explicit authoring choices, not additional agreed requirements

- Minute-by-minute agendas, preparation estimates, sample apps and evidence checks are suggested teaching material.
- Exact cohort dates and submission deadlines remain unset. Organizers can save eight dates and optional deadlines. Old five-date schedules remain available for review but are not presented as complete eight-session calendars.
- Supabase, Firestore and SQLite are alternatives. A common instructor-provided dataset and technical depth remain open decisions.
- The final project does not require every prior technology. Scope follows the team's intended users and purpose.
- Sponsored agent access remains an intended arrangement requiring organizer confirmation.
- Learning journals are written by learners. Agent handoffs do not replace personal reflection, measure effort, or automatically expose full chats.

## Resources and examples

The course includes the public-apis directory, provider documentation, short video excerpts with reading alternatives, API-pair options, database comparisons and a server-side model API reference. All 28 catalog URLs returned HTTP 200 during this release check; that does not establish unlimited/free access or complete integration compatibility.

Shayan Ahmad, Ian Chen and Jessica Yu's Weather-Mood-TaylorSwift-Playlist repository is linked as an existing notebook example. Its README and file listing were verified. No live deployment or current end-to-end Spotify operation is claimed. The course points learners to current Spotify restrictions rather than treating historical notebook setup as current instructions.

## Product changes and validation

- Eight navigable session guides, six assignment briefs, five portfolio slots, searchable resources, templates, database comparison and an accurate start/build/sync explanation.
- Handbook Markdown, 47-page PDF, individual briefs and downloadable ZIP generated from the same curriculum data.
- Schedule validation covers all eight dates, daylight saving time, explicit deadlines, legacy schedule handling and calendar exports. Private assignment submission and portfolio publishing preserve existing access controls.
- Typecheck and all 190 automated checks across 29 test files passed, including the five-project portfolio regression test.
- Browser checks confirmed desktop/mobile readability, inline sign-in without leaving the course, eight-date weekly filling, optional deadline saving, and a private draft for the AI assignment using disposable local QA data.
- The PDF cover, setup, AI lesson, database assignment and final resource page were rendered and inspected. Resource availability and a visually inspected PDF are not a classroom efficacy study.

## Actual Collavibe handoff

This work uses the hosted MCP's start/choose/sync workflow, not seeded demo records. The chat's existing connection is bound to the papi team; a separately signed-in website account does not change that binding. The final handoff carries a sanitized agent-authored summary and the exact Git range from the session's starting commit. The live project tree and saved handoff are the evidence of the integration; static curriculum text is not.
