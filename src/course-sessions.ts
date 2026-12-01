export const sessions = [
  {
    "number": 1,
    "title": "Start with your own portfolio",
    "outcome": "A first website you can direct, explain and share.",
    "mode": "Solo project",
    "concepts": [
      "Giving an agent context",
      "Plans, computer use and skills",
      "GitHub checkpoints",
      "Vercel deployment"
    ],
    "architecture": [
      "Your context",
      "Agent + your choices",
      "Portfolio files",
      "Live website"
    ],
    "preparation": [
      {
        "resourceId": null,
        "minutes": 10,
        "task": "Bring a short biography or résumé with private details removed. Choose two things you want someone to learn about you."
      },
      {
        "resourceId": "agent-video",
        "minutes": 10,
        "task": "Watch the specified agent demonstration or use the text alternative. Notice when the person gives direction and checks a result."
      },
      {
        "resourceId": "codex",
        "minutes": 10,
        "task": "Confirm the course agent is ready with instructor help. You do not need to complete a coding tutorial."
      }
    ],
    "agenda": [
      {
        "minutes": 25,
        "task": "Introductions and interests",
        "guide": "Introduce yourself, an app you like and something you want to build. Instructors use these examples throughout the course.",
        "output": "A purpose for learning."
      },
      {
        "minutes": 25,
        "task": "Instructor builds a portfolio",
        "guide": "Start from personal context. Show the prompt, plan, first result and a revision. Explain computer use and skills when they arise; show the limits of permissions.",
        "output": "A visible example of directing an agent."
      },
      {
        "minutes": 15,
        "task": "Save and publish",
        "guide": "Explain GitHub as version history and Vercel as the standard hosting route. The agent handles the commands; learners identify the saved checkpoint and live URL.",
        "output": "An understandable save-and-deploy cycle."
      },
      {
        "minutes": 10,
        "task": "Break",
        "guide": "Resolve account/setup problems with support.",
        "output": "Time away from the screen."
      },
      {
        "minutes": 30,
        "task": "Plan and try your page",
        "guide": "Choose what to show and sketch a layout. Ask the agent for a first version, then compare it with your intention. Instructors circulate.",
        "output": "A brief and a starting page."
      },
      {
        "minutes": 15,
        "task": "Explain a choice and launch the assignment",
        "guide": "Invite a few examples. Preview APIs, databases, AI integration and security as concepts to come.",
        "output": "A clear at-home portfolio task."
      }
    ],
    "activity": "Build a static personal portfolio at home. Use your own interests, experience and work rather than a fictional business. Decide what visitors should notice first. The first version does not need a backend, login, database or chatbot.",
    "prompts": [
      "What context helped the agent represent you accurately?",
      "Which design choice was yours, and which did the agent make without asking?"
    ],
    "exitCheck": "Point to the project folder, saved checkpoint and preview or live page. Explain one change you asked for and why.",
    "between": "Finish the personal portfolio and add a short account of a choice you made. Bring it to Session 2; learners may volunteer to present. Share a firsthand experience on the cohort forum.",
    "assignmentIds": [
      "first-build"
    ],
    "resources": [
      "agent-video",
      "codex",
      "git-video",
      "deploy"
    ],
    "theory": [
      "Constructionism",
      "Andragogy",
      "Funds of identity",
      "Human in the loop"
    ],
    "demo": "Use an instructor’s own résumé or interests to create a page live. Keep the first imperfect version visible long enough to discuss what you would change. Show a real saved checkpoint and deployment, not a pre-made result described as live.",
    "examples": [
      "A student’s project portfolio",
      "A community organizer’s interests and activities",
      "A small-business owner’s background and selected work"
    ],
    "facilitator": "Give introductions real time. Do not turn setup into a Git lecture. Model a mistake and how you inspect it. Offer plain-language explanations and targeted support; sponsorship arrangements must be confirmed before learners need access."
  },
  {
    "number": 2,
    "title": "Connect two APIs",
    "outcome": "One app that uses two services for a coherent purpose.",
    "mode": "Random pairs or trios · no Collavibe yet",
    "concepts": [
      "Frontend and backend",
      "Internal and external APIs",
      "Requests, responses and JSON",
      "API keys"
    ],
    "architecture": [
      "User action",
      "Your app",
      "API A + API B",
      "A combined result"
    ],
    "preparation": [
      {
        "resourceId": "http-video",
        "minutes": 10,
        "task": "Watch or read the HTTP explanation. Focus on a request, response and status, not memorizing protocol details."
      },
      {
        "resourceId": "api-list",
        "minutes": 10,
        "task": "Browse categories related to your interests. Bring two possible APIs and open their provider documentation."
      },
      {
        "resourceId": null,
        "minutes": 5,
        "task": "Have your portfolio ready if you would like to volunteer for a short demonstration."
      }
    ],
    "agenda": [
      {
        "minutes": 15,
        "task": "Portfolio sharing",
        "guide": "Invite volunteers and an instructor to show their own portfolios, including one decision or revision.",
        "output": "Different ways to solve the same assignment."
      },
      {
        "minutes": 20,
        "task": "Sketch the big picture",
        "guide": "Draw browser/frontend, backend and an external service. Explain that an API can connect your frontend to your backend as well as your app to another service.",
        "output": "A shared request-to-screen sketch."
      },
      {
        "minutes": 20,
        "task": "See two services working together",
        "guide": "Walk through the weather/music example or the no-key weather/air starter. Inspect one returned field and show how the screen uses it. Explain where any key belongs.",
        "output": "A concrete two-API example."
      },
      {
        "minutes": 10,
        "task": "Break",
        "guide": "Ask for help checking provider access.",
        "output": "Time to reset."
      },
      {
        "minutes": 40,
        "task": "Choose a pair and start the group app",
        "guide": "Randomly form groups of 2–3. Choose a user and two APIs, sketch their relationship and start building. Coordinate using ordinary conversation and GitHub, without Collavibe.",
        "output": "A shared idea and first requests."
      },
      {
        "minutes": 15,
        "task": "Compare results and name coordination questions",
        "guide": "Explain what each service contributes. Note where separate agents or unclear ownership caused confusion.",
        "output": "A plan for the at-home group build."
      }
    ],
    "activity": "Connect two APIs in your app and display their data together or let one result affect how the other is used. Your group chooses the topic. A weather result shaping a music selection is one example; a city view combining weather and air conditions is another.",
    "prompts": [
      "Why do these two services belong in this app?",
      "Where does the information travel, and what happens if one response is missing?",
      "How did you know what your teammate and their agent had changed?"
    ],
    "exitCheck": "Trace one real or clearly labeled sample response to the screen. Explain the purpose of both APIs and one coordination issue to revisit.",
    "between": "Complete the two-API app with your current group. Record what coordination was like without Collavibe. Small-project demonstrations in Session 3 are voluntary.",
    "assignmentIds": [
      "two-api"
    ],
    "resources": [
      "api-list",
      "web",
      "http-video",
      "network",
      "weather-project",
      "weather",
      "air",
      "open-library",
      "gutendex"
    ],
    "theory": [
      "Constructionism",
      "Human in the loop",
      "Social capital and professional learning networks"
    ],
    "demo": "Show city → weather → a chosen mood rule → music. Ask who decided the mood rule. For a simpler live route, show two Open-Meteo datasets in the existing starter and switch one to a simulated failure.",
    "examples": [
      "Weather-informed music selection",
      "Weather and air conditions for one city",
      "Book discovery using Open Library and Gutendex"
    ],
    "facilitator": "Do not introduce Collavibe during this project. Let groups experience ordinary coordination and debrief actual difficulties rather than manufacture failure. The depth of manual requests is adjustable: one guided request or a narrated demo is enough to discuss the response."
  },
  {
    "number": 3,
    "title": "Store data and build together",
    "outcome": "A database-backed app and a first useful Collavibe handoff.",
    "mode": "New random pairs or trios · Collavibe starts",
    "concepts": [
      "Tables or documents",
      "Saving and retrieving records",
      "Frontend/backend/database connections",
      "Shared context and handoffs"
    ],
    "architecture": [
      "Screen action",
      "Backend / data API",
      "Database",
      "Saved result after reload"
    ],
    "preparation": [
      {
        "resourceId": "database-video",
        "minutes": 10,
        "task": "Watch the first ten minutes or read the opening transcript. Look for tables, rows, columns and questions stored data can answer."
      },
      {
        "resourceId": null,
        "minutes": 10,
        "task": "Bring your two-API result and one concrete coordination problem: a lost decision, overlapping change or missing context."
      },
      {
        "resourceId": "database",
        "minutes": 5,
        "task": "Look at the database overview. Choose a small type of information your next app might save."
      }
    ],
    "agenda": [
      {
        "minutes": 20,
        "task": "Share builds and discuss collaboration",
        "guide": "Invite small-project volunteers. Ask what actually became difficult when each person used their own agent. Gather the class’s examples before showing a new tool.",
        "output": "Problems named by learners."
      },
      {
        "minutes": 20,
        "task": "Introduce Collavibe in response",
        "guide": "Show the shared project map, session handoff, personal journal with replies and human-reviewed tickets. Demonstrate a start and sync in an agent.",
        "output": "A tool connected to an experienced need."
      },
      {
        "minutes": 20,
        "task": "Follow a saved record",
        "guide": "Draw a database into the architecture. Save, read and edit one fictional record. Inspect it in the database view and after a reload.",
        "output": "An explanation of persistence."
      },
      {
        "minutes": 10,
        "task": "Break",
        "guide": "Help groups confirm their own account access.",
        "output": "Time to reset."
      },
      {
        "minutes": 35,
        "task": "New groups, new database app",
        "guide": "Randomly regroup. Choose a database option and a small app, sketch the data and begin with Collavibe. Instructors support a guided query or demonstration according to learner needs.",
        "output": "A first persistent feature and shared context."
      },
      {
        "minutes": 15,
        "task": "Sync and read a handoff",
        "guide": "Ask the agent to summarize actual changes and checks. A teammate reads the entry and says what they could do next.",
        "output": "A handoff someone else can use."
      }
    ],
    "activity": "Build any small app that uses a real database. Start with a few fictional records and one save/read flow. Supabase, Firestore and SQLite are options below. Whether instructors supply a shared dataset is still open; use a tiny self-created dataset unless a course dataset is provided.",
    "prompts": [
      "What must remain when the page closes?",
      "Who should be able to read or change this information?",
      "What did the handoff explain that a commit title did not?"
    ],
    "exitCheck": "Show a saved record and explain where it lives. Open the Collavibe session entry and check that its summary matches what happened.",
    "between": "Complete the database app in the new group. Use Collavibe for work sessions and add your own short learning note. Prepare to explain the data flow and one access decision.",
    "assignmentIds": [
      "reliable-data"
    ],
    "resources": [
      "database-video",
      "database",
      "firestore",
      "sqlite",
      "rls",
      "collavibe-guide"
    ],
    "theory": [
      "Activity theory",
      "Computer-supported collaborative learning",
      "Human in the loop"
    ],
    "demo": "Save a fictional reading-list item, reload, then find the record in the database. In a separate coding session, show how a teammate uses a handoff to understand the change. Explain the difference between local storage, a database and a simulation.",
    "examples": [
      "A shared reading list",
      "A small event sign-up list with fictional attendees",
      "An inventory of borrowed items"
    ],
    "facilitator": "Keep implementation details proportionate. Do not make a full authentication system or advanced SQL a surprise requirement. Discuss access rules when relevant; the existing SQL policy lab is optional deeper practice, not a replacement for a database app."
  },
  {
    "number": 4,
    "title": "Add AI to an app, with control",
    "outcome": "An app with a useful AI feature and understandable boundaries.",
    "mode": "New random pairs or trios",
    "concepts": [
      "Coding with AI versus AI inside an app",
      "Model API input and output",
      "Server-side secrets",
      "Limits and failures"
    ],
    "architecture": [
      "User input",
      "Your server + secret key",
      "Model API",
      "Output you evaluate"
    ],
    "preparation": [
      {
        "resourceId": "ai-api",
        "minutes": 10,
        "task": "Read the quickstart’s request/response flow with your agent. Identify what runs on the server; syntax is not something to memorize."
      },
      {
        "resourceId": "secrets",
        "minutes": 10,
        "task": "Read how environment variables are configured. Be able to distinguish server secrets from values sent to the browser."
      },
      {
        "resourceId": null,
        "minutes": 5,
        "task": "Bring one idea where an AI feature would help a person, and one situation where its output could be wrong."
      }
    ],
    "agenda": [
      {
        "minutes": 15,
        "task": "Database project sharing",
        "guide": "Volunteers and an instructor show their apps, a saved record and a design choice.",
        "output": "Examples of persistence."
      },
      {
        "minutes": 20,
        "task": "Build a small AI feature live",
        "guide": "Show a narrow chatbot or text assistant. Trace the input through the app backend to the model and back. Compare this with the coding agent that builds the app.",
        "output": "The two different roles of AI."
      },
      {
        "minutes": 20,
        "task": "Security and reliability walkthrough",
        "guide": "Show secret configuration without revealing values. Try ambiguous input and a failed request. Discuss costs, rate limits, what data is sent and who judges the response.",
        "output": "Concrete boundaries for the feature."
      },
      {
        "minutes": 10,
        "task": "Break",
        "guide": "Confirm an instructor-approved API or demo route.",
        "output": "Time to reset."
      },
      {
        "minutes": 40,
        "task": "New groups build an AI app",
        "guide": "Randomly regroup again. Choose a narrow user task, start a Collavibe session and test a first feature. Learners decide its behavior; agents implement.",
        "output": "A small AI interaction with checks."
      },
      {
        "minutes": 15,
        "task": "Introduce the final project",
        "guide": "Explain the final team app and Session 5 team formation. Ask learners to consider interests and possible collaborators, without assigning teams now.",
        "output": "A clear final-project invitation."
      }
    ],
    "activity": "Build an app that uses an AI service, such as a chatbot with a defined purpose. Decide what it should and should not do, and test a response the model may get wrong. Use the course-approved API arrangement. If access fails, label a simulation and arrange a later real integration check rather than claiming it works.",
    "prompts": [
      "What is the AI feature doing for this user?",
      "What should the person decide instead of the model?",
      "Where is the key, and what happens when a request fails?"
    ],
    "exitCheck": "Explain the difference between the agent that wrote your app and the model your app calls. Show one checked result and one limitation.",
    "between": "Finish the AI group project and its handoff. Add it to your portfolio. Think about a final-project problem and people with complementary interests before Session 5.",
    "assignmentIds": [
      "ai-build"
    ],
    "resources": [
      "ai-api",
      "secrets",
      "collavibe-guide"
    ],
    "theory": [
      "Human in the loop",
      "Constructionism",
      "Computer-supported collaborative learning"
    ],
    "demo": "Make a narrow assistant for rewriting a fictional event description. Show a useful response, a response that ignores a constraint and an unavailable-service state. Ask learners which behavior should change and why.",
    "examples": [
      "A chatbot answering questions about a fictional event",
      "A writing assistant for a specific audience",
      "A tool that proposes categories for a small set of sample notes"
    ],
    "facilitator": "Do not require an additional personal subscription or assume API credits exist. Confirm course access before class. Keep secrets server-side. Final-project formation is introduced here but primarily happens next session."
  },
  {
    "number": 5,
    "title": "Find your final team and choose a direction",
    "outcome": "A self-selected team with a shared problem to explore.",
    "mode": "Self-selected teams · about four people",
    "concepts": [
      "Interests and complementary experience",
      "Intended users and product scope",
      "Shared planning",
      "Existing-app analysis"
    ],
    "architecture": [
      "Your interests",
      "A shared user problem",
      "One useful journey",
      "A team plan"
    ],
    "preparation": [
      {
        "resourceId": null,
        "minutes": 10,
        "task": "Bring a short description of a problem you want to explore, who faces it and an app already in that space."
      },
      {
        "resourceId": null,
        "minutes": 10,
        "task": "Review what you enjoyed or found difficult in the rotating groups. Think about how you would like to contribute."
      },
      {
        "resourceId": null,
        "minutes": 5,
        "task": "Update your interest information if it has changed. Instructors can help connect people; learners choose their final teams."
      }
    ],
    "agenda": [
      {
        "minutes": 10,
        "task": "Voluntary AI-app sharing",
        "guide": "Invite a few builders and an instructor to share one useful feature or lesson.",
        "output": "Ideas from the previous project."
      },
      {
        "minutes": 20,
        "task": "Share interests and meet possible teammates",
        "guide": "Briefly introduce problems and interests, then move around the room to talk. Instructors help people find connections.",
        "output": "Possible collaborators."
      },
      {
        "minutes": 25,
        "task": "Form teams and agree a problem",
        "guide": "Learners choose teams of about four. Discuss different experience levels and ways to participate.",
        "output": "A team and a shared direction."
      },
      {
        "minutes": 10,
        "task": "Break",
        "guide": "Support anyone still finding a team.",
        "output": "A supported transition."
      },
      {
        "minutes": 25,
        "task": "Sketch the intended application",
        "guide": "Use a whiteboard or digital sketch for users, main journey and rough screens. Explain choices to one another before building.",
        "output": "A first shared design."
      },
      {
        "minutes": 20,
        "task": "Plan the existing-app analysis",
        "guide": "Choose an existing application to examine at home. Look at its users, features and product fit; decide what evidence you need for your own idea.",
        "output": "An app to analyze and questions to investigate."
      },
      {
        "minutes": 10,
        "task": "Connect the team and agree next steps",
        "guide": "Confirm project access, communication and initial tasks. Set up Collavibe in the final team.",
        "output": "A manageable start."
      }
    ],
    "activity": "This session is mainly for connecting learners into teams, not rushing through a technical lecture. Choose one problem you care about together. The existing-app analysis is homework, presented with progress in Session 6; begin building between these meetings.",
    "prompts": [
      "Who are we building for, and what would make this useful?",
      "What do we want to keep, change or avoid in the existing app?",
      "What can each person contribute, and where do we need help?"
    ],
    "exitCheck": "Each team names its intended user, first journey, app to analyze and next step. Confirm everyone can access the shared project.",
    "between": "Analyze the chosen existing app: users, main journey, meaningful features, product–market fit and how your version would differ. Start a narrow prototype and prepare to show analysis plus progress in Session 6.",
    "assignmentIds": [
      "group-plan",
      "final-project"
    ],
    "resources": [
      "collavibe-guide",
      "git"
    ],
    "theory": [
      "Andragogy",
      "Social capital and professional learning networks",
      "Dialogic learning"
    ],
    "demo": "An instructor briefly analyzes a familiar app by following one user journey, pointing out a design choice and an alternative. Commercial popularity is not evidence that every choice suits your users.",
    "examples": [
      "A study coordination tool",
      "A small community resource directory",
      "A simple tool for a workplace or hobby group"
    ],
    "facilitator": "Use interest information to guide connections, not assign final teams algorithmically. Group size is approximate. Avoid inventing interviews, validation or evidence a team has not collected."
  },
  {
    "number": 6,
    "title": "Explain the idea, then build",
    "outcome": "Feedback on the existing-app analysis and a working first journey.",
    "mode": "Final teams",
    "concepts": [
      "Existing-app analysis",
      "Explaining product choices",
      "Integrating contributions",
      "Current AI tools"
    ],
    "architecture": [
      "Existing app analysis",
      "Your design choices",
      "Build + feedback",
      "A shared working journey"
    ],
    "preparation": [
      {
        "resourceId": null,
        "minutes": 15,
        "task": "Prepare a concise presentation of your existing-app analysis and current prototype. Show the user, important features, how yours differs and what you still need to learn."
      },
      {
        "resourceId": null,
        "minutes": 5,
        "task": "Read your team’s recent Collavibe handoffs and agree the next useful change."
      }
    ],
    "agenda": [
      {
        "minutes": 35,
        "task": "Teams present analysis and progress",
        "guide": "Every team shares the existing app, its own direction and current build. For six teams, use about five minutes each and five for transitions; adjust to the cohort.",
        "output": "Peer questions and a clearer direction."
      },
      {
        "minutes": 10,
        "task": "What is new in AI this week?",
        "guide": "An instructor or learner shows one relevant tool or change using current primary sources and an actual example.",
        "output": "A dated, contextual comparison."
      },
      {
        "minutes": 10,
        "task": "Break",
        "guide": "Choose which feedback needs discussion.",
        "output": "Time to reset."
      },
      {
        "minutes": 50,
        "task": "Build and integrate",
        "guide": "Use Collavibe context to choose work. Instructors circulate; teams review a contribution and try the whole user journey together.",
        "output": "A tested increment."
      },
      {
        "minutes": 15,
        "task": "Compare the plan with the result",
        "guide": "Show one design revision, check the handoffs and agree next work.",
        "output": "Shared understanding of progress."
      }
    ],
    "activity": "Use the existing-app analysis to make a deliberate product choice, then build it. A useful comparison explains why a design fits your users; it does not copy a large feature list. Ask the agent to research or summarize when helpful, then judge the evidence yourselves.",
    "prompts": [
      "Which comparison changed our plan?",
      "What did our users need that the existing app did not address?",
      "Can another teammate explain how this change fits the whole app?"
    ],
    "exitCheck": "Show one working part of the shared journey and a handoff that explains the choice behind it.",
    "between": "Continue the final build, integrate contributions and try it with someone who has not built that part. Prepare a progress update for Session 7. Keep the portfolio and experience forum current.",
    "assignmentIds": [
      "group-plan",
      "final-project"
    ],
    "resources": [
      "collavibe-guide",
      "accessibility"
    ],
    "theory": [
      "Dialogic learning",
      "Human in the loop",
      "Computer-supported collaborative learning"
    ],
    "demo": "Show one instructor project decision that changed after feedback. For the AI update, state what was tested and when rather than presenting promotional claims as evidence.",
    "examples": [
      "Compare two sign-up flows for your intended users",
      "Explain why a smaller feature set is more useful",
      "Show how a peer question changed a screen or data choice"
    ],
    "facilitator": "Protect build time. A suggested six-team sharing block is not a fixed grading schedule. Keep AI updates tied to learner needs rather than adding a new required tool each week."
  },
  {
    "number": 7,
    "title": "Build, test and prepare to share",
    "outcome": "A clearer, more reliable app and an explainable build process.",
    "mode": "Final teams",
    "concepts": [
      "Progress sharing",
      "Testing the whole journey",
      "Reasoning about failures",
      "Presentation preparation"
    ],
    "architecture": [
      "Progress",
      "A test or peer observation",
      "A reasoned revision",
      "Presentation evidence"
    ],
    "preparation": [
      {
        "resourceId": null,
        "minutes": 10,
        "task": "Prepare a short progress update: what changed, a decision, and the main thing you need feedback on."
      },
      {
        "resourceId": "accessibility",
        "minutes": 10,
        "task": "Try a few checks on your app: keyboard, readable text and a phone-sized screen. Bring one result, not a general claim of accessibility."
      }
    ],
    "agenda": [
      {
        "minutes": 25,
        "task": "Team progress updates",
        "guide": "Each team shows progress and asks a useful question. Discuss reasoning as well as finished features.",
        "output": "A specific next step for each team."
      },
      {
        "minutes": 10,
        "task": "What is new in AI this week?",
        "guide": "Compare one relevant tool or development using a firsthand test or primary documentation.",
        "output": "A useful, qualified update."
      },
      {
        "minutes": 10,
        "task": "Break",
        "guide": "Decide what needs attention before the showcase.",
        "output": "Time to reset."
      },
      {
        "minutes": 55,
        "task": "Build, test and revise",
        "guide": "Work on the main journey, test failures and ask peers to try it. Revisit the architecture sketch after changes. Sync actual work through Collavibe.",
        "output": "A more reliable shared app."
      },
      {
        "minutes": 20,
        "task": "Prepare the presentation",
        "guide": "Choose a demo journey, an important decision and evidence of a revision. Agree everyone’s role and prepare a backup if a live service fails.",
        "output": "A presentation plan."
      }
    ],
    "activity": "This is a normal build session with progress sharing and an AI update, not an early final showcase. Use feedback to choose the next change. When an API, database or model is involved, explain its role and test what the app does when it fails.",
    "prompts": [
      "What did a test reveal that the finished screen concealed?",
      "Which decision did the agent make that we should revisit?",
      "What can we demonstrate honestly, and what is still unfinished?"
    ],
    "exitCheck": "Show one checked change and explain its reason. A teammate should be able to identify the next action from the shared handoff.",
    "between": "Prepare the final team presentation for Session 8. Finish and test a small coherent journey; document known limitations. Add your project and role to your portfolio. Exact submission deadlines come from the organizer.",
    "assignmentIds": [
      "final-project"
    ],
    "resources": [
      "accessibility",
      "collavibe-guide",
      "deploy"
    ],
    "theory": [
      "Human in the loop",
      "Constructionism",
      "Computer-supported collaborative learning"
    ],
    "demo": "Show a failed request, a confusing label or a mobile-layout problem in an instructor’s own project, then explain how a test changes the design. Use the feedback worksheet if useful; invented counts stay labeled as examples.",
    "examples": [
      "An empty state that explains what to do next",
      "A failed API request with a useful fallback",
      "A teammate following the app without seeing the original chat"
    ],
    "facilitator": "Do not rank effort by commits, sessions or time. Ask for explanations and evidence. Scope down unfinished extras before sacrificing the main journey or a learner’s participation."
  },
  {
    "number": 8,
    "title": "Present the final project",
    "outcome": "Every team shares its app, reasoning and collaborative process.",
    "mode": "All final teams present",
    "concepts": [
      "Demonstrating a product",
      "Explaining decisions",
      "Responding to questions",
      "Continuing after the course"
    ],
    "architecture": [
      "User + problem",
      "Working app",
      "Decisions + evidence",
      "Feedback + next steps"
    ],
    "preparation": [
      {
        "resourceId": null,
        "minutes": 15,
        "task": "Rehearse your team presentation. Agree roles, choose a working journey and make a backup walkthrough if the network fails."
      },
      {
        "resourceId": null,
        "minutes": 10,
        "task": "Check your portfolio includes all course projects. Describe your own role and one thing you can now explain."
      }
    ],
    "agenda": [
      {
        "minutes": 10,
        "task": "Set up and agree how to give feedback",
        "guide": "Confirm running order, presentation roles and any recording agreement.",
        "output": "An inclusive showcase."
      },
      {
        "minutes": 39,
        "task": "First three team presentations",
        "guide": "Suggested six-team format: eight minutes of demonstration and explanation plus five minutes of questions per team.",
        "output": "Products and design reasoning."
      },
      {
        "minutes": 10,
        "task": "Break",
        "guide": "Prepare the remaining teams.",
        "output": "Time to reset."
      },
      {
        "minutes": 39,
        "task": "Remaining three team presentations",
        "guide": "Use the same presentation and question time. Adjust the format openly if the cohort has a different number of teams.",
        "output": "Every team has presented."
      },
      {
        "minutes": 17,
        "task": "Reflect across projects",
        "guide": "Discuss what learners now understand, what they delegated to AI and how working together changed their decisions.",
        "output": "Personal and shared learning observations."
      },
      {
        "minutes": 5,
        "task": "Choose how to continue",
        "guide": "Point to the forum, portfolios and optional public stories. Confirm any organizer-set submission arrangements.",
        "output": "A next step beyond the course."
      }
    ],
    "activity": "Present the problem, working app and decisions behind it. Explain the main architecture in plain language, a revision prompted by feedback or a test, and how the team coordinated. Every team presents; the exact speaking format can accommodate different needs.",
    "prompts": [
      "What can you explain now that you could not at the start?",
      "What did you keep control of, and what did you delegate?",
      "Which people or resources will you return to after the workshop?"
    ],
    "exitCheck": "Every team has demonstrated its work and responded to questions. Each learner identifies a decision, something learned and a next step.",
    "between": "Update your portfolio and preserve a useful final handoff. Public stories, videos and external posts are optional, with permission from collaborators. Continue sharing firsthand experiences in the forum.",
    "assignmentIds": [
      "final-project"
    ],
    "resources": [
      "collavibe-guide",
      "accessibility"
    ],
    "theory": [
      "Constructionism",
      "Dialogic learning",
      "Social capital and professional learning networks",
      "Human in the loop"
    ],
    "demo": "An instructor models a brief, honest presentation: show the result, explain a decision, acknowledge a limitation and respond to a question. A polished app does not eliminate the need to explain the work.",
    "examples": [
      "A live journey with a backup screenshot walkthrough",
      "A before-and-after decision with test evidence",
      "The project map showing how contributions came together"
    ],
    "facilitator": "The suggested agenda fits six teams and a two-hour meeting. Adapt for a different team count; do not claim an outside audience or public event is booked. Do not require publication of private chats, keys, learner data or every journal entry."
  }
];
