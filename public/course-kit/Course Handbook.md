# Vibecode 101

Build an app with AI. Learn to explain the choices you made.

Teaching edition 2.0. Each resource lists its own check date. Dates below are relative until the organizer configures a cohort. This plan has not yet been validated through a classroom pilot.

An eight-week, in-person workshop for adults with an app idea and little or no programming experience. Build a personal portfolio, make three apps in rotating small groups, then develop and present a final team project. The agent writes code; you decide what to build and learn enough to evaluate it.

Eight weekly two-hour meetings: 16 class hours, plus preparation and project work between sessions. Bring a computer and internet access. The course design includes sponsored coding-agent access; the organizer must confirm the actual arrangement before enrollment.

Adults 18+ from varied backgrounds, comfortable describing an idea in English. No programming prerequisite. The planned cohort has 20–24 learners. Small projects use new randomly assigned pairs or trios; final teams are self-selected, usually about four people.

## Schedule and deadlines

Follow the eight-session sequence below. Cohort dates and submission deadlines are not yet set. The organizer can enter eight real dates and optional assignment deadlines in Your course. Timing within each class and preparation budgets are suggested teaching guides, not additional requirements agreed by the authors.

---

## Learning outcomes

- Build with confidence: turn an idea you care about into a working application by directing an AI coding agent.
- Understand your application: explain its main parts well enough to evaluate the agent’s work and stay in charge of decisions.
- Design deliberately: choose the intended users, problem, features and interactions instead of accepting the agent’s first proposal.
- Collaborate: divide work, maintain a shared understanding and integrate contributions into one product.
- Communicate: explain and justify your choices to teammates, users and other audiences.

---

## Tools and setup

- One coding agent: Use the coding agent arranged by the course. Codex is the reference example; another capable coding agent can work. Learn to give context, inspect its plan and check the result.
- GitHub: Think of it as version history for code. The agent saves checkpoints and helps integrate work; advanced Git commands are not a learning prerequisite.
- Vercel: The standard deployment route from Session 1. Let the agent handle deployment, then open and test the resulting website yourself.
- Public APIs: In Session 2, choose two services around your interests. Read each provider’s documentation before relying on a directory entry.
- A database: In Session 3, choose an appropriate store for a small app. Supabase, Firestore and SQLite are options, not three tools you must learn.
- Collavibe, from Session 3: Connect the project team and repository. Begin a work session in your agent, build normally, then ask the agent to sync a factual handoff.

- Complete the private intake about your experience, interests, goals and support needs. Instructors use it to choose relevant examples and support; small-project groups are still random.
- Bring an app you like and an idea you care about. Bring a résumé or a short biography for your portfolio, with private contact details removed.
- Confirm computer, browser, coding-agent, GitHub and Vercel access with the organizer. Ask for setup help before class if needed; never share account passwords.
- Use a dedicated project folder. Keep private files and credentials out of prompts, repositories and demonstrations.
- Choose text or video preparation according to what helps you learn. The short excerpts below are enough; entire documentation sites are not homework.

---

## Working agreements

### Using AI

Use the agent for implementation, explanations, and test ideas. You choose the scope, confirm consequential actions, inspect results, and write your reflection. State which help you used. An AI draft does not establish understanding or successful testing.

### Privacy and security

Use fake data, restrict access, and keep server secrets off the client and out of Git. If a credential is exposed, stop using it, notify the organizer, and revoke/rotate it with the account owner. Deleting one screenshot does not revoke a key.

### Participation and absence

Use a spoken, written, diagram, or demo role to explain your thinking. If you miss class, use its activity brief and arrange a short partner/organizer walkthrough. Agree a revised deadline; never fabricate attendance or peer feedback.

### Sharing

The showcase can stay within the class. Get agreement before recording, inviting an external audience, publishing a story, or sharing someone else's work. Public portfolios require an explicit preview and publication decision.

### Feedback, not contribution scores

Use demonstrations, explanations, peer conversations and the suggested checks in each brief to understand progress. Collavibe does not grade effort. There is no required number of commits, prompts, hours logged or forum replies.

### Tool access and costs

The planned course sponsors coding-agent access. Instructors confirm API credits, provider accounts and hosting arrangements before teaching. Do not assume a chat subscription includes API usage; use the approved course arrangement and a labeled fallback if access fails.

---

## Feedback

- **Keep revising:** An important criterion lacks evidence or the main task fails. Name the missing test/decision and agree a manageable revision.
- **Ready:** The task and required evidence are present, limits are honest, and the learner can explain a key decision. Optional features are not required.
- **Extend if useful:** The core is ready. Improve accessibility or investigate a deeper trade-off without expanding everyone else's workload.

---

## Cohort participation and project portfolios

Post about your own building experience: what you built, what you learned, advice for another builder, or what you are stuck on. Posts are expected as practice in communicating, with no penalty or required number of replies. Respond when you have a useful experience or question to add.

- Session 1: begin your personal portfolio website. Explain who it represents and one design choice.
- Session 2: add the two-API group project and your role; note what was difficult about coordinating separate agents.
- Session 3: add the database app. Compare what the map and handoff made easier, and what still needed a conversation.
- Session 4: add the AI app. Explain a model limitation and a decision your group kept for itself.
- Sessions 5–7: share final-project decisions, progress and requests for feedback. Compare tools using your own results and context.
- Session 8: add the final team project and describe your contribution. Choose what to share beyond the cohort.

Keep a portfolio covering all five projects: one solo portfolio build, three small-group apps and the final team app. Explain the problem, tools, choices and evidence in writing, diagrams or captioned video. Small-project presentations are voluntary; every final team presents. LinkedIn posts and public stories are encouraged options, not required publications.

---

## Session 1: Start with your own portfolio

Outcome: A first website you can direct, explain and share.

Solo project

### Concepts

- Giving an agent context
- Plans, computer use and skills
- GitHub checkpoints
- Vercel deployment

Flow: Your context → Agent + your choices → Portfolio files → Live website

### Instructor demonstration

Use an instructor’s own résumé or interests to create a page live. Keep the first imperfect version visible long enough to discuss what you would change. Show a real saved checkpoint and deployment, not a pre-made result described as live.

### Before class (suggested preparation)

