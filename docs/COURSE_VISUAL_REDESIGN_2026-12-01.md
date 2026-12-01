# Student course website, December 1, 2026

The user requested a visual course website instead of one long teaching-plan page. The agreed eight-session curriculum, assignment requirements and existing account data are unchanged.

## What changed

- A concise course home with the course progression and eight linked sessions.
- One visible session or reference view at a time, with a session selector, active sidebar, previous/next navigation, mobile menu and Course home links.
- Four expandable sections per session: Before class, In class, Your project, Resources.
- Student-facing class activities replace minute-by-minute facilitation instructions. Timing and instructor notes remain in the separate Teaching guide and downloadable handbook.
- Eight interactive, keyboard-operable concept diagrams. The API, database and model-request examples are explanatory illustrations, not live service calls. API sample output is explicitly labeled.
- Click-to-load CS50 video players for HTTP and databases, with source-page and transcript alternatives. Only the public `/course` response permits the specific privacy-enhanced YouTube embed origin. Other page frame policies remain closed. Leaving a lesson removes its player, stopping hidden playback.
- Search plus Watch, Read/reference and Try/explore filters in the resource library.
- Existing fragment URLs still work, including nested lesson sections and assignment briefs. Forms remain mounted across navigation, preserving unsaved text.

## Video sources verified

- HTTP: https://cs50.harvard.edu/x/shorts/http/ links the video `4axL8Gfw2nI`.
- SQL introduction: https://cs50.harvard.edu/sql/weeks/0/ links `vHYeChEf2lA`. The player limits the suggested excerpt to the first ten minutes.
- Existing Microsoft Learn and GitHub videos remain linked resources; they are not represented as new embedded or self-authored videos.

## Validation

- TypeScript check and full suite: 195 passing tests in 30 files, including lesson link/escaping checks and scoped frame-policy tests.
- Chrome: all eight sessions show one lesson at a time; diagrams, dropdown, section links, assignment links, browser Back and filters exercised.
- Both CS50 embeds load the correct video player; transcript and external alternatives remain visible.
- At 390px all eight lesson views have no horizontal overflow; 320px API lesson has no overflow or broken fragment links. Keyboard Enter opens a lesson section.
- Local disposable QA account: inline login, unsaved assignment text survives brief navigation and Back, then a private draft saves successfully. No QA data was added to production.
- Preview and production are checked separately before completion. Provider playback may still be subject to the viewer's network or browser restrictions; source links and transcripts remain available.

## Production cache correction

The first live visit reused an older course document even though the fresh URL showed the new deployment. The serverless `sendFile` response carried a synthetic October 2018 Last-Modified timestamp. Course HTML now uses no-store and no file-mtime validators; conditional-request regression coverage checks this explicitly. Static JS/CSS still use Vercel content-based validation.
