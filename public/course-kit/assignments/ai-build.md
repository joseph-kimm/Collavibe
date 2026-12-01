# Assignment 4: Put an AI feature inside your app

New random group of 2–3 · with Collavibe

Due: Prepare for Session 5; submission deadline set by organizer.

## Purpose

Distinguish using AI to build software from building software that calls AI.

Make a small app with an AI feature, such as a chatbot for a specific purpose. Choose what the model should help with and how the person will evaluate its output. Use instructor-approved access and keep the server key private.

## What to do

1. Choose a narrow user task and describe the model’s role.
2. Sketch user input → app backend → model API → output. Keep server credentials outside the browser and repository.
3. Ask your coding agent to implement a small interaction using the course-approved provider.
4. Test a normal input, an ambiguous input and a failed request. Compare the output to your intended behavior.
5. Review a decision the agent proposed. Keep, change or reject it with a reason.
6. Sync your Collavibe handoff and add the project to your portfolio.

## What to bring or share

- A demonstrated AI interaction or a clearly explained blocked integration with next steps.
- A plain-language architecture sketch and the model’s intended limits.
- Examples of checked outputs, a failure case and a shared handoff.

## Suggested checks

- The AI feature serves a specific user purpose.
- You can distinguish the coding agent from the model inside the app.
- You evaluated output instead of treating it as automatically correct.
- Secrets and failed requests are handled deliberately.

## Boundaries

- Do not upload sensitive information or build a high-stakes advice tool for this exercise.
- API access and usage limits must be confirmed; a chat subscription is not evidence that a particular API call is available.
- If you demonstrate fixtures while blocked, label them and arrange the live integration check with the instructor.
- Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.
- The checks below are guidance for explaining your work, not a points rubric or an added workload quota.

## Presentation

Volunteers share before team formation in Session 5.

## Optional extension

Compare two approaches to the same task using your own test cases; do not add a provider just for variety.

## Resources

- [Make a first model API request](https://developers.openai.com/api/docs/quickstart) — Session 4 reference, not a coding exercise to memorize. Identify the server-side request, input and model output. Use instructor-approved access; confirm current API credits and usage limits separately from chat access.
- [Environment variables](https://vercel.com/docs/environment-variables) — Keep server credentials outside Git and browser code. Environment changes require a new deployment. A publishable client identifier and a server secret have different permissions.
- [Connect your agent to Collavibe](https://collavibe.vercel.app/) — From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.