- 10 minutes: Bring a short biography or résumé with private details removed. Choose two things you want someone to learn about you.
- 10 minutes: [How a coding agent works](https://learn.microsoft.com/en-us/shows/visual-studio-code/ask-edit-and-agent-in-depth-overview-of-github-copilot-chat-modes). Watch the specified agent demonstration or use the text alternative. Notice when the person gives direction and checks a result.
- 10 minutes: [Set up Codex](https://learn.chatgpt.com/docs/quickstart). Confirm the course agent is ready with instructor help. You do not need to complete a coding tutorial.

### Suggested class flow: 120 minutes

- **0–25 min: Introductions and interests.** Introduce yourself, an app you like and something you want to build. Instructors use these examples throughout the course. Output: A purpose for learning.
- **25–50 min: Instructor builds a portfolio.** Start from personal context. Show the prompt, plan, first result and a revision. Explain computer use and skills when they arise; show the limits of permissions. Output: A visible example of directing an agent.
- **50–65 min: Save and publish.** Explain GitHub as version history and Vercel as the standard hosting route. The agent handles the commands; learners identify the saved checkpoint and live URL. Output: An understandable save-and-deploy cycle.
- **65–75 min: Break.** Resolve account/setup problems with support. Output: Time away from the screen.
- **75–105 min: Plan and try your page.** Choose what to show and sketch a layout. Ask the agent for a first version, then compare it with your intention. Instructors circulate. Output: A brief and a starting page.
- **105–120 min: Explain a choice and launch the assignment.** Invite a few examples. Preview APIs, databases, AI integration and security as concepts to come. Output: A clear at-home portfolio task.

### Activity

Build a static personal portfolio at home. Use your own interests, experience and work rather than a fictional business. Decide what visitors should notice first. The first version does not need a backend, login, database or chatbot.

Possible examples:
- A student’s project portfolio
- A community organizer’s interests and activities
- A small-business owner’s background and selected work

### Discussion

- What context helped the agent represent you accurately?
- Which design choice was yours, and which did the agent make without asking?

### Exit check

Point to the project folder, saved checkpoint and preview or live page. Explain one change you asked for and why.

### Between classes

Finish the personal portfolio and add a short account of a choice you made. Bring it to Session 2; learners may volunteer to present. Share a firsthand experience on the cohort forum.

### Facilitator note

Give introductions real time. Do not turn setup into a Git lecture. Model a mistake and how you inspect it. Offer plain-language explanations and targeted support; sponsorship arrangements must be confirmed before learners need access.

### Theory connections

- Constructionism: Build meaningful, shareable artifacts. Learners make and explain design choices while the agent handles implementation. A working AI-generated artifact alone is not evidence of learning.
- Andragogy: Use adult learners’ goals and experience to choose relevant examples. Ask why a concept matters for their own app and offer targeted help as they build.
- Funds of identity: The first portfolio expresses the learner’s interests, experiences and aspirations. Later project choices can grow from those interests.
- Human in the loop: Keep goal-setting, product choices and evaluation with learners. Ask what they delegated and what they can now explain, rather than inferring understanding from output quality.

### Session resources

- [How a coding agent works](https://learn.microsoft.com/en-us/shows/visual-studio-code/ask-edit-and-agent-in-depth-overview-of-github-copilot-chat-modes): Watch 31:30–41:50 for an agent demonstration. The interface is Copilot; our workflow also works with other coding agents. You do not need a Copilot subscription to watch.
- [Set up Codex](https://learn.chatgpt.com/docs/quickstart): Follow the official setup for your device. For development, choose Codex and a project folder. Use the agent your organizer has arranged; account access and limits depend on the plan.
- [Git and GitHub in a visual editor](https://github.blog/developer-skills/github/github-for-beginners-getting-started-with-git-and-github-in-vs-code/): Use the official article and linked video. Concentrate on repositories, commits, branches, and publishing changes. The MCP extension portion is optional; your agent can run the Git commands.
- [Deploying to Vercel](https://vercel.com/docs/deployments): Understand preview versus production, then test the URL on another device. Check account eligibility and current limits; the course does not require buying a plan.

---

## Session 2: Connect two APIs

Outcome: One app that uses two services for a coherent purpose.

Random pairs or trios · no Collavibe yet

### Concepts

- Frontend and backend
- Internal and external APIs
- Requests, responses and JSON
- API keys

Flow: User action → Your app → API A + API B → A combined result

### Instructor demonstration

Show city → weather → a chosen mood rule → music. Ask who decided the mood rule. For a simpler live route, show two Open-Meteo datasets in the existing starter and switch one to a simulated failure.

### Before class (suggested preparation)

- 10 minutes: [HTTP: requests and responses](https://cs50.harvard.edu/x/shorts/http/). Watch or read the HTTP explanation. Focus on a request, response and status, not memorizing protocol details.
- 10 minutes: [Public APIs directory](https://github.com/public-apis/public-apis). Browse categories related to your interests. Bring two possible APIs and open their provider documentation.
- 5 minutes: Have your portfolio ready if you would like to volunteer for a short demonstration.

### Suggested class flow: 120 minutes

- **0–15 min: Portfolio sharing.** Invite volunteers and an instructor to show their own portfolios, including one decision or revision. Output: Different ways to solve the same assignment.
- **15–35 min: Sketch the big picture.** Draw browser/frontend, backend and an external service. Explain that an API can connect your frontend to your backend as well as your app to another service. Output: A shared request-to-screen sketch.
- **35–55 min: See two services working together.** Walk through the weather/music example or the no-key weather/air starter. Inspect one returned field and show how the screen uses it. Explain where any key belongs. Output: A concrete two-API example.
- **55–65 min: Break.** Ask for help checking provider access. Output: Time to reset.
- **65–105 min: Choose a pair and start the group app.** Randomly form groups of 2–3. Choose a user and two APIs, sketch their relationship and start building. Coordinate using ordinary conversation and GitHub, without Collavibe. Output: A shared idea and first requests.
- **105–120 min: Compare results and name coordination questions.** Explain what each service contributes. Note where separate agents or unclear ownership caused confusion. Output: A plan for the at-home group build.

### Activity

Connect two APIs in your app and display their data together or let one result affect how the other is used. Your group chooses the topic. A weather result shaping a music selection is one example; a city view combining weather and air conditions is another.

Possible examples:
- Weather-informed music selection
- Weather and air conditions for one city
- Book discovery using Open Library and Gutendex

### Discussion

- Why do these two services belong in this app?
- Where does the information travel, and what happens if one response is missing?
- How did you know what your teammate and their agent had changed?

### Exit check

Trace one real or clearly labeled sample response to the screen. Explain the purpose of both APIs and one coordination issue to revisit.

### Between classes

Complete the two-API app with your current group. Record what coordination was like without Collavibe. Small-project demonstrations in Session 3 are voluntary.

### Facilitator note

Do not introduce Collavibe during this project. Let groups experience ordinary coordination and debrief actual difficulties rather than manufacture failure. The depth of manual requests is adjustable: one guided request or a narrated demo is enough to discuss the response.

### Theory connections

- Constructionism: Build meaningful, shareable artifacts. Learners make and explain design choices while the agent handles implementation. A working AI-generated artifact alone is not evidence of learning.
- Human in the loop: Keep goal-setting, product choices and evaluation with learners. Ask what they delegated and what they can now explain, rather than inferring understanding from output quality.
- Social capital and professional learning networks: Rotating groups, instructor builds, the experience forum and later AI updates help learners find people and expertise they can return to.

### Session resources

- [Public APIs directory](https://github.com/public-apis/public-apis): Browse by interest. A directory listing is not a guarantee of free access, current availability, browser support, or permission to reuse data. Check the provider itself before choosing.
- [The browser, server, and database](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview): Read the client/server explanation and request-response examples. Sketch the route one click in your app takes. Skip framework-specific details on a first pass.
- [HTTP: requests and responses](https://cs50.harvard.edu/x/shorts/http/): Watch the HTTP short, or read its transcript. Focus on requests, responses, and status codes; memorizing protocol details is unnecessary.
- [Inspect one network request](https://developer.chrome.com/docs/devtools/network/): Open the Network panel, trigger one search, and inspect its URL, status, and response. Stop there; the advanced performance material is optional.
- [Shayan’s weather-to-playlist project](https://github.com/shayanahmad7/Weather-Mood-TaylorSwift-Playlist): Existing notebook combining OpenWeatherMap and Spotify. Discuss the flow and weather-to-mood decision. Live hosting and current end-to-end functionality were not verified; consult current provider docs rather than copying its historical setup instructions.
- [Weather API documentation](https://open-meteo.com/en/docs): Use the forecast endpoint for the guided assignment. Check units, timezone, timestamps, attribution, and current non-commercial usage limits. No key is needed for this course's non-commercial example.
- [Air Quality API documentation](https://open-meteo.com/en/docs/air-quality-api): A separate API/dataset for the same location and time. Identify the air-quality measure and its units. It is modeled data, not a personal sensor reading or medical recommendation.
- [Book metadata search](https://openlibrary.org/dev/docs/api/search): Search works and editions with a small result limit. Missing authors or covers are normal. A book title alone is not a reliable unique identifier.
- [Project Gutenberg metadata API](https://gutendex.com/): Use a small search result to complement Open Library. Keep separate result lists unless a match can be justified. Copyright availability varies by jurisdiction; do not promise every work is free everywhere.

---

## Session 3: Store data and build together

Outcome: A database-backed app and a first useful Collavibe handoff.

New random pairs or trios · Collavibe starts

### Concepts

- Tables or documents
- Saving and retrieving records
- Frontend/backend/database connections
- Shared context and handoffs

Flow: Screen action → Backend / data API → Database → Saved result after reload

### Instructor demonstration

Save a fictional reading-list item, reload, then find the record in the database. In a separate coding session, show how a teammate uses a handoff to understand the change. Explain the difference between local storage, a database and a simulation.

### Before class (suggested preparation)

- 10 minutes: [What a database stores](https://cs50.harvard.edu/sql/weeks/0/). Watch the first ten minutes or read the opening transcript. Look for tables, rows, columns and questions stored data can answer.
- 10 minutes: Bring your two-API result and one concrete coordination problem: a lost decision, overlapping change or missing context.
- 5 minutes: [Supabase database overview](https://supabase.com/docs/guides/database/overview). Look at the database overview. Choose a small type of information your next app might save.

### Suggested class flow: 120 minutes

- **0–20 min: Share builds and discuss collaboration.** Invite small-project volunteers. Ask what actually became difficult when each person used their own agent. Gather the class’s examples before showing a new tool. Output: Problems named by learners.
- **20–40 min: Introduce Collavibe in response.** Show the shared project map, session handoff, personal journal with replies and human-reviewed tickets. Demonstrate a start and sync in an agent. Output: A tool connected to an experienced need.
- **40–60 min: Follow a saved record.** Draw a database into the architecture. Save, read and edit one fictional record. Inspect it in the database view and after a reload. Output: An explanation of persistence.
- **60–70 min: Break.** Help groups confirm their own account access. Output: Time to reset.
- **70–105 min: New groups, new database app.** Randomly regroup. Choose a database option and a small app, sketch the data and begin with Collavibe. Instructors support a guided query or demonstration according to learner needs. Output: A first persistent feature and shared context.
- **105–120 min: Sync and read a handoff.** Ask the agent to summarize actual changes and checks. A teammate reads the entry and says what they could do next. Output: A handoff someone else can use.

### Activity

Build any small app that uses a real database. Start with a few fictional records and one save/read flow. Supabase, Firestore and SQLite are options below. Whether instructors supply a shared dataset is still open; use a tiny self-created dataset unless a course dataset is provided.

Possible examples:
- A shared reading list
- A small event sign-up list with fictional attendees
- An inventory of borrowed items

### Discussion

- What must remain when the page closes?
- Who should be able to read or change this information?
- What did the handoff explain that a commit title did not?

### Exit check

Show a saved record and explain where it lives. Open the Collavibe session entry and check that its summary matches what happened.

### Between classes

Complete the database app in the new group. Use Collavibe for work sessions and add your own short learning note. Prepare to explain the data flow and one access decision.

### Facilitator note

Keep implementation details proportionate. Do not make a full authentication system or advanced SQL a surprise requirement. Discuss access rules when relevant; the existing SQL policy lab is optional deeper practice, not a replacement for a database app.

### Theory connections

- Activity theory: Session 2 exposes coordination problems before Session 3 introduces a new tool. Discuss how Collavibe changes communication and division of work. This is a limited design connection, not a claim that an eight-week course reproduces a full expansive-learning intervention.
- Computer-supported collaborative learning: Maps, handoffs, journals with replies and human-reviewed tickets support a shared understanding. Teams still need to talk about their decisions; a tool alone does not establish collaboration.
- Human in the loop: Keep goal-setting, product choices and evaluation with learners. Ask what they delegated and what they can now explain, rather than inferring understanding from output quality.

### Session resources

- [What a database stores](https://cs50.harvard.edu/sql/weeks/0/): Watch only the first ten minutes of Querying, or read the opening transcript. Focus on tables, rows, columns, and questions a database can answer. The rest of the lecture is optional.
- [Supabase database overview](https://supabase.com/docs/guides/database/overview): Find tables, data, and the security guidance. Treat the dashboard as a way to inspect your data model, not proof that access is restricted correctly.
- [Firestore: create, save and read documents](https://firebase.google.com/docs/firestore/quickstart): Database option for Session 3. Read the overview, then follow one add/read example with your agent. Explain collections and documents. Configure appropriate rules before sharing; test mode is permissive.
- [When SQLite is appropriate](https://sqlite.org/whentouse.html): Read the opening comparison with client/server databases. A local file is useful for a local prototype; it is not automatically shared cloud storage.
- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security): Read the introductory explanation and own-row policy examples with your agent. Policies belong in the database, not just in hidden buttons. Never expose service-role or secret keys in a browser.
- [Connect your agent to Collavibe](https://collavibe.vercel.app/): From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.

---

## Session 4: Add AI to an app, with control

Outcome: An app with a useful AI feature and understandable boundaries.

New random pairs or trios

### Concepts

- Coding with AI versus AI inside an app
- Model API input and output
- Server-side secrets
- Limits and failures

Flow: User input → Your server + secret key → Model API → Output you evaluate

### Instructor demonstration

Make a narrow assistant for rewriting a fictional event description. Show a useful response, a response that ignores a constraint and an unavailable-service state. Ask learners which behavior should change and why.

### Before class (suggested preparation)

- 10 minutes: [Make a first model API request](https://developers.openai.com/api/docs/quickstart). Read the quickstart’s request/response flow with your agent. Identify what runs on the server; syntax is not something to memorize.
- 10 minutes: [Environment variables](https://vercel.com/docs/environment-variables). Read how environment variables are configured. Be able to distinguish server secrets from values sent to the browser.
- 5 minutes: Bring one idea where an AI feature would help a person, and one situation where its output could be wrong.

### Suggested class flow: 120 minutes

- **0–15 min: Database project sharing.** Volunteers and an instructor show their apps, a saved record and a design choice. Output: Examples of persistence.
- **15–35 min: Build a small AI feature live.** Show a narrow chatbot or text assistant. Trace the input through the app backend to the model and back. Compare this with the coding agent that builds the app. Output: The two different roles of AI.
- **35–55 min: Security and reliability walkthrough.** Show secret configuration without revealing values. Try ambiguous input and a failed request. Discuss costs, rate limits, what data is sent and who judges the response. Output: Concrete boundaries for the feature.
- **55–65 min: Break.** Confirm an instructor-approved API or demo route. Output: Time to reset.
- **65–105 min: New groups build an AI app.** Randomly regroup again. Choose a narrow user task, start a Collavibe session and test a first feature. Learners decide its behavior; agents implement. Output: A small AI interaction with checks.
- **105–120 min: Introduce the final project.** Explain the final team app and Session 5 team formation. Ask learners to consider interests and possible collaborators, without assigning teams now. Output: A clear final-project invitation.

### Activity

Build an app that uses an AI service, such as a chatbot with a defined purpose. Decide what it should and should not do, and test a response the model may get wrong. Use the course-approved API arrangement. If access fails, label a simulation and arrange a later real integration check rather than claiming it works.

Possible examples:
- A chatbot answering questions about a fictional event
- A writing assistant for a specific audience
- A tool that proposes categories for a small set of sample notes

### Discussion

- What is the AI feature doing for this user?
- What should the person decide instead of the model?
- Where is the key, and what happens when a request fails?

### Exit check

Explain the difference between the agent that wrote your app and the model your app calls. Show one checked result and one limitation.

### Between classes

Finish the AI group project and its handoff. Add it to your portfolio. Think about a final-project problem and people with complementary interests before Session 5.

### Facilitator note

Do not require an additional personal subscription or assume API credits exist. Confirm course access before class. Keep secrets server-side. Final-project formation is introduced here but primarily happens next session.

### Theory connections

- Human in the loop: Keep goal-setting, product choices and evaluation with learners. Ask what they delegated and what they can now explain, rather than inferring understanding from output quality.
- Constructionism: Build meaningful, shareable artifacts. Learners make and explain design choices while the agent handles implementation. A working AI-generated artifact alone is not evidence of learning.
- Computer-supported collaborative learning: Maps, handoffs, journals with replies and human-reviewed tickets support a shared understanding. Teams still need to talk about their decisions; a tool alone does not establish collaboration.

### Session resources

- [Make a first model API request](https://developers.openai.com/api/docs/quickstart): Session 4 reference, not a coding exercise to memorize. Identify the server-side request, input and model output. Use instructor-approved access; confirm current API credits and usage limits separately from chat access.
- [Environment variables](https://vercel.com/docs/environment-variables): Keep server credentials outside Git and browser code. Environment changes require a new deployment. A publishable client identifier and a server secret have different permissions.
- [Connect your agent to Collavibe](https://collavibe.vercel.app/): From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.

---

## Session 5: Find your final team and choose a direction

Outcome: A self-selected team with a shared problem to explore.

Self-selected teams · about four people

### Concepts

- Interests and complementary experience
- Intended users and product scope
- Shared planning
- Existing-app analysis

Flow: Your interests → A shared user problem → One useful journey → A team plan

### Instructor demonstration

An instructor briefly analyzes a familiar app by following one user journey, pointing out a design choice and an alternative. Commercial popularity is not evidence that every choice suits your users.

### Before class (suggested preparation)

- 10 minutes: Bring a short description of a problem you want to explore, who faces it and an app already in that space.
- 10 minutes: Review what you enjoyed or found difficult in the rotating groups. Think about how you would like to contribute.
- 5 minutes: Update your interest information if it has changed. Instructors can help connect people; learners choose their final teams.

### Suggested class flow: 120 minutes

- **0–10 min: Voluntary AI-app sharing.** Invite a few builders and an instructor to share one useful feature or lesson. Output: Ideas from the previous project.
- **10–30 min: Share interests and meet possible teammates.** Briefly introduce problems and interests, then move around the room to talk. Instructors help people find connections. Output: Possible collaborators.
- **30–55 min: Form teams and agree a problem.** Learners choose teams of about four. Discuss different experience levels and ways to participate. Output: A team and a shared direction.
- **55–65 min: Break.** Support anyone still finding a team. Output: A supported transition.
- **65–90 min: Sketch the intended application.** Use a whiteboard or digital sketch for users, main journey and rough screens. Explain choices to one another before building. Output: A first shared design.
- **90–110 min: Plan the existing-app analysis.** Choose an existing application to examine at home. Look at its users, features and product fit; decide what evidence you need for your own idea. Output: An app to analyze and questions to investigate.
- **110–120 min: Connect the team and agree next steps.** Confirm project access, communication and initial tasks. Set up Collavibe in the final team. Output: A manageable start.

### Activity

This session is mainly for connecting learners into teams, not rushing through a technical lecture. Choose one problem you care about together. The existing-app analysis is homework, presented with progress in Session 6; begin building between these meetings.

Possible examples:
- A study coordination tool
- A small community resource directory
- A simple tool for a workplace or hobby group

### Discussion

- Who are we building for, and what would make this useful?
- What do we want to keep, change or avoid in the existing app?
- What can each person contribute, and where do we need help?

### Exit check

Each team names its intended user, first journey, app to analyze and next step. Confirm everyone can access the shared project.

### Between classes

Analyze the chosen existing app: users, main journey, meaningful features, product–market fit and how your version would differ. Start a narrow prototype and prepare to show analysis plus progress in Session 6.

### Facilitator note

Use interest information to guide connections, not assign final teams algorithmically. Group size is approximate. Avoid inventing interviews, validation or evidence a team has not collected.

### Theory connections

- Andragogy: Use adult learners’ goals and experience to choose relevant examples. Ask why a concept matters for their own app and offer targeted help as they build.
- Social capital and professional learning networks: Rotating groups, instructor builds, the experience forum and later AI updates help learners find people and expertise they can return to.
- Dialogic learning: Presentations and existing-app analysis give people something concrete to question, compare and explain. Respond to another person’s reasoning instead of only displaying a result.

### Session resources

- [Connect your agent to Collavibe](https://collavibe.vercel.app/): From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.
- [Practice a branch and pull request](https://docs.github.com/en/get-started/using-github/hello-world): Complete the Hello World exercise through a pull request. It works in the browser and does not require programming or a terminal.

---

## Session 6: Explain the idea, then build

Outcome: Feedback on the existing-app analysis and a working first journey.

Final teams

### Concepts

- Existing-app analysis
- Explaining product choices
- Integrating contributions
- Current AI tools

Flow: Existing app analysis → Your design choices → Build + feedback → A shared working journey

### Instructor demonstration

Show one instructor project decision that changed after feedback. For the AI update, state what was tested and when rather than presenting promotional claims as evidence.

### Before class (suggested preparation)

- 15 minutes: Prepare a concise presentation of your existing-app analysis and current prototype. Show the user, important features, how yours differs and what you still need to learn.
- 5 minutes: Read your team’s recent Collavibe handoffs and agree the next useful change.

### Suggested class flow: 120 minutes

- **0–35 min: Teams present analysis and progress.** Every team shares the existing app, its own direction and current build. For six teams, use about five minutes each and five for transitions; adjust to the cohort. Output: Peer questions and a clearer direction.
- **35–45 min: What is new in AI this week?.** An instructor or learner shows one relevant tool or change using current primary sources and an actual example. Output: A dated, contextual comparison.
- **45–55 min: Break.** Choose which feedback needs discussion. Output: Time to reset.
- **55–105 min: Build and integrate.** Use Collavibe context to choose work. Instructors circulate; teams review a contribution and try the whole user journey together. Output: A tested increment.
- **105–120 min: Compare the plan with the result.** Show one design revision, check the handoffs and agree next work. Output: Shared understanding of progress.

### Activity

Use the existing-app analysis to make a deliberate product choice, then build it. A useful comparison explains why a design fits your users; it does not copy a large feature list. Ask the agent to research or summarize when helpful, then judge the evidence yourselves.

Possible examples:
- Compare two sign-up flows for your intended users
- Explain why a smaller feature set is more useful
- Show how a peer question changed a screen or data choice

### Discussion

- Which comparison changed our plan?
- What did our users need that the existing app did not address?
- Can another teammate explain how this change fits the whole app?

### Exit check

Show one working part of the shared journey and a handoff that explains the choice behind it.

### Between classes

Continue the final build, integrate contributions and try it with someone who has not built that part. Prepare a progress update for Session 7. Keep the portfolio and experience forum current.

### Facilitator note

Protect build time. A suggested six-team sharing block is not a fixed grading schedule. Keep AI updates tied to learner needs rather than adding a new required tool each week.

### Theory connections

- Dialogic learning: Presentations and existing-app analysis give people something concrete to question, compare and explain. Respond to another person’s reasoning instead of only displaying a result.
- Human in the loop: Keep goal-setting, product choices and evaluation with learners. Ask what they delegated and what they can now explain, rather than inferring understanding from output quality.
- Computer-supported collaborative learning: Maps, handoffs, journals with replies and human-reviewed tickets support a shared understanding. Teams still need to talk about their decisions; a tool alone does not establish collaboration.

### Session resources

- [Connect your agent to Collavibe](https://collavibe.vercel.app/): From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.
- [A first accessibility review](https://www.w3.org/WAI/test-evaluate/easy-checks/): Try keyboard navigation, visible focus, labels, headings, text resize, and meaningful image alternatives. These checks help find problems; they do not certify accessibility compliance.

---

## Session 7: Build, test and prepare to share

Outcome: A clearer, more reliable app and an explainable build process.

Final teams

### Concepts

- Progress sharing
- Testing the whole journey
- Reasoning about failures
- Presentation preparation

Flow: Progress → A test or peer observation → A reasoned revision → Presentation evidence

### Instructor demonstration

Show a failed request, a confusing label or a mobile-layout problem in an instructor’s own project, then explain how a test changes the design. Use the feedback worksheet if useful; invented counts stay labeled as examples.

### Before class (suggested preparation)

- 10 minutes: Prepare a short progress update: what changed, a decision, and the main thing you need feedback on.
- 10 minutes: [A first accessibility review](https://www.w3.org/WAI/test-evaluate/easy-checks/). Try a few checks on your app: keyboard, readable text and a phone-sized screen. Bring one result, not a general claim of accessibility.

### Suggested class flow: 120 minutes

- **0–25 min: Team progress updates.** Each team shows progress and asks a useful question. Discuss reasoning as well as finished features. Output: A specific next step for each team.
- **25–35 min: What is new in AI this week?.** Compare one relevant tool or development using a firsthand test or primary documentation. Output: A useful, qualified update.
- **35–45 min: Break.** Decide what needs attention before the showcase. Output: Time to reset.
- **45–100 min: Build, test and revise.** Work on the main journey, test failures and ask peers to try it. Revisit the architecture sketch after changes. Sync actual work through Collavibe. Output: A more reliable shared app.
- **100–120 min: Prepare the presentation.** Choose a demo journey, an important decision and evidence of a revision. Agree everyone’s role and prepare a backup if a live service fails. Output: A presentation plan.

### Activity

This is a normal build session with progress sharing and an AI update, not an early final showcase. Use feedback to choose the next change. When an API, database or model is involved, explain its role and test what the app does when it fails.

Possible examples:
- An empty state that explains what to do next
- A failed API request with a useful fallback
- A teammate following the app without seeing the original chat

### Discussion

- What did a test reveal that the finished screen concealed?
- Which decision did the agent make that we should revisit?
- What can we demonstrate honestly, and what is still unfinished?

### Exit check

Show one checked change and explain its reason. A teammate should be able to identify the next action from the shared handoff.

### Between classes

Prepare the final team presentation for Session 8. Finish and test a small coherent journey; document known limitations. Add your project and role to your portfolio. Exact submission deadlines come from the organizer.

### Facilitator note

Do not rank effort by commits, sessions or time. Ask for explanations and evidence. Scope down unfinished extras before sacrificing the main journey or a learner’s participation.

### Theory connections

- Human in the loop: Keep goal-setting, product choices and evaluation with learners. Ask what they delegated and what they can now explain, rather than inferring understanding from output quality.
- Constructionism: Build meaningful, shareable artifacts. Learners make and explain design choices while the agent handles implementation. A working AI-generated artifact alone is not evidence of learning.
- Computer-supported collaborative learning: Maps, handoffs, journals with replies and human-reviewed tickets support a shared understanding. Teams still need to talk about their decisions; a tool alone does not establish collaboration.

### Session resources

- [A first accessibility review](https://www.w3.org/WAI/test-evaluate/easy-checks/): Try keyboard navigation, visible focus, labels, headings, text resize, and meaningful image alternatives. These checks help find problems; they do not certify accessibility compliance.
- [Connect your agent to Collavibe](https://collavibe.vercel.app/): From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.
- [Deploying to Vercel](https://vercel.com/docs/deployments): Understand preview versus production, then test the URL on another device. Check account eligibility and current limits; the course does not require buying a plan.

---

## Session 8: Present the final project

Outcome: Every team shares its app, reasoning and collaborative process.

All final teams present

### Concepts

- Demonstrating a product
- Explaining decisions
- Responding to questions
- Continuing after the course

Flow: User + problem → Working app → Decisions + evidence → Feedback + next steps

### Instructor demonstration

An instructor models a brief, honest presentation: show the result, explain a decision, acknowledge a limitation and respond to a question. A polished app does not eliminate the need to explain the work.

### Before class (suggested preparation)

- 15 minutes: Rehearse your team presentation. Agree roles, choose a working journey and make a backup walkthrough if the network fails.
- 10 minutes: Check your portfolio includes all course projects. Describe your own role and one thing you can now explain.

### Suggested class flow: 120 minutes

- **0–10 min: Set up and agree how to give feedback.** Confirm running order, presentation roles and any recording agreement. Output: An inclusive showcase.
- **10–49 min: First three team presentations.** Suggested six-team format: eight minutes of demonstration and explanation plus five minutes of questions per team. Output: Products and design reasoning.
- **49–59 min: Break.** Prepare the remaining teams. Output: Time to reset.
- **59–98 min: Remaining three team presentations.** Use the same presentation and question time. Adjust the format openly if the cohort has a different number of teams. Output: Every team has presented.
- **98–115 min: Reflect across projects.** Discuss what learners now understand, what they delegated to AI and how working together changed their decisions. Output: Personal and shared learning observations.
- **115–120 min: Choose how to continue.** Point to the forum, portfolios and optional public stories. Confirm any organizer-set submission arrangements. Output: A next step beyond the course.

### Activity

Present the problem, working app and decisions behind it. Explain the main architecture in plain language, a revision prompted by feedback or a test, and how the team coordinated. Every team presents; the exact speaking format can accommodate different needs.

Possible examples:
- A live journey with a backup screenshot walkthrough
- A before-and-after decision with test evidence
- The project map showing how contributions came together

### Discussion

- What can you explain now that you could not at the start?
- What did you keep control of, and what did you delegate?
- Which people or resources will you return to after the workshop?

### Exit check

Every team has demonstrated its work and responded to questions. Each learner identifies a decision, something learned and a next step.

### Between classes

Update your portfolio and preserve a useful final handoff. Public stories, videos and external posts are optional, with permission from collaborators. Continue sharing firsthand experiences in the forum.

### Facilitator note

The suggested agenda fits six teams and a two-hour meeting. Adapt for a different team count; do not claim an outside audience or public event is booked. Do not require publication of private chats, keys, learner data or every journal entry.

### Theory connections

- Constructionism: Build meaningful, shareable artifacts. Learners make and explain design choices while the agent handles implementation. A working AI-generated artifact alone is not evidence of learning.
- Dialogic learning: Presentations and existing-app analysis give people something concrete to question, compare and explain. Respond to another person’s reasoning instead of only displaying a result.
- Social capital and professional learning networks: Rotating groups, instructor builds, the experience forum and later AI updates help learners find people and expertise they can return to.
- Human in the loop: Keep goal-setting, product choices and evaluation with learners. Ask what they delegated and what they can now explain, rather than inferring understanding from output quality.

### Session resources

- [Connect your agent to Collavibe](https://collavibe.vercel.app/): From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.
- [A first accessibility review](https://www.w3.org/WAI/test-evaluate/easy-checks/): Try keyboard navigation, visible focus, labels, headings, text resize, and meaningful image alternatives. These checks help find problems; they do not certify accessibility compliance.

---

## Assignment briefs

### Assignment 1: Make your personal portfolio

Individual

Due: Prepare for Session 2; submission deadline set by organizer.

## Purpose

Practice directing an agent while representing your own identity and interests.

Build a static personal portfolio website from your résumé, experiences and interests. Decide what to include and how it should look. Let the agent implement it, save the work on GitHub and deploy with Vercel using the course setup.

## What to do

1. Choose the audience and what you want them to learn about you. Remove private information from the context you share.
2. Sketch a simple structure and explain your preferences to the agent. Review its plan before accepting a design.
3. Build and revise the page. Check that text and claims about you are accurate.
4. Ask the agent to save a Git checkpoint and deploy. Open the resulting page yourself and check it on a narrow screen.
5. Explain one choice and add room to record later course projects.

## What to bring or share

- Portfolio link, or a clearly identified local demonstration if deployment is blocked.
- A short description of the audience and one choice you made.
- A note about what you checked and anything still unresolved.

## Suggested checks

- The page represents you and a clear intended audience.
- The content is accurate and selected by you.
- You can explain a visual or content decision.
- You checked the page and can identify where the work is saved.

## Boundaries

- Static is enough: no backend, external API, database, login or chatbot is required.
- Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.
- The checks below are guidance for explaining your work, not a points rubric or an added workload quota.

## Presentation

Volunteers share at the start of Session 2. No compulsory slide deck or fixed speaking length.

## Optional extension

Add an accessible project gallery or refine typography after the basic page works.

## Resources

- [How a coding agent works](https://learn.microsoft.com/en-us/shows/visual-studio-code/ask-edit-and-agent-in-depth-overview-of-github-copilot-chat-modes) — Watch 31:30–41:50 for an agent demonstration. The interface is Copilot; our workflow also works with other coding agents. You do not need a Copilot subscription to watch.
- [Git and GitHub in a visual editor](https://github.blog/developer-skills/github/github-for-beginners-getting-started-with-git-and-github-in-vs-code/) — Use the official article and linked video. Concentrate on repositories, commits, branches, and publishing changes. The MCP extension portion is optional; your agent can run the Git commands.
- [Deploying to Vercel](https://vercel.com/docs/deployments) — Understand preview versus production, then test the URL on another device. Check account eligibility and current limits; the course does not require buying a plan.


---

### Assignment 2: Combine two APIs in one app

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


---

### Assignment 3: Build an app that remembers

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


---

### Assignment 4: Put an AI feature inside your app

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


---

### Assignment 5: Choose a direction and analyze an existing app

Self-selected final teams · about 4 people

Due: Prepare for Session 6; submission deadline set by organizer.

## Purpose

Make deliberate product choices before the final build expands.

Form your final team in Session 5. At home, examine an existing application in your chosen space, consider its users, features and product–market fit, and explain how your app would differ. Start building and present the analysis together with progress in Session 6.

## What to do

1. Choose teammates through interests and conversation, with instructor guidance where helpful.
2. Agree the intended user, problem and one useful journey; sketch it together.
3. Choose an existing app and walk through the relevant journey. Note important features, design choices and the audience it appears to serve.
4. Discuss what you would keep or change for your own users. Distinguish observations from assumptions about demand or product fit.
5. Agree initial tasks, communication and review arrangements. Connect the final project team and repository to Collavibe.
6. Begin a small prototype and prepare analysis plus progress to share.

## What to bring or share

- A team description, intended user and first product sketch.
- Existing-app link and analysis of features, users and meaningful differences.
- Current prototype or progress, initial work plan and questions for feedback.

## Suggested checks

- The team can explain the user and problem.
- The comparison concerns a real app and a concrete journey.
- The team distinguishes its decisions and assumptions from AI suggestions.
- Team members know how their initial work fits together.

## Boundaries

- An existing-app analysis does not establish product–market fit or replace actual user feedback.
- No mandatory interview count, team charter form or fixed number of features has been specified. Use the planning template if helpful.
- Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.
- The checks below are guidance for explaining your work, not a points rubric or an added workload quota.

## Presentation

Every final team presents its analysis and progress in Session 6.

## Optional extension

Investigate a second design alternative if it would change an important decision.

## Resources

- [Connect your agent to Collavibe](https://collavibe.vercel.app/) — From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.
- [Practice a branch and pull request](https://docs.github.com/en/get-started/using-github/hello-world) — Complete the Hello World exercise through a pull request. It works in the browser and does not require programming or a terminal.
- [A first accessibility review](https://www.w3.org/WAI/test-evaluate/easy-checks/) — Try keyboard navigation, visible focus, labels, headings, text resize, and meaningful image alternatives. These checks help find problems; they do not certify accessibility compliance.


---

### Assignment 6: Build and present your team’s app

Self-selected final teams · about 4 people

Due: Present in Session 8; submission deadline set by organizer.

## Purpose

Bring building, understanding, design, collaboration and communication together.

Develop an application around your team’s chosen problem. Build from Session 5 onward, share analysis and progress in Session 6, continue progress sharing and building in Session 7, and present in Session 8. Choose the technologies your problem needs; there is no requirement to force every course tool into the app.

## What to do

1. Use the existing-app analysis to choose a small, coherent first journey.
2. Divide useful work while maintaining a shared picture of the app. Start and sync Collavibe sessions as you work with your agents.
3. Review proposed tickets as a team. Read relevant handoffs before building on someone else’s work.
4. Try the complete journey, including an empty or failed state and a phone-sized screen. Invite feedback and decide what to change.
5. Prepare to explain the user, architecture, a consequential choice, a revision and how the team coordinated.
6. Every team presents in Session 8. Add the project and your own role to your portfolio; preserve a useful final handoff.

## What to bring or share

- App link or reproducible demonstration with known limitations.
- A team presentation showing the result and explaining design choices and architecture.
- Selected handoffs or other evidence of coordination and revision, plus your portfolio entry.

## Suggested checks

- A useful main journey can be demonstrated honestly.
- Team members can explain the main parts and one important decision.
- The team can show how separate contributions were coordinated.
- The group can discuss a test or feedback and its response.
- The presentation explains both the product and the reasoning.

## Boundaries

- Scope and format are agreed with instructors; there is no invented mandatory API/database/AI feature combination.
- Keep private data and full agent conversations out of public presentations.
- Public stories, videos and external posts are optional; get collaborators’ agreement before publishing.
- There is no automatic grading, prompt quota, commit quota or contribution ranking.

## Presentation

Every team presents in Session 8. A suggested format for six teams is 8 minutes presenting plus 5 minutes of questions; the instructor confirms the actual running order.

## Optional extension

After the main journey works, improve accessibility, investigate a useful second journey or prepare a reviewed public story.

## Resources

- [Connect your agent to Collavibe](https://collavibe.vercel.app/) — From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.
- [A first accessibility review](https://www.w3.org/WAI/test-evaluate/easy-checks/) — Try keyboard navigation, visible focus, labels, headings, text resize, and meaningful image alternatives. These checks help find problems; they do not certify accessibility compliance.
- [Deploying to Vercel](https://vercel.com/docs/deployments) — Understand preview versus production, then test the URL on another device. Check account eligibility and current limits; the course does not require buying a plan.
- [Environment variables](https://vercel.com/docs/environment-variables) — Keep server credentials outside Git and browser code. Environment changes require a new deployment. A publishable client identifier and a server secret have different permissions.


---

## Two-API routes

### Weather → music

A listener wants a playlist that responds to the weather in their city.

Shayan’s Weather-Based Taylor Swift Playlist Generator combines OpenWeatherMap weather with Spotify. The builder chooses a weather-to-mood rule, then uses the music service to find songs and create a playlist. The connection is a product decision, not a natural law about what people should listen to.

Scope: For a first app, show the city, weather and a short song list. Playlist creation can be an extension if the group has the necessary account access. Read the repository as a design example; it contains a notebook, not a verified live website.

Watch for: The historical setup instructions may be outdated. Spotify authentication, development access and endpoint availability need checking in current documentation. A music embed or hard-coded list alone is not a second API.

Fallback: Use the repository walkthrough to discuss the idea. If Spotify access is unavailable, choose another API pair; do not describe a prerecorded response as a live integration.

### Weather + air conditions

Someone comparing conditions in a city before planning their day.

Query two Open-Meteo services for matching coordinates and compatible times. Weather and air quality are independent datasets even though they share a provider.

Scope: Start with fixed Philadelphia coordinates and one current result from each. A city search is optional; geocoding does not replace the second substantive API.

Watch for: A model is not a personal sensor or medical recommendation. Show sources, units, and time; do not label a location universally safe.

Fallback: The starter includes synthetic fixtures and partial-failure controls. They are explicitly not live readings.

### Book discovery + available editions

A reader exploring a title and related public-domain editions.

Search the same title/author in Open Library and Gutendex. Keep result sets distinct unless title, author, and edition evidence justify a match.

Scope: A user-triggered search, a small result limit, and links to provider records. No bulk download or scraping.

Watch for: Similar titles can be different works. Covers are not identifiers and copyright availability differs by jurisdiction.

Fallback: Use a small attributed example response with its capture date, or fictional records marked as teaching data.

### Choose your own pair

A person and question you can describe clearly.

Find two candidates in the directory, then verify both through provider docs. Explain which field, time, or context relates the results.

Scope: Read-only HTTPS requests, small results, appropriate terms, no required payment, and no sensitive data. Show one sample request per service before building.

Watch for: Free, public, no-key, CORS-enabled, and openly licensed are different claims. Verify each instead of trusting the directory or an AI answer.

Fallback: Choose the guided route when access, licensing, browser support, or reliability cannot be established in time.

---

## Database options

### Supabase / Postgres

Tables, rows and relationships. A shared reading list, event sign-ups or a small inventory app where records relate to one another.

Try: Create one small table, add a fictional record, read it in the app, edit it and reload. Inspect the same record in the dashboard.

Consider: Hosted database and authentication can support a shared app. Access policies still need to match who may read or edit. Use a new course project; check the current plan limits.

### Cloud Firestore

Collections of documents. A shared project board or notes app where each item is a small document.

Try: Add a document, fetch it into the app and change one field. Explain the collection/document structure in a sketch.

Consider: A different model from relational tables. Configure security rules before sharing; permissive test mode is not a finished access policy. Check quotas and billing conditions.

### SQLite

A database stored in a file. A small local prototype that needs real tables without a hosted database account.

Try: Save and query a few fictional records through a local backend. Close and reopen the app to test persistence.

Consider: Good for a local learning route. A local database file does not automatically become a shared, durable cloud database when a frontend is deployed to Vercel. Choose hosted storage for that requirement.

---

## Using Collavibe from Session 3

### Connect once, from Session 3

Create or join the project team, connect its GitHub repository and use Connect agent. Each person signs in through their own account. Confirm the team returned by the agent; connecting a repository on the website alone does not switch an existing MCP connection.

### Start a work session

Tell the agent: “Start a Collavibe session for this repository. Read the shared context and show me relevant work.” It inspects Git, records a starting checkpoint and calls start_collaboration_session. You choose an existing feature or describe a new one.

### Build and discuss normally

A work session can include many prompts, changes, tests and commits. The agent implements; you make product decisions and coordinate with teammates. Use the shared map, comments and reviewed tickets when dependencies change.

### Finish and sync

Tell the agent: “Sync this Collavibe session. Summarize what changed, why, what we tested and what remains.” It sends a concise handoff and exact Git commit range through sync_collaboration_session. This does not itself commit or push code.

### Read the handoff together

Open the project map and session entry. Check the summary, contributor, decisions and commit links. Correct an inaccurate summary with the agent. Write your own learning journal and respond to teammates; the agent should not invent your reflection.

---

## Existing project examples

### Weather-Based Taylor Swift Playlist Generator

[Repository / notebook](https://github.com/shayanahmad7/Weather-Mood-TaylorSwift-Playlist)

An existing project by Shayan Ahmad, Ian Chen and Jessica Yu. Read the README to follow city → weather → chosen mood rule → songs → playlist. A live deployment was not verified. Use it to discuss the connection between two APIs, not as a current setup guide.

---

## Learning theory connections

### Activity theory

Session 2 exposes coordination problems before Session 3 introduces a new tool. Discuss how Collavibe changes communication and division of work. This is a limited design connection, not a claim that an eight-week course reproduces a full expansive-learning intervention.

Greeno & Engeström (2014); Kain & Wardle (2010)

### Computer-supported collaborative learning

Maps, handoffs, journals with replies and human-reviewed tickets support a shared understanding. Teams still need to talk about their decisions; a tool alone does not establish collaboration.

Yoon et al. (2020); Penuel et al. (2026)

### Constructionism

Build meaningful, shareable artifacts. Learners make and explain design choices while the agent handles implementation. A working AI-generated artifact alone is not evidence of learning.

Papert & Harel (1991); Kafai (2006); Peppler et al. (2025)

### Andragogy

Use adult learners’ goals and experience to choose relevant examples. Ask why a concept matters for their own app and offer targeted help as they build.

Chametzky (2018)

### Funds of identity

The first portfolio expresses the learner’s interests, experiences and aspirations. Later project choices can grow from those interests.

Esteban-Guitart (2021)

### Human in the loop

Keep goal-setting, product choices and evaluation with learners. Ask what they delegated and what they can now explain, rather than inferring understanding from output quality.

Cardona et al. (2023); Mills et al. (2024); Zhou et al. (2023); Järvelä et al. (2025)

### Social capital and professional learning networks

Rotating groups, instructor builds, the experience forum and later AI updates help learners find people and expertise they can return to.

Yoon et al. (2020); Willet (2024)

### Dialogic learning

Presentations and existing-app analysis give people something concrete to question, compare and explain. Respond to another person’s reasoning instead of only displaying a result.

Reisman et al. (2018); Liu et al. (2026)

---

## Copyable templates

### Use feedback and usage evidence

```text
Optional Session 7 practice example. In a fictional test of a study planner, 12 participants started a task. Nine saved a plan and only four found the edit action. One participant said, ‘I thought I had to make a new plan.’
1. Explain what the counts tell you and what they leave uncertain. Report the denominator and the test conditions.
2. Compare the same edit task in an existing app. Note one difference that might help your user.
3. Choose one revision and say what evidence would change your mind. Retest the task with two consenting peers. Record outcomes without names.
Use synthetic counts when you lack permission or a suitable sample. A click count alone does not explain why someone struggled.
```

### Plan around tool limits

```text
Before building, identify the coding-agent plan you can use, its usage meter, and any API or hosting limits. Check the provider’s current terms and date your notes. Tokens, requests, and subscription limits can be different measures. Pick one stop condition and one offline or no-key fallback. Ask your organizer before any paid step.
```

### Peer tool comparison

```text
What I was trying to build:
Tool, model, or hosting plan I used (and date):
One thing I tested and the result:
A trade-off or cost I actually observed:
Where this comparison might not apply:
One question for a peer:
```

### Project portfolio entry

```text
Project and who it helps:
Tools I used and my role:
One decision, an alternative, and why I chose it:
What I checked or changed after feedback:
Optional project link or captioned demo link:
What I have permission to share:
```

### Optional short-project share

```text
Introduce the user and purpose.
Show the main result.
Explain one decision, surprise or failure.
Invite a question.
Small-project sharing is by volunteers; an instructor also shares their own build.
```

### Four-sentence brief

```text
The person is…
They struggle with…
The one action this app supports is…
I will know it works when…
```

### Plan → Build → Check

```text
Build [one interaction] for [person]. First explain the smallest plan, files/services you would change, and checks to run. Wait for my choice. Use fictional data and no paid services. After a small change, show what changed and what you actually tested. Ask before publishing, spending money, using credentials, or changing unrelated work.
```

### Two-source API check

```text
User question:
Provider + official docs:
Endpoint and sample query:
Fields, units, timezone/date, missing values:
Authentication, free-use terms, attribution, limits:
Browser CORS or fixed server route:
Relationship to the other dataset:
Timeout, empty data, partial failure:
Date checked:
```

### Acceptance matrix

```text
Case | Expected | Actual | Evidence / next change
Main journey | … | … | …
Empty input / results | … | … | …
Missing field / failed dependency | … | … | …
Own / other / logged-out access | … | … | …
Keyboard and focus | … | … | …
Phone layout / larger text | … | … | …
```

### Team planning notes

```text
People, interests and ways to contribute:
Intended user and problem:
One main journey and what would make it useful:
Existing app to analyze before Session 6:
What we will do differently and why:
Work to start, owners and dependencies:
Repository access and review agreement:
Communication and support needs:
Data sources, costs and known limits:
```

### Useful handoff

```text
What changed and why:
Feature/ticket, branch/commit:
Checks actually run and results:
Risks and shared assumptions:
Ready for review versus only proposed:
Next useful action:
Exclude secrets, full conversations, and unverified claims.
```

### Short user test

```text
Ask permission. Describe the task, not the solution.
Please try to [goal] and say what you expect.
Observe without coaching.
What happened and what confused the person?
What will change, and why?
Keep an anonymous note. No private details or recording without agreement.
```

### Final presentation outline

```text
Who the app is for and what problem it addresses.
A demonstration of one working journey.
How the main parts connect.
One product decision and an alternative you considered.
What changed during the build and what you checked.
How the team coordinated and what remains unfinished.
Suggested slot: 8 minutes presenting plus 5 minutes of questions; instructors confirm the running order.
```

### Existing-app analysis

```text
Existing app and link:
Who it is for and what problem it solves:
Walk through one relevant user journey:
Features that matter for that journey:
One design choice we would keep, change or avoid:
Our intended users and why they might choose our version:
What we are assuming and still need to learn:
Our current prototype and next step:
```

### Share a building experience

```text
What I was trying to make:
What I tried, with the tool/version and context if relevant:
What happened:
What I learned, would recommend or am still stuck on:
A link or screenshot I have permission to share:
```

---

## Glossary

- **Coding agent:** AI that uses tools to inspect or change a project. You choose the direction and verify the result.
- **Frontend / backend:** The browser interface versus server-side behavior and data access.
- **API:** A documented way for software to request data or an action from a service.
- **JSON:** A common text format for structured data. Inspect fields and values, not just the screen.
- **Database:** Structured storage with rules about reading and changing records.
- **Authentication / authorization:** Establishing which user acts versus deciding what they may access.
- **Row Level Security:** Database policies that restrict which rows a caller can read or change.
- **Repository / commit:** Tracked project history and a named checkpoint of changes.
- **Branch / pull request:** A separate line of work and a proposed integration for review.
- **Deployment:** A running version in a specific environment. Preview and production differ.
- **MCP:** A protocol for calling a service's declared tools, not automatic access to every file/chat.
- **Handoff:** A short factual record that lets another person continue.
- **Fixture:** Saved or synthetic data for testing. Label it so it is not mistaken for current live data.

---

## Facilitator guide

Plan for 20–24 adult beginners, rotating random groups of 2–3 for Sessions 2–4, then self-selected final teams of about 4. Arrange enough instructor support for varied experience. Eight weekly meetings are two hours each.

### Preflight

- Confirm eight class dates, venue, timezone, access arrangements and any actual submission deadlines. None are implied by the relative milestones.
- Confirm sponsored coding-agent access and an instructor-supported API arrangement for Session 4. Prepare a backup demonstration for network or quota failures.
- Choose example apps after reading learner interests. Random small-group allocation remains separate from the intake survey.
- Decide the level of hands-on API/database work and whether a shared dataset is helpful. A guided screen demonstration is an option; programming syntax is not the learning goal.
- Build an instructor example for each project, including a mistake or revision to discuss. Provide whiteboards or a digital sketch alternative.
- Check provider documentation, limits and links before class. Use fictional data and keep credentials off projected screens.
- Arrange six presentation slots for a typical 24-person cohort, then adjust if team numbers differ. Confirm accessible roles and any outside audience or recording separately.

### Responding to difficulties

- **A learner cannot explain the request:** Return to person/problem/action/check. Ask them to predict the result before prompting again.
- **The agent expands the scope:** Stop and restore the smallest agreed plan. Limit changes to one testable interaction.
- **An API fails or is browser-blocked:** Inspect the response and provider docs once, then use labeled fixtures or the guided pair. Do not fake a live success.
- **An access rule blocks the demo:** Check caller and policy with fictional records. Keep security on; never put a service key in the frontend.
- **One person dominates the group:** Rotate explanation, testing, review, and implementation. Offer support instead of ranking counts.
- **Someone misses class or needs another format:** Use text/activity alternatives, a walkthrough, and an agreed deadline. Do not equate attendance with understanding.
- **The plan will not fit:** Keep one journey and three checks. Remove features while retaining tests and collaboration evidence.

### Feedback

Ask learners to trace one part of their app, explain a decision and show a result. Use the suggested evidence checks to guide feedback, not as an invented grade scheme. Let learners identify where AI made a choice they did not notice. Never infer learning or effort from commit counts.

### Design rationale

The sequence follows the updated eight-session workshop plan. Start with a personally meaningful portfolio, then APIs, databases and AI integration in three different small groups. Debrief the first collaboration before introducing Collavibe in Session 3. Session 5 is primarily team formation; existing-app analysis is homework shared in Session 6. Sessions 6–7 protect build time; Session 8 is a separate final showcase.

---

## Source and resource catalog

Resources are linked, not copied or rehosted. Time allocations are course planning budgets, not claims about entire video lengths. Use the assigned excerpt or reading alternative. Provider plans and interfaces change; recheck before teaching.

- [How a coding agent works](https://learn.microsoft.com/en-us/shows/visual-studio-code/ask-edit-and-agent-in-depth-overview-of-github-copilot-chat-modes) · Microsoft Learn · Watch. Watch 31:30–41:50 for an agent demonstration. The interface is Copilot; our workflow also works with other coding agents. You do not need a Copilot subscription to watch. Checked 2026-11-02.
- [Set up Codex](https://learn.chatgpt.com/docs/quickstart) · OpenAI · Try. Follow the official setup for your device. For development, choose Codex and a project folder. Use the agent your organizer has arranged; account access and limits depend on the plan. Checked 2026-11-02.
- [Claude Code setup alternative](https://code.claude.com/docs/en/overview) · Anthropic · Reference. Alternative for an existing supported Claude Code account. You only need one coding agent, not accounts with every provider. Checked 2026-11-02.
- [The browser, server, and database](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview) · MDN · Read. Read the client/server explanation and request-response examples. Sketch the route one click in your app takes. Skip framework-specific details on a first pass. Checked 2026-11-02.
- [HTTP: requests and responses](https://cs50.harvard.edu/x/shorts/http/) · Harvard CS50 · Watch. Watch the HTTP short, or read its transcript. Focus on requests, responses, and status codes; memorizing protocol details is unnecessary. [Transcript](https://cdn.cs50.net/2017/fall/shorts/http/lang/en/http.txt). Checked 2026-11-02.
- [Public APIs directory](https://github.com/public-apis/public-apis) · public-apis contributors · Explore. Browse by interest. A directory listing is not a guarantee of free access, current availability, browser support, or permission to reuse data. Check the provider itself before choosing. Checked 2026-11-02.
- [Weather API documentation](https://open-meteo.com/en/docs) · Open-Meteo · Reference. Use the forecast endpoint for the guided assignment. Check units, timezone, timestamps, attribution, and current non-commercial usage limits. No key is needed for this course's non-commercial example. Checked 2026-11-02.
- [Air Quality API documentation](https://open-meteo.com/en/docs/air-quality-api) · Open-Meteo · Reference. A separate API/dataset for the same location and time. Identify the air-quality measure and its units. It is modeled data, not a personal sensor reading or medical recommendation. Checked 2026-11-02.
- [Open-Meteo access and usage limits](https://open-meteo.com/en/pricing) · Open-Meteo · Reference. The free service is for non-commercial use and has usage limits. Recheck before a public launch; do not assume the classroom arrangement covers a commercial product. Checked 2026-11-02.
- [Book metadata search](https://openlibrary.org/dev/docs/api/search) · Internet Archive / Open Library · Reference. Search works and editions with a small result limit. Missing authors or covers are normal. A book title alone is not a reliable unique identifier. Checked 2026-11-02.
- [Open Library API usage guidelines](https://openlibrary.org/developers/api) · Internet Archive / Open Library · Reference. Educational discovery tools fit the intended use. Respect the documented rate limit, cache results, avoid bulk harvesting, and identify regular server-side requests as directed by the provider. Checked 2026-11-02.
- [Project Gutenberg metadata API](https://gutendex.com/) · Gutendex · Reference. Use a small search result to complement Open Library. Keep separate result lists unless a match can be justified. Copyright availability varies by jurisdiction; do not promise every work is free everywhere. Checked 2026-11-02.
- [Inspect one network request](https://developer.chrome.com/docs/devtools/network/) · Chrome for Developers · Try. Open the Network panel, trigger one search, and inspect its URL, status, and response. Stop there; the advanced performance material is optional. Checked 2026-11-02.
- [What a database stores](https://cs50.harvard.edu/sql/weeks/0/) · Harvard CS50 SQL · Watch. Watch only the first ten minutes of Querying, or read the opening transcript. Focus on tables, rows, columns, and questions a database can answer. The rest of the lecture is optional. [Transcript](https://cdn.cs50.net/sql/2023/x/lectures/0/lang/en/lecture0.txt). Checked 2026-11-02.
- [Supabase database overview](https://supabase.com/docs/guides/database/overview) · Supabase · Read. Find tables, data, and the security guidance. Treat the dashboard as a way to inspect your data model, not proof that access is restricted correctly. Checked 2026-11-02.
- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) · Supabase · Read. Read the introductory explanation and own-row policy examples with your agent. Policies belong in the database, not just in hidden buttons. Never expose service-role or secret keys in a browser. Checked 2026-11-02.
- [Git and GitHub in a visual editor](https://github.blog/developer-skills/github/github-for-beginners-getting-started-with-git-and-github-in-vs-code/) · GitHub · Watch or read. Use the official article and linked video. Concentrate on repositories, commits, branches, and publishing changes. The MCP extension portion is optional; your agent can run the Git commands. Checked 2026-11-02.
- [Practice a branch and pull request](https://docs.github.com/en/get-started/using-github/hello-world) · GitHub Docs · Try. Complete the Hello World exercise through a pull request. It works in the browser and does not require programming or a terminal. Checked 2026-11-02.
- [Deploying to Vercel](https://vercel.com/docs/deployments) · Vercel · Reference. Understand preview versus production, then test the URL on another device. Check account eligibility and current limits; the course does not require buying a plan. Checked 2026-11-02.
- [Environment variables](https://vercel.com/docs/environment-variables) · Vercel · Read. Keep server credentials outside Git and browser code. Environment changes require a new deployment. A publishable client identifier and a server secret have different permissions. Checked 2026-11-02.
- [A first accessibility review](https://www.w3.org/WAI/test-evaluate/easy-checks/) · W3C Web Accessibility Initiative · Try. Try keyboard navigation, visible focus, labels, headings, text resize, and meaningful image alternatives. These checks help find problems; they do not certify accessibility compliance. Checked 2026-11-02.
- [What an MCP connection adds](https://learn.microsoft.com/en-us/shows/visual-studio-code/ask-edit-and-agent-in-depth-overview-of-github-copilot-chat-modes) · Microsoft Learn · Optional watch. Optional excerpt 47:00–53:50. Compare the demonstrated MCP with Collavibe: tools expose specific capabilities, not automatic access to a whole conversation. Checked 2026-11-02.
- [Firestore: create, save and read documents](https://firebase.google.com/docs/firestore/quickstart) · Firebase · Read / try. Database option for Session 3. Read the overview, then follow one add/read example with your agent. Explain collections and documents. Configure appropriate rules before sharing; test mode is permissive. Checked 2026-12-01.
- [When SQLite is appropriate](https://sqlite.org/whentouse.html) · SQLite · Read. Read the opening comparison with client/server databases. A local file is useful for a local prototype; it is not automatically shared cloud storage. Checked 2026-12-01.
- [Make a first model API request](https://developers.openai.com/api/docs/quickstart) · OpenAI · Read / try. Session 4 reference, not a coding exercise to memorize. Identify the server-side request, input and model output. Use instructor-approved access; confirm current API credits and usage limits separately from chat access. Checked 2026-12-01.
- [Shayan’s weather-to-playlist project](https://github.com/shayanahmad7/Weather-Mood-TaylorSwift-Playlist) · Shayan Ahmad, Ian Chen and Jessica Yu · Example repository. Existing notebook combining OpenWeatherMap and Spotify. Discuss the flow and weather-to-mood decision. Live hosting and current end-to-end functionality were not verified; consult current provider docs rather than copying its historical setup instructions. Checked 2026-12-01.
- [Spotify development access and quota modes](https://developer.spotify.com/documentation/web-api/concepts/quota-modes) · Spotify for Developers · Reference. Check current development restrictions before choosing the playlist route. Authorization, allowed users and endpoint availability make this more involved than a no-key API pair. Checked 2026-12-01.
- [Connect your agent to Collavibe](https://collavibe.vercel.app/) · Collavibe · Try. From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent. Checked 2026-12-01.
