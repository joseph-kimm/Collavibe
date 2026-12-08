# Collavibe walkthrough production

Two videos are authored in `storyboard.json`: a product walkthrough and a
Vibecode 101 course overview. Each scene has a reviewed narration, a concise
overlay, and a real interface capture or a small explanatory diagram.

## Visual direction

Use the website's green and neutral palette and bundled Public Sans font. Keep the
interface central, with stable headings and a restrained camera movement.
The opening identifies the practical problem; the closing shows the next action.
No stock footage, invented interface interactions, or unsupported benefit claims.

The product film follows setup, agent connection, starting work, features,
session handoffs, the tree, tickets, meetings, reflection, and public sharing.
The course film follows the existing eight-session curriculum, without inventing
dates or presenting the university assignment's duration as a course requirement.

## Source and privacy boundaries

- Capture a separate local fixture, never a real team's private records.
- `seed-fixture.ts` creates explicitly fictional collaborators and project data.
- Fictional repository names and commits are illustrative. Do not follow them or
  describe them as real GitHub activity.
- The persistent product footer identifies the fictional workspace. Narration
  also identifies it at the start.
- Agent handoffs are agent-authored summaries, not automatic access to all chats.
  Syncing does not commit or push. A feature may span multiple sessions.
- Recording/transcription is conditional on consent and configured service.
  Speaker labels are not voice isolation.
- The public portfolio is a deliberate publishing action with reflection consent.
- The original voice reference, credentials, raw narration, ASR caches, and all
  intermediate renders stay in ignored `output/demo-production-v2/`.
- Only the final approved MP4s, posters, VTTs, and chapter manifests go into
  `public/media/demos/`. The players disclose AI voice narration with permission.

## Build order

1. Verify source screens and script against current product behavior.
2. Generate the two full narrations using Shayan's authorized Inworld clone.
   Ask for a warm, slightly deeper register and brisk conversational delivery.
   Preserve the original clone and source audio. Do not modify another project.
3. Check the generated audio for missing passages or spoken delivery instructions.
   Normalize loudness and make any conservative pitch adjustment before alignment.
4. Run `align.py product PATH` and `align.py course PATH` with a Python environment
   containing Whisper and Torch. It matches local ASR timestamps to the reviewed
   script and rejects low-confidence alignment. Inspect unmatched phrases too.
5. Run `render.py both --preview` with Pillow/fonttools installed; inspect every
   keyframe. Then run `render.py both` to encode H.264/AAC with fast-start MP4.
6. Copy the course media into the separate Vibecode 101 repository. Run
   `integrate.py --kind product` for this site and
   `integrate.py --kind course --public-dir ../vibecode101/public` for the course.
   Each command changes only its own player, disclosure, chapters and transcript.
   Media versions are immutable; use `--version vN` for a later release.
7. Run `npm run check`. Verify desktop and mobile playback, caption loading,
   chapter seeking from an unloaded player, keyboard access, direct downloads,
   navigation hiding/pausing, and no autoplay.
8. Deploy and verify media bypass the serverless function: HTTP 200 for assets,
   HTTP 206 for byte ranges, matching files, and live playback on both homepages.

FFmpeg and ffprobe must be on PATH. Font conversion uses the site's own bundled
Public Sans variable font. Captions use measured speech timing, not estimated words per
minute. Keep the renderer's source and output paths private until final review.

## Release discipline

Do not publish placeholder speech under Shayan's name. Do not publish a player
until its MP4, poster, captions, and manifest all exist and agree. Media filenames
are versioned because they use immutable cache headers; a later replacement must
use a new version and update the player references.

## December 2026 standalone walkthroughs

Version 2 uses new captures of the current interfaces, not the previous recording.
The product has 12 chapters; the course has 11, including enrollment, assignment
teams, submissions, instructor feedback and community pages. Fictional local
workspace data and a clearly labeled synthetic course cohort are used throughout.
The private course fixture stays in `vibecode101/.data/`; no credentials or
private learner records are published. The final files live only in their
respective repositories.
