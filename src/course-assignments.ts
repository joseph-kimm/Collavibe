export const assignments = [
  {
    "id": "first-build",
    "number": 1,
    "title": "Make your personal portfolio",
    "mode": "Individual",
    "afterSession": 1,
    "dueSession": 2,
    "dueDayOffset": 0,
    "minutes": 0,
    "milestone": "Prepare for Session 2; submission deadline set by organizer.",
    "purpose": "Practice directing an agent while representing your own identity and interests.",
    "brief": "Build a static personal portfolio website from your résumé, experiences and interests. Decide what to include and how it should look. Let the agent implement it, save the work on GitHub and deploy with Vercel using the course setup.",
    "steps": [
      "Choose the audience and what you want them to learn about you. Remove private information from the context you share.",
      "Sketch a simple structure and explain your preferences to the agent. Review its plan before accepting a design.",
      "Build and revise the page. Check that text and claims about you are accurate.",
      "Ask the agent to save a Git checkpoint and deploy. Open the resulting page yourself and check it on a narrow screen.",
      "Explain one choice and add room to record later course projects."
    ],
    "deliverables": [
      "Portfolio link, or a clearly identified local demonstration if deployment is blocked.",
      "A short description of the audience and one choice you made.",
      "A note about what you checked and anything still unresolved."
    ],
    "criteria": [
      {
        "id": "user",
        "label": "The page represents you and a clear intended audience."
      },
      {
        "id": "identity",
        "label": "The content is accurate and selected by you."
      },
      {
        "id": "design",
        "label": "You can explain a visual or content decision."
      },
      {
        "id": "evidence",
        "label": "You checked the page and can identify where the work is saved."
      }
    ],
    "boundaries": [
      "Static is enough: no backend, external API, database, login or chatbot is required.",
      "Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.",
      "The checks below are guidance for explaining your work, not a points rubric or an added workload quota."
    ],
    "presentation": "Volunteers share at the start of Session 2. No compulsory slide deck or fixed speaking length.",
    "stretch": "Add an accessible project gallery or refine typography after the basic page works.",
    "resources": [
      "agent-video",
      "git-video",
      "deploy"
    ]
  },
  {
    "id": "two-api",
    "number": 2,
    "title": "Combine two APIs in one app",
    "mode": "Random group of 2–3 · without Collavibe",
    "afterSession": 2,
    "dueSession": 3,
    "dueDayOffset": 0,
    "minutes": 0,
    "milestone": "Prepare for Session 3; submission deadline set by organizer.",
    "purpose": "Understand APIs and experience coordinating a shared build across separate coding agents.",
    "brief": "Choose two APIs and make an app that displays their data together or lets them interact for a useful purpose. Browse the public-apis directory, then verify the providers. The weather-to-music project is one possible pattern, not the required topic.",
    "steps": [
      "Agree a user and a purpose. Explain what each API contributes.",
      "Open provider documentation and check sample data, authentication, availability, terms and limits. Choose a simpler pair if access is difficult.",
      "Sketch frontend, backend and the two services. Identify where keys belong and how a response becomes something on the screen.",
      "Coordinate your work through conversation and GitHub. Do this first group project without Collavibe.",
      "Build one small combined result. Try an empty or failed response and see whether the app still explains what happened.",
      "Keep a note about a coordination difficulty to discuss in Session 3."
    ],
    "deliverables": [
      "App link or honest local/fallback demonstration and repository link.",
      "Links to both API docs and a simple explanation or diagram of their relationship.",
      "One checked result, one failure or limit and a note about working together."
    ],
    "criteria": [
      {
        "id": "purpose",
        "label": "Both APIs contribute to the chosen user task."
      },
      {
        "id": "requests",
        "label": "You can identify a request and response for each service."
      },
      {
        "id": "meaning",
        "label": "Labels, units and source information make the result understandable."
      },
      {
        "id": "collaboration",
        "label": "You can explain how the group coordinated and what became difficult."
      }
    ],
    "boundaries": [
      "Choose a topic the group cares about. No specific pair, paid service or large feature list is required.",
      "A saved fixture must be labeled; it does not prove the live service works.",
      "A key requiring secrecy belongs on the backend. Do not bypass browser security to make a request work.",
      "Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.",
      "The checks below are guidance for explaining your work, not a points rubric or an added workload quota."
    ],
    "presentation": "Volunteers share in Session 3, followed by a whole-class coordination discussion.",
    "stretch": "Add a useful comparison or better partial-failure handling after the main connection works.",
    "resources": [
      "api-list",
      "weather-project",
      "spotify",
      "weather",
      "air",
      "open-library",
      "gutendex",
      "network"
    ]
  },
  {
    "id": "reliable-data",
    "number": 3,
    "title": "Build an app that remembers",
    "mode": "New random group of 2–3 · with Collavibe",
    "afterSession": 3,
    "dueSession": 4,
    "dueDayOffset": 0,
    "minutes": 0,
    "milestone": "Prepare for Session 4; submission deadline set by organizer.",
    "purpose": "Understand stored data and use shared context to coordinate a database app.",
    "brief": "Build any small app that uses a database. Choose a few fields and one save/read flow before adding complexity. See the database comparison for options. A common instructor-provided dataset is not yet decided.",
    "steps": [
      "Decide what the app needs to remember and who should see or change it.",
      "Choose a database option with the instructor. Sketch a table or document and its place in the app.",
      "Create or join the project team and connect each person’s agent. Start a Collavibe session before building.",
      "Save and retrieve a few fictional records. Reload or reopen the app and inspect the stored result.",
      "Use a guided query or dashboard view to explain what happened. Investigate an access rule where your app needs one.",
      "Sync the session, read a teammate’s handoff and write your own learning note."
    ],
    "deliverables": [
      "App demonstration and database/model choice.",
      "A data sketch and evidence that a record was saved and retrieved.",
      "A Collavibe handoff and a short explanation of how it helped the group continue."
    ],
    "criteria": [
      {
        "id": "model",
        "label": "The database model fits the information being stored."
      },
      {
        "id": "persistence",
        "label": "The save/read claim matches what you tested."
      },
      {
        "id": "understanding",
        "label": "You can trace the record from screen to storage and back."
      },
      {
        "id": "coordination",
        "label": "A teammate can understand the saved handoff."
      }
    ],
    "boundaries": [
      "A full login system, advanced SQL and the optional policy lab are not required for every app.",
      "A browser simulation or localStorage-only page is preparation, not a completed database integration.",
      "If you use SQLite locally, describe it as local. Do not claim a deployed frontend makes its file shared cloud storage.",
      "Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.",
      "The checks below are guidance for explaining your work, not a points rubric or an added workload quota."
    ],
    "presentation": "Volunteers show their database app at the start of Session 4.",
    "stretch": "Add editing or deletion, then check the same data and access assumptions.",
    "resources": [
      "database-video",
      "database",
      "firestore",
      "sqlite",
      "rls",
      "collavibe-guide"
    ]
  },
  {
    "id": "ai-build",
    "number": 4,
    "title": "Put an AI feature inside your app",
    "mode": "New random group of 2–3 · with Collavibe",
    "afterSession": 4,
    "dueSession": 5,
    "dueDayOffset": 0,
    "minutes": 0,
    "milestone": "Prepare for Session 5; submission deadline set by organizer.",
    "purpose": "Distinguish using AI to build software from building software that calls AI.",
    "brief": "Make a small app with an AI feature, such as a chatbot for a specific purpose. Choose what the model should help with and how the person will evaluate its output. Use instructor-approved access and keep the server key private.",
    "steps": [
      "Choose a narrow user task and describe the model’s role.",
      "Sketch user input → app backend → model API → output. Keep server credentials outside the browser and repository.",
      "Ask your coding agent to implement a small interaction using the course-approved provider.",
      "Test a normal input, an ambiguous input and a failed request. Compare the output to your intended behavior.",
      "Review a decision the agent proposed. Keep, change or reject it with a reason.",
      "Sync your Collavibe handoff and add the project to your portfolio."
    ],
    "deliverables": [
      "A demonstrated AI interaction or a clearly explained blocked integration with next steps.",
      "A plain-language architecture sketch and the model’s intended limits.",
      "Examples of checked outputs, a failure case and a shared handoff."
    ],
    "criteria": [
      {
        "id": "purpose",
        "label": "The AI feature serves a specific user purpose."
      },
      {
        "id": "architecture",
        "label": "You can distinguish the coding agent from the model inside the app."
      },
      {
        "id": "judgment",
        "label": "You evaluated output instead of treating it as automatically correct."
      },
      {
        "id": "security",
        "label": "Secrets and failed requests are handled deliberately."
      }
    ],
    "boundaries": [
      "Do not upload sensitive information or build a high-stakes advice tool for this exercise.",
      "API access and usage limits must be confirmed; a chat subscription is not evidence that a particular API call is available.",
      "If you demonstrate fixtures while blocked, label them and arrange the live integration check with the instructor.",
      "Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.",
      "The checks below are guidance for explaining your work, not a points rubric or an added workload quota."
    ],
    "presentation": "Volunteers share before team formation in Session 5.",
    "stretch": "Compare two approaches to the same task using your own test cases; do not add a provider just for variety.",
    "resources": [
      "ai-api",
      "secrets",
      "collavibe-guide"
    ]
  },
  {
    "id": "group-plan",
    "number": 5,
    "title": "Choose a direction and analyze an existing app",
    "mode": "Self-selected final teams · about 4 people",
    "afterSession": 5,
    "dueSession": 6,
    "dueDayOffset": 0,
    "minutes": 0,
    "milestone": "Prepare for Session 6; submission deadline set by organizer.",
    "purpose": "Make deliberate product choices before the final build expands.",
    "brief": "Form your final team in Session 5. At home, examine an existing application in your chosen space, consider its users, features and product–market fit, and explain how your app would differ. Start building and present the analysis together with progress in Session 6.",
    "steps": [
      "Choose teammates through interests and conversation, with instructor guidance where helpful.",
      "Agree the intended user, problem and one useful journey; sketch it together.",
      "Choose an existing app and walk through the relevant journey. Note important features, design choices and the audience it appears to serve.",
      "Discuss what you would keep or change for your own users. Distinguish observations from assumptions about demand or product fit.",
      "Agree initial tasks, communication and review arrangements. Connect the final project team and repository to Collavibe.",
      "Begin a small prototype and prepare analysis plus progress to share."
    ],
    "deliverables": [
      "A team description, intended user and first product sketch.",
      "Existing-app link and analysis of features, users and meaningful differences.",
      "Current prototype or progress, initial work plan and questions for feedback."
    ],
    "criteria": [
      {
        "id": "need",
        "label": "The team can explain the user and problem."
      },
      {
        "id": "comparison",
        "label": "The comparison concerns a real app and a concrete journey."
      },
      {
        "id": "judgment",
        "label": "The team distinguishes its decisions and assumptions from AI suggestions."
      },
      {
        "id": "coordination",
        "label": "Team members know how their initial work fits together."
      }
    ],
    "boundaries": [
      "An existing-app analysis does not establish product–market fit or replace actual user feedback.",
      "No mandatory interview count, team charter form or fixed number of features has been specified. Use the planning template if helpful.",
      "Use fictional or permissioned data and keep secrets out of Git, screenshots and browser code.",
      "The checks below are guidance for explaining your work, not a points rubric or an added workload quota."
    ],
    "presentation": "Every final team presents its analysis and progress in Session 6.",
    "stretch": "Investigate a second design alternative if it would change an important decision.",
    "resources": [
      "collavibe-guide",
      "git",
      "accessibility"
    ]
  },
  {
    "id": "final-project",
    "number": 6,
    "title": "Build and present your team’s app",
    "mode": "Self-selected final teams · about 4 people",
    "afterSession": 5,
    "dueSession": 8,
    "dueDayOffset": 0,
    "minutes": 0,
    "milestone": "Present in Session 8; submission deadline set by organizer.",
    "purpose": "Bring building, understanding, design, collaboration and communication together.",
    "brief": "Develop an application around your team’s chosen problem. Build from Session 5 onward, share analysis and progress in Session 6, continue progress sharing and building in Session 7, and present in Session 8. Choose the technologies your problem needs; there is no requirement to force every course tool into the app.",
    "steps": [
      "Use the existing-app analysis to choose a small, coherent first journey.",
      "Divide useful work while maintaining a shared picture of the app. Start and sync Collavibe sessions as you work with your agents.",
      "Review proposed tickets as a team. Read relevant handoffs before building on someone else’s work.",
      "Try the complete journey, including an empty or failed state and a phone-sized screen. Invite feedback and decide what to change.",
      "Prepare to explain the user, architecture, a consequential choice, a revision and how the team coordinated.",
      "Every team presents in Session 8. Add the project and your own role to your portfolio; preserve a useful final handoff."
    ],
    "deliverables": [
      "App link or reproducible demonstration with known limitations.",
      "A team presentation showing the result and explaining design choices and architecture.",
      "Selected handoffs or other evidence of coordination and revision, plus your portfolio entry."
    ],
    "criteria": [
      {
        "id": "journey",
        "label": "A useful main journey can be demonstrated honestly."
      },
      {
        "id": "understanding",
        "label": "Team members can explain the main parts and one important decision."
      },
      {
        "id": "collaboration",
        "label": "The team can show how separate contributions were coordinated."
      },
      {
        "id": "revision",
        "label": "The group can discuss a test or feedback and its response."
      },
      {
        "id": "communication",
        "label": "The presentation explains both the product and the reasoning."
      }
    ],
    "boundaries": [
      "Scope and format are agreed with instructors; there is no invented mandatory API/database/AI feature combination.",
      "Keep private data and full agent conversations out of public presentations.",
      "Public stories, videos and external posts are optional; get collaborators’ agreement before publishing.",
      "There is no automatic grading, prompt quota, commit quota or contribution ranking."
    ],
    "presentation": "Every team presents in Session 8. A suggested format for six teams is 8 minutes presenting plus 5 minutes of questions; the instructor confirms the actual running order.",
    "stretch": "After the main journey works, improve accessibility, investigate a useful second journey or prepare a reviewed public story.",
    "resources": [
      "collavibe-guide",
      "accessibility",
      "deploy",
      "secrets"
    ]
  }
];
