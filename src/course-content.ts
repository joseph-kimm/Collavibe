import {resources} from "./course-resources.js";
import {assignments} from "./course-assignments.js";
import {sessions} from "./course-sessions.js";

// Shared by the curriculum, calendar, assignment briefs and handbook.
export const course = {
  resources, assignments, sessions,
  "id": "vibecode-101",
  "version": "2.0",
  "title": "Vibecode 101",
  "subtitle": "Build an app with AI. Learn to explain the choices you made.",
  "participation": {
    "introduction": "Post about your own building experience: what you built, what you learned, advice for another builder, or what you are stuck on. Posts are expected as practice in communicating, with no penalty or required number of replies. Respond when you have a useful experience or question to add.",
    "milestones": [
      "Session 1: begin your personal portfolio website. Explain who it represents and one design choice.",
      "Session 2: add the two-API group project and your role; note what was difficult about coordinating separate agents.",
      "Session 3: add the database app. Compare what the map and handoff made easier, and what still needed a conversation.",
      "Session 4: add the AI app. Explain a model limitation and a decision your group kept for itself.",
      "Sessions 5–7: share final-project decisions, progress and requests for feedback. Compare tools using your own results and context.",
      "Session 8: add the final team project and describe your contribution. Choose what to share beyond the cohort."
    ],
    "formats": "Keep a portfolio covering all five projects: one solo portfolio build, three small-group apps and the final team app. Explain the problem, tools, choices and evidence in writing, diagrams or captioned video. Small-project presentations are voluntary; every final team presents. LinkedIn posts and public stories are encouraged options, not required publications."
  },
  "description": "An eight-week, in-person workshop for adults with an app idea and little or no programming experience. Build a personal portfolio, make three apps in rotating small groups, then develop and present a final team project. The agent writes code; you decide what to build and learn enough to evaluate it.",
  "access": "Eight weekly two-hour meetings: 16 class hours, plus preparation and project work between sessions. Bring a computer and internet access. The course design includes sponsored coding-agent access; the organizer must confirm the actual arrangement before enrollment.",
  "audience": "Adults 18+ from varied backgrounds, comfortable describing an idea in English. No programming prerequisite. The planned cohort has 20–24 learners. Small projects use new randomly assigned pairs or trios; final teams are self-selected, usually about four people.",
  "scheduleNote": "Follow the eight-session sequence below. Cohort dates and submission deadlines are not yet set. The organizer can enter eight real dates and optional assignment deadlines in Your course. Timing within each class and preparation budgets are suggested teaching guides, not additional requirements agreed by the authors.",
  "principles": [
    "You choose the user, scope, and success checks; the agent helps implement them.",
    "Show testing evidence, including what failed. A convincing screen is not proof.",
    "Write a short account of your own reasoning, not a full chat archive.",
    "Share context without ranking people. No grades, timers, line counts, or contribution scores.",
    "Public sharing is optional. Private demos and written explanations are valid alternatives."
  ],
  "outcomes": [
    {
      "id": "confidence",
      "text": "Build with confidence: turn an idea you care about into a working application by directing an AI coding agent.",
      "assignments": [
        "first-build",
        "two-api",
        "reliable-data",
        "ai-build",
        "final-project"
      ]
    },
    {
      "id": "understanding",
      "text": "Understand your application: explain its main parts well enough to evaluate the agent’s work and stay in charge of decisions.",
      "assignments": [
        "first-build",
        "two-api",
        "reliable-data",
        "ai-build",
        "final-project"
      ]
    },
    {
      "id": "design",
      "text": "Design deliberately: choose the intended users, problem, features and interactions instead of accepting the agent’s first proposal.",
      "assignments": [
        "first-build",
        "group-plan",
        "final-project"
      ]
    },
    {
      "id": "collaboration",
      "text": "Collaborate: divide work, maintain a shared understanding and integrate contributions into one product.",
      "assignments": [
        "two-api",
        "reliable-data",
        "ai-build",
        "group-plan",
        "final-project"
      ]
    },
    {
      "id": "communication",
      "text": "Communicate: explain and justify your choices to teammates, users and other audiences.",
      "assignments": [
        "first-build",
        "two-api",
        "reliable-data",
        "ai-build",
        "group-plan",
        "final-project"
      ]
    }
  ],
  "tools": [
    {
      "name": "One coding agent",
      "purpose": "Use the coding agent arranged by the course. Codex is the reference example; another capable coding agent can work. Learn to give context, inspect its plan and check the result.",
      "resource": "codex"
    },
    {
      "name": "GitHub",
      "purpose": "Think of it as version history for code. The agent saves checkpoints and helps integrate work; advanced Git commands are not a learning prerequisite.",
      "resource": "git"
    },
    {
      "name": "Vercel",
      "purpose": "The standard deployment route from Session 1. Let the agent handle deployment, then open and test the resulting website yourself.",
      "resource": "deploy"
    },
    {
      "name": "Public APIs",
      "purpose": "In Session 2, choose two services around your interests. Read each provider’s documentation before relying on a directory entry.",
      "resource": "api-list"
    },
    {
      "name": "A database",
      "purpose": "In Session 3, choose an appropriate store for a small app. Supabase, Firestore and SQLite are options, not three tools you must learn.",
      "resource": "database"
    },
    {
      "name": "Collavibe, from Session 3",
      "purpose": "Connect the project team and repository. Begin a work session in your agent, build normally, then ask the agent to sync a factual handoff.",
      "resource": "collavibe-guide"
    }
  ],
  "setup": [
    "Complete the private intake about your experience, interests, goals and support needs. Instructors use it to choose relevant examples and support; small-project groups are still random.",
    "Bring an app you like and an idea you care about. Bring a résumé or a short biography for your portfolio, with private contact details removed.",
    "Confirm computer, browser, coding-agent, GitHub and Vercel access with the organizer. Ask for setup help before class if needed; never share account passwords.",
    "Use a dedicated project folder. Keep private files and credentials out of prompts, repositories and demonstrations.",
    "Choose text or video preparation according to what helps you learn. The short excerpts below are enough; entire documentation sites are not homework."
  ],
  "policies": [
    {
      "title": "Using AI",
      "text": "Use the agent for implementation, explanations, and test ideas. You choose the scope, confirm consequential actions, inspect results, and write your reflection. State which help you used. An AI draft does not establish understanding or successful testing."
    },
    {
      "title": "Privacy and security",
      "text": "Use fake data, restrict access, and keep server secrets off the client and out of Git. If a credential is exposed, stop using it, notify the organizer, and revoke/rotate it with the account owner. Deleting one screenshot does not revoke a key."
    },
    {
      "title": "Participation and absence",
      "text": "Use a spoken, written, diagram, or demo role to explain your thinking. If you miss class, use its activity brief and arrange a short partner/organizer walkthrough. Agree a revised deadline; never fabricate attendance or peer feedback."
    },
    {
      "title": "Sharing",
      "text": "The showcase can stay within the class. Get agreement before recording, inviting an external audience, publishing a story, or sharing someone else's work. Public portfolios require an explicit preview and publication decision."
    },
    {
      "title": "Feedback, not contribution scores",
      "text": "Use demonstrations, explanations, peer conversations and the suggested checks in each brief to understand progress. Collavibe does not grade effort. There is no required number of commits, prompts, hours logged or forum replies."
    },
    {
      "title": "Tool access and costs",
      "text": "The planned course sponsors coding-agent access. Instructors confirm API credits, provider accounts and hosting arrangements before teaching. Do not assume a chat subscription includes API usage; use the approved course arrangement and a labeled fallback if access fails."
    }
  ],
  "feedbackGuide": [
    {
      "level": "Keep revising",
      "meaning": "An important criterion lacks evidence or the main task fails. Name the missing test/decision and agree a manageable revision."
    },
    {
      "level": "Ready",
      "meaning": "The task and required evidence are present, limits are honest, and the learner can explain a key decision. Optional features are not required."
    },
    {
      "level": "Extend if useful",
      "meaning": "The core is ready. Improve accessibility or investigate a deeper trade-off without expanding everyone else's workload."
    }
  ],
  "apiPairs": [
    {
      "id": "weather-music",
      "title": "Weather → music",
      "difficulty": "Existing project · additional account setup",
      "user": "A listener wants a playlist that responds to the weather in their city.",
      "first": "weather-project",
      "second": "spotify",
      "connection": "Shayan’s Weather-Based Taylor Swift Playlist Generator combines OpenWeatherMap weather with Spotify. The builder chooses a weather-to-mood rule, then uses the music service to find songs and create a playlist. The connection is a product decision, not a natural law about what people should listen to.",
      "scope": "For a first app, show the city, weather and a short song list. Playlist creation can be an extension if the group has the necessary account access. Read the repository as a design example; it contains a notebook, not a verified live website.",
      "pitfall": "The historical setup instructions may be outdated. Spotify authentication, development access and endpoint availability need checking in current documentation. A music embed or hard-coded list alone is not a second API.",
      "fallback": "Use the repository walkthrough to discuss the idea. If Spotify access is unavailable, choose another API pair; do not describe a prerecorded response as a live integration."
    },
    {
      "id": "conditions",
      "title": "Weather + air conditions",
      "difficulty": "Guided route",
      "user": "Someone comparing conditions in a city before planning their day.",
      "first": "weather",
      "second": "air",
      "connection": "Query two Open-Meteo services for matching coordinates and compatible times. Weather and air quality are independent datasets even though they share a provider.",
      "scope": "Start with fixed Philadelphia coordinates and one current result from each. A city search is optional; geocoding does not replace the second substantive API.",
      "pitfall": "A model is not a personal sensor or medical recommendation. Show sources, units, and time; do not label a location universally safe.",
      "fallback": "The starter includes synthetic fixtures and partial-failure controls. They are explicitly not live readings."
    },
    {
      "id": "books",
      "title": "Book discovery + available editions",
      "difficulty": "Independent route",
      "user": "A reader exploring a title and related public-domain editions.",
      "first": "open-library",
      "second": "gutendex",
      "connection": "Search the same title/author in Open Library and Gutendex. Keep result sets distinct unless title, author, and edition evidence justify a match.",
      "scope": "A user-triggered search, a small result limit, and links to provider records. No bulk download or scraping.",
      "pitfall": "Similar titles can be different works. Covers are not identifiers and copyright availability differs by jurisdiction.",
      "fallback": "Use a small attributed example response with its capture date, or fictional records marked as teaching data."
    },
    {
      "id": "own",
      "title": "Choose your own pair",
      "difficulty": "Organizer check required",
      "user": "A person and question you can describe clearly.",
      "first": "api-list",
      "second": "api-list",
      "connection": "Find two candidates in the directory, then verify both through provider docs. Explain which field, time, or context relates the results.",
      "scope": "Read-only HTTPS requests, small results, appropriate terms, no required payment, and no sensitive data. Show one sample request per service before building.",
      "pitfall": "Free, public, no-key, CORS-enabled, and openly licensed are different claims. Verify each instead of trusting the directory or an AI answer.",
      "fallback": "Choose the guided route when access, licensing, browser support, or reliability cannot be established in time."
    }
  ],
  "toolkit": [
    {
      "id": "usage-evidence",
      "title": "Use feedback and usage evidence",
      "text": "Optional Session 7 practice example. In a fictional test of a study planner, 12 participants started a task. Nine saved a plan and only four found the edit action. One participant said, ‘I thought I had to make a new plan.’\n1. Explain what the counts tell you and what they leave uncertain. Report the denominator and the test conditions.\n2. Compare the same edit task in an existing app. Note one difference that might help your user.\n3. Choose one revision and say what evidence would change your mind. Retest the task with two consenting peers. Record outcomes without names.\nUse synthetic counts when you lack permission or a suitable sample. A click count alone does not explain why someone struggled."
    },
    {
      "id": "tool-budget",
      "title": "Plan around tool limits",
      "text": "Before building, identify the coding-agent plan you can use, its usage meter, and any API or hosting limits. Check the provider’s current terms and date your notes. Tokens, requests, and subscription limits can be different measures. Pick one stop condition and one offline or no-key fallback. Ask your organizer before any paid step."
    },
    {
      "id": "peer-tool-comparison",
      "title": "Peer tool comparison",
      "text": "What I was trying to build:\nTool, model, or hosting plan I used (and date):\nOne thing I tested and the result:\nA trade-off or cost I actually observed:\nWhere this comparison might not apply:\nOne question for a peer:"
    },
    {
      "id": "portfolio-project",
      "title": "Project portfolio entry",
      "text": "Project and who it helps:\nTools I used and my role:\nOne decision, an alternative, and why I chose it:\nWhat I checked or changed after feedback:\nOptional project link or captioned demo link:\nWhat I have permission to share:"
    },
    {
      "id": "short-project-demo",
      "title": "Optional short-project share",
      "text": "Introduce the user and purpose.\nShow the main result.\nExplain one decision, surprise or failure.\nInvite a question.\nSmall-project sharing is by volunteers; an instructor also shares their own build."
    },
    {
      "id": "build-brief",
      "title": "Four-sentence brief",
      "text": "The person is…\nThey struggle with…\nThe one action this app supports is…\nI will know it works when…"
    },
    {
      "id": "agent-plan",
      "title": "Plan → Build → Check",
      "text": "Build [one interaction] for [person]. First explain the smallest plan, files/services you would change, and checks to run. Wait for my choice. Use fictional data and no paid services. After a small change, show what changed and what you actually tested. Ask before publishing, spending money, using credentials, or changing unrelated work."
    },
    {
      "id": "api-check",
      "title": "Two-source API check",
      "text": "User question:\nProvider + official docs:\nEndpoint and sample query:\nFields, units, timezone/date, missing values:\nAuthentication, free-use terms, attribution, limits:\nBrowser CORS or fixed server route:\nRelationship to the other dataset:\nTimeout, empty data, partial failure:\nDate checked:"
    },
    {
      "id": "test-matrix",
      "title": "Acceptance matrix",
      "text": "Case | Expected | Actual | Evidence / next change\nMain journey | … | … | …\nEmpty input / results | … | … | …\nMissing field / failed dependency | … | … | …\nOwn / other / logged-out access | … | … | …\nKeyboard and focus | … | … | …\nPhone layout / larger text | … | … | …"
    },
    {
      "id": "charter",
      "title": "Team planning notes",
      "text": "People, interests and ways to contribute:\nIntended user and problem:\nOne main journey and what would make it useful:\nExisting app to analyze before Session 6:\nWhat we will do differently and why:\nWork to start, owners and dependencies:\nRepository access and review agreement:\nCommunication and support needs:\nData sources, costs and known limits:"
    },
    {
      "id": "handoff",
      "title": "Useful handoff",
      "text": "What changed and why:\nFeature/ticket, branch/commit:\nChecks actually run and results:\nRisks and shared assumptions:\nReady for review versus only proposed:\nNext useful action:\nExclude secrets, full conversations, and unverified claims."
    },
    {
      "id": "peer-test",
      "title": "Short user test",
      "text": "Ask permission. Describe the task, not the solution.\nPlease try to [goal] and say what you expect.\nObserve without coaching.\nWhat happened and what confused the person?\nWhat will change, and why?\nKeep an anonymous note. No private details or recording without agreement."
    },
    {
      "id": "showcase",
      "title": "Final presentation outline",
      "text": "Who the app is for and what problem it addresses.\nA demonstration of one working journey.\nHow the main parts connect.\nOne product decision and an alternative you considered.\nWhat changed during the build and what you checked.\nHow the team coordinated and what remains unfinished.\nSuggested slot: 8 minutes presenting plus 5 minutes of questions; instructors confirm the running order."
    },
    {
      "id": "app-analysis",
      "title": "Existing-app analysis",
      "text": "Existing app and link:\nWho it is for and what problem it solves:\nWalk through one relevant user journey:\nFeatures that matter for that journey:\nOne design choice we would keep, change or avoid:\nOur intended users and why they might choose our version:\nWhat we are assuming and still need to learn:\nOur current prototype and next step:"
    },
    {
      "id": "forum-experience",
      "title": "Share a building experience",
      "text": "What I was trying to make:\nWhat I tried, with the tool/version and context if relevant:\nWhat happened:\nWhat I learned, would recommend or am still stuck on:\nA link or screenshot I have permission to share:"
    }
  ],
  "glossary": [
    [
      "Coding agent",
      "AI that uses tools to inspect or change a project. You choose the direction and verify the result."
    ],
    [
      "Frontend / backend",
      "The browser interface versus server-side behavior and data access."
    ],
    [
      "API",
      "A documented way for software to request data or an action from a service."
    ],
    [
      "JSON",
      "A common text format for structured data. Inspect fields and values, not just the screen."
    ],
    [
      "Database",
      "Structured storage with rules about reading and changing records."
    ],
    [
      "Authentication / authorization",
      "Establishing which user acts versus deciding what they may access."
    ],
    [
      "Row Level Security",
      "Database policies that restrict which rows a caller can read or change."
    ],
    [
      "Repository / commit",
      "Tracked project history and a named checkpoint of changes."
    ],
    [
      "Branch / pull request",
      "A separate line of work and a proposed integration for review."
    ],
    [
      "Deployment",
      "A running version in a specific environment. Preview and production differ."
    ],
    [
      "MCP",
      "A protocol for calling a service's declared tools, not automatic access to every file/chat."
    ],
    [
      "Handoff",
      "A short factual record that lets another person continue."
    ],
    [
      "Fixture",
      "Saved or synthetic data for testing. Label it so it is not mistaken for current live data."
    ]
  ],
  "instructor": {
    "model": "Plan for 20–24 adult beginners, rotating random groups of 2–3 for Sessions 2–4, then self-selected final teams of about 4. Arrange enough instructor support for varied experience. Eight weekly meetings are two hours each.",
    "preflight": [
      "Confirm eight class dates, venue, timezone, access arrangements and any actual submission deadlines. None are implied by the relative milestones.",
      "Confirm sponsored coding-agent access and an instructor-supported API arrangement for Session 4. Prepare a backup demonstration for network or quota failures.",
      "Choose example apps after reading learner interests. Random small-group allocation remains separate from the intake survey.",
      "Decide the level of hands-on API/database work and whether a shared dataset is helpful. A guided screen demonstration is an option; programming syntax is not the learning goal.",
      "Build an instructor example for each project, including a mistake or revision to discuss. Provide whiteboards or a digital sketch alternative.",
      "Check provider documentation, limits and links before class. Use fictional data and keep credentials off projected screens.",
      "Arrange six presentation slots for a typical 24-person cohort, then adjust if team numbers differ. Confirm accessible roles and any outside audience or recording separately."
    ],
    "support": [
      {
        "problem": "A learner cannot explain the request",
        "response": "Return to person/problem/action/check. Ask them to predict the result before prompting again."
      },
      {
        "problem": "The agent expands the scope",
        "response": "Stop and restore the smallest agreed plan. Limit changes to one testable interaction."
      },
      {
        "problem": "An API fails or is browser-blocked",
        "response": "Inspect the response and provider docs once, then use labeled fixtures or the guided pair. Do not fake a live success."
      },
      {
        "problem": "An access rule blocks the demo",
        "response": "Check caller and policy with fictional records. Keep security on; never put a service key in the frontend."
      },
      {
        "problem": "One person dominates the group",
        "response": "Rotate explanation, testing, review, and implementation. Offer support instead of ranking counts."
      },
      {
        "problem": "Someone misses class or needs another format",
        "response": "Use text/activity alternatives, a walkthrough, and an agreed deadline. Do not equate attendance with understanding."
      },
      {
        "problem": "The plan will not fit",
        "response": "Keep one journey and three checks. Remove features while retaining tests and collaboration evidence."
      }
    ],
    "feedback": "Ask learners to trace one part of their app, explain a decision and show a result. Use the suggested evidence checks to guide feedback, not as an invented grade scheme. Let learners identify where AI made a choice they did not notice. Never infer learning or effort from commit counts.",
    "rationale": "The sequence follows the updated eight-session workshop plan. Start with a personally meaningful portfolio, then APIs, databases and AI integration in three different small groups. Debrief the first collaboration before introducing Collavibe in Session 3. Session 5 is primarily team formation; existing-app analysis is homework shared in Session 6. Sessions 6–7 protect build time; Session 8 is a separate final showcase."
  },
  "planNote": "The session sequence, projects, grouping and Session 3 introduction of Collavibe follow the updated workshop plan. Timed agendas, resource excerpts and example app ideas below make that plan teachable; they are suggested routes, not extra compulsory topics. The depth of hands-on API/database work and any shared Session 3 dataset remain for instructors to decide.",
  "databaseOptions": [
    {
      "name": "Supabase / Postgres",
      "resource": "database",
      "model": "Tables, rows and relationships",
      "fit": "A shared reading list, event sign-ups or a small inventory app where records relate to one another.",
      "try": "Create one small table, add a fictional record, read it in the app, edit it and reload. Inspect the same record in the dashboard.",
      "tradeoff": "Hosted database and authentication can support a shared app. Access policies still need to match who may read or edit. Use a new course project; check the current plan limits."
    },
    {
      "name": "Cloud Firestore",
      "resource": "firestore",
      "model": "Collections of documents",
      "fit": "A shared project board or notes app where each item is a small document.",
      "try": "Add a document, fetch it into the app and change one field. Explain the collection/document structure in a sketch.",
      "tradeoff": "A different model from relational tables. Configure security rules before sharing; permissive test mode is not a finished access policy. Check quotas and billing conditions."
    },
    {
      "name": "SQLite",
      "resource": "sqlite",
      "model": "A database stored in a file",
      "fit": "A small local prototype that needs real tables without a hosted database account.",
      "try": "Save and query a few fictional records through a local backend. Close and reopen the app to test persistence.",
      "tradeoff": "Good for a local learning route. A local database file does not automatically become a shared, durable cloud database when a frontend is deployed to Vercel. Choose hosted storage for that requirement."
    }
  ],
  "examples": [
    {
      "title": "Weather-Based Taylor Swift Playlist Generator",
      "url": "https://github.com/shayanahmad7/Weather-Mood-TaylorSwift-Playlist",
      "label": "Repository / notebook",
      "description": "An existing project by Shayan Ahmad, Ian Chen and Jessica Yu. Read the README to follow city → weather → chosen mood rule → songs → playlist. A live deployment was not verified. Use it to discuss the connection between two APIs, not as a current setup guide.",
      "session": 2
    }
  ],
  "collavibeWorkflow": [
    {
      "title": "Connect once, from Session 3",
      "text": "Create or join the project team, connect its GitHub repository and use Connect agent. Each person signs in through their own account. Confirm the team returned by the agent; connecting a repository on the website alone does not switch an existing MCP connection."
    },
    {
      "title": "Start a work session",
      "text": "Tell the agent: “Start a Collavibe session for this repository. Read the shared context and show me relevant work.” It inspects Git, records a starting checkpoint and calls start_collaboration_session. You choose an existing feature or describe a new one."
    },
    {
      "title": "Build and discuss normally",
      "text": "A work session can include many prompts, changes, tests and commits. The agent implements; you make product decisions and coordinate with teammates. Use the shared map, comments and reviewed tickets when dependencies change."
    },
    {
      "title": "Finish and sync",
      "text": "Tell the agent: “Sync this Collavibe session. Summarize what changed, why, what we tested and what remains.” It sends a concise handoff and exact Git commit range through sync_collaboration_session. This does not itself commit or push code."
    },
    {
      "title": "Read the handoff together",
      "text": "Open the project map and session entry. Check the summary, contributor, decisions and commit links. Correct an inaccurate summary with the agent. Write your own learning journal and respond to teammates; the agent should not invent your reflection."
    }
  ],
  "theories": [
    {
      "name": "Activity theory",
      "connection": "Session 2 exposes coordination problems before Session 3 introduces a new tool. Discuss how Collavibe changes communication and division of work. This is a limited design connection, not a claim that an eight-week course reproduces a full expansive-learning intervention.",
      "source": "Greeno & Engeström (2014); Kain & Wardle (2010)"
    },
    {
      "name": "Computer-supported collaborative learning",
      "connection": "Maps, handoffs, journals with replies and human-reviewed tickets support a shared understanding. Teams still need to talk about their decisions; a tool alone does not establish collaboration.",
      "source": "Yoon et al. (2020); Penuel et al. (2026)"
    },
    {
      "name": "Constructionism",
      "connection": "Build meaningful, shareable artifacts. Learners make and explain design choices while the agent handles implementation. A working AI-generated artifact alone is not evidence of learning.",
      "source": "Papert & Harel (1991); Kafai (2006); Peppler et al. (2025)"
    },
    {
      "name": "Andragogy",
      "connection": "Use adult learners’ goals and experience to choose relevant examples. Ask why a concept matters for their own app and offer targeted help as they build.",
      "source": "Chametzky (2018)"
    },
    {
      "name": "Funds of identity",
      "connection": "The first portfolio expresses the learner’s interests, experiences and aspirations. Later project choices can grow from those interests.",
      "source": "Esteban-Guitart (2021)"
    },
    {
      "name": "Human in the loop",
      "connection": "Keep goal-setting, product choices and evaluation with learners. Ask what they delegated and what they can now explain, rather than inferring understanding from output quality.",
      "source": "Cardona et al. (2023); Mills et al. (2024); Zhou et al. (2023); Järvelä et al. (2025)"
    },
    {
      "name": "Social capital and professional learning networks",
      "connection": "Rotating groups, instructor builds, the experience forum and later AI updates help learners find people and expertise they can return to.",
      "source": "Yoon et al. (2020); Willet (2024)"
    },
    {
      "name": "Dialogic learning",
      "connection": "Presentations and existing-app analysis give people something concrete to question, compare and explain. Respond to another person’s reasoning instead of only displaying a result.",
      "source": "Reisman et al. (2018); Liu et al. (2026)"
    }
  ]
}