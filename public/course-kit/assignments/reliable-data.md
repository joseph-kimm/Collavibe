# Assignment 3: Build an app that remembers

New random group of 2–3 · with Collavibe

Due: Prepare for Session 4; submission deadline set by organizer.

## Purpose

Understand stored data and use shared context to coordinate a database app.

Build any small app that uses a database. Choose a few fields and one save/read flow before adding complexity. See the database comparison for options. A common instructor-provided dataset is not yet decided.

## What to do

1. Decide what the app needs to remember and who should see or change it.
2. Choose a database option with the instructor. Sketch a table or document and its place in the app.
3. Create or join the project team and connect each person’s agent. Start a Collavibe session before building.
4. Save and retrieve a few fictional records. Reload or reopen the app and inspect the stored result.
5. Use a guided query or dashboard view to explain what happened. Investigate an access rule where your app needs one.
6. Sync the session, read a teammate’s handoff and write your own learning note.

## What to bring or share

- App demonstration and database/model choice.
- A data sketch and evidence that a record was saved and retrieved.
- A Collavibe handoff and a short explanation of how it helped the group continue.

## Suggested checks

- The database model fits the information being stored.
- The save/read claim matches what you tested.
- You can trace the record from screen to storage and back.
- A teammate can understand the saved handoff.

## Boundaries

- A full login system, advanced SQL and the optional policy lab are not required for every app.
- A browser simulation or localStorage-only page is preparation, not a completed database integration.
- If you use SQLite locally, describe it as local. Do not claim a deployed frontend makes its file shared cloud storage.
- Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.
- The checks below are guidance for explaining your work, not a points rubric or an added workload quota.

## Presentation

Volunteers show their database app at the start of Session 4.

## Optional extension

Add editing or deletion, then check the same data and access assumptions.

## Resources

- [What a database stores](https://cs50.harvard.edu/sql/weeks/0/) — Watch only the first ten minutes of Querying, or read the opening transcript. Focus on tables, rows, columns, and questions a database can answer. The rest of the lecture is optional.
- [Supabase database overview](https://supabase.com/docs/guides/database/overview) — Find tables, data, and the security guidance. Treat the dashboard as a way to inspect your data model, not proof that access is restricted correctly.
- [Firestore: create, save and read documents](https://firebase.google.com/docs/firestore/quickstart) — Database option for Session 3. Read the overview, then follow one add/read example with your agent. Explain collections and documents. Configure appropriate rules before sharing; test mode is permissive.
- [When SQLite is appropriate](https://sqlite.org/whentouse.html) — Read the opening comparison with client/server databases. A local file is useful for a local prototype; it is not automatically shared cloud storage.
- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) — Read the introductory explanation and own-row policy examples with your agent. Policies belong in the database, not just in hidden buttons. Never expose service-role or secret keys in a browser.
- [Connect your agent to Collavibe](https://collavibe.vercel.app/) — From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.
