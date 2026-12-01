# Assignment 2: Combine two APIs in one app

Random group of 2–3 · without Collavibe

Due: Prepare for Session 3; submission deadline set by organizer.

## Purpose

Understand APIs and experience coordinating a shared build across separate coding agents.

Choose two APIs and make an app that displays their data together or lets them interact for a useful purpose. Browse the public-apis directory, then verify the providers. The weather-to-music project is one possible pattern, not the required topic.

## What to do

1. Agree a user and a purpose. Explain what each API contributes.
2. Open provider documentation and check sample data, authentication, availability, terms and limits. Choose a simpler pair if access is difficult.
3. Sketch frontend, backend and the two services. Identify where keys belong and how a response becomes something on the screen.
4. Coordinate your work through conversation and GitHub. Do this first group project without Collavibe.
5. Build one small combined result. Try an empty or failed response and see whether the app still explains what happened.
6. Keep a note about a coordination difficulty to discuss in Session 3.

## What to bring or share

- App link or honest local/fallback demonstration and repository link.
- Links to both API docs and a simple explanation or diagram of their relationship.
- One checked result, one failure or limit and a note about working together.

## Suggested checks

- Both APIs contribute to the chosen user task.
- You can identify a request and response for each service.
- Labels, units and source information make the result understandable.
- You can explain how the group coordinated and what became difficult.

## Boundaries

- Choose a topic the group cares about. No specific pair, paid service or large feature list is required.
- A saved fixture must be labeled; it does not prove the live service works.
- A key requiring secrecy belongs on the backend. Do not bypass browser security to make a request work.
- Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.
- The checks below are guidance for explaining your work, not a points rubric or an added workload quota.

## Presentation

Volunteers share in Session 3, followed by a whole-class coordination discussion.

## Optional extension

Add a useful comparison or better partial-failure handling after the main connection works.

## Resources

- [Public APIs directory](https://github.com/public-apis/public-apis) — Browse by interest. A directory listing is not a guarantee of free access, current availability, browser support, or permission to reuse data. Check the provider itself before choosing.
- [Shayan’s weather-to-playlist project](https://github.com/shayanahmad7/Weather-Mood-TaylorSwift-Playlist) — Existing notebook combining OpenWeatherMap and Spotify. Discuss the flow and weather-to-mood decision. Live hosting and current end-to-end functionality were not verified; consult current provider docs rather than copying its historical setup instructions.
- [Spotify development access and quota modes](https://developer.spotify.com/documentation/web-api/concepts/quota-modes) — Check current development restrictions before choosing the playlist route. Authorization, allowed users and endpoint availability make this more involved than a no-key API pair.
- [Weather API documentation](https://open-meteo.com/en/docs) — Use the forecast endpoint for the guided assignment. Check units, timezone, timestamps, attribution, and current non-commercial usage limits. No key is needed for this course's non-commercial example.
- [Air Quality API documentation](https://open-meteo.com/en/docs/air-quality-api) — A separate API/dataset for the same location and time. Identify the air-quality measure and its units. It is modeled data, not a personal sensor reading or medical recommendation.
- [Book metadata search](https://openlibrary.org/dev/docs/api/search) — Search works and editions with a small result limit. Missing authors or covers are normal. A book title alone is not a reliable unique identifier.
- [Project Gutenberg metadata API](https://gutendex.com/) — Use a small search result to complement Open Library. Keep separate result lists unless a match can be justified. Copyright availability varies by jurisdiction; do not promise every work is free everywhere.
- [Inspect one network request](https://developer.chrome.com/docs/devtools/network/) — Open the Network panel, trigger one search, and inspect its URL, status, and response. Stop there; the advanced performance material is optional.
