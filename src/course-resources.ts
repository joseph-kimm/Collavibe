export const resources = [
  {
    "id": "agent-video",
    "title": "How a coding agent works",
    "publisher": "Microsoft Learn",
    "format": "Watch",
    "url": "https://learn.microsoft.com/en-us/shows/visual-studio-code/ask-edit-and-agent-in-depth-overview-of-github-copilot-chat-modes",
    "note": "Watch 31:30–41:50 for an agent demonstration. The interface is Copilot; our workflow also works with other coding agents. You do not need a Copilot subscription to watch.",
    "alternative": "Read the episode description and our Plan → Build → Check prompt in the course toolkit. Explain what the agent can change and what requires your decision.",
    "checked": "2026-11-02"
  },
  {
    "id": "codex",
    "title": "Set up Codex",
    "publisher": "OpenAI",
    "format": "Try",
    "url": "https://learn.chatgpt.com/docs/quickstart",
    "note": "Follow the official setup for your device. For development, choose Codex and a project folder. Use the agent your organizer has arranged; account access and limits depend on the plan.",
    "checked": "2026-11-02"
  },
  {
    "id": "claude",
    "title": "Claude Code setup alternative",
    "publisher": "Anthropic",
    "format": "Reference",
    "url": "https://code.claude.com/docs/en/overview",
    "note": "Alternative for an existing supported Claude Code account. You only need one coding agent, not accounts with every provider.",
    "checked": "2026-11-02"
  },
  {
    "id": "web",
    "title": "The browser, server, and database",
    "publisher": "MDN",
    "format": "Read",
    "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview",
    "note": "Read the client/server explanation and request-response examples. Sketch the route one click in your app takes. Skip framework-specific details on a first pass.",
    "checked": "2026-11-02"
  },
  {
    "id": "http-video",
    "title": "HTTP: requests and responses",
    "publisher": "Harvard CS50",
    "format": "Watch",
    "url": "https://cs50.harvard.edu/x/shorts/http/",
    "transcriptUrl": "https://cdn.cs50.net/2017/fall/shorts/http/lang/en/http.txt",
    "note": "Watch the HTTP short, or read its transcript. Focus on requests, responses, and status codes; memorizing protocol details is unnecessary.",
    "checked": "2026-11-02"
  },
  {
    "id": "api-list",
    "title": "Public APIs directory",
    "publisher": "public-apis contributors",
    "format": "Explore",
    "url": "https://github.com/public-apis/public-apis",
    "note": "Browse by interest. A directory listing is not a guarantee of free access, current availability, browser support, or permission to reuse data. Check the provider itself before choosing.",
    "checked": "2026-11-02"
  },
  {
    "id": "weather",
    "title": "Weather API documentation",
    "publisher": "Open-Meteo",
    "format": "Reference",
    "url": "https://open-meteo.com/en/docs",
    "note": "Use the forecast endpoint for the guided assignment. Check units, timezone, timestamps, attribution, and current non-commercial usage limits. No key is needed for this course's non-commercial example.",
    "checked": "2026-11-02"
  },
  {
    "id": "air",
    "title": "Air Quality API documentation",
    "publisher": "Open-Meteo",
    "format": "Reference",
    "url": "https://open-meteo.com/en/docs/air-quality-api",
    "note": "A separate API/dataset for the same location and time. Identify the air-quality measure and its units. It is modeled data, not a personal sensor reading or medical recommendation.",
    "checked": "2026-11-02"
  },
  {
    "id": "open-meteo-terms",
    "title": "Open-Meteo access and usage limits",
    "publisher": "Open-Meteo",
    "format": "Reference",
    "url": "https://open-meteo.com/en/pricing",
    "note": "The free service is for non-commercial use and has usage limits. Recheck before a public launch; do not assume the classroom arrangement covers a commercial product.",
    "checked": "2026-11-02"
  },
  {
    "id": "open-library",
    "title": "Book metadata search",
    "publisher": "Internet Archive / Open Library",
    "format": "Reference",
    "url": "https://openlibrary.org/dev/docs/api/search",
    "note": "Search works and editions with a small result limit. Missing authors or covers are normal. A book title alone is not a reliable unique identifier.",
    "checked": "2026-11-02"
  },
  {
    "id": "open-library-use",
    "title": "Open Library API usage guidelines",
    "publisher": "Internet Archive / Open Library",
    "format": "Reference",
    "url": "https://openlibrary.org/developers/api",
    "note": "Educational discovery tools fit the intended use. Respect the documented rate limit, cache results, avoid bulk harvesting, and identify regular server-side requests as directed by the provider.",
    "checked": "2026-11-02"
  },
  {
    "id": "gutendex",
    "title": "Project Gutenberg metadata API",
    "publisher": "Gutendex",
    "format": "Reference",
    "url": "https://gutendex.com/",
    "note": "Use a small search result to complement Open Library. Keep separate result lists unless a match can be justified. Copyright availability varies by jurisdiction; do not promise every work is free everywhere.",
    "checked": "2026-11-02"
  },
  {
    "id": "network",
    "title": "Inspect one network request",
    "publisher": "Chrome for Developers",
    "format": "Try",
    "url": "https://developer.chrome.com/docs/devtools/network/",
    "note": "Open the Network panel, trigger one search, and inspect its URL, status, and response. Stop there; the advanced performance material is optional.",
    "checked": "2026-11-02"
  },
  {
    "id": "database-video",
    "title": "What a database stores",
    "publisher": "Harvard CS50 SQL",
    "format": "Watch",
    "url": "https://cs50.harvard.edu/sql/weeks/0/",
    "transcriptUrl": "https://cdn.cs50.net/sql/2023/x/lectures/0/lang/en/lecture0.txt",
    "note": "Watch only the first ten minutes of Querying, or read the opening transcript. Focus on tables, rows, columns, and questions a database can answer. The rest of the lecture is optional.",
    "checked": "2026-11-02"
  },
  {
    "id": "database",
    "title": "Supabase database overview",
    "publisher": "Supabase",
    "format": "Read",
    "url": "https://supabase.com/docs/guides/database/overview",
    "note": "Find tables, data, and the security guidance. Treat the dashboard as a way to inspect your data model, not proof that access is restricted correctly.",
    "checked": "2026-11-02"
  },
  {
    "id": "rls",
    "title": "Row Level Security",
    "publisher": "Supabase",
    "format": "Read",
    "url": "https://supabase.com/docs/guides/database/postgres/row-level-security",
    "note": "Read the introductory explanation and own-row policy examples with your agent. Policies belong in the database, not just in hidden buttons. Never expose service-role or secret keys in a browser.",
    "checked": "2026-11-02"
  },
  {
    "id": "git-video",
    "title": "Git and GitHub in a visual editor",
    "publisher": "GitHub",
    "format": "Watch or read",
    "url": "https://github.blog/developer-skills/github/github-for-beginners-getting-started-with-git-and-github-in-vs-code/",
    "note": "Use the official article and linked video. Concentrate on repositories, commits, branches, and publishing changes. The MCP extension portion is optional; your agent can run the Git commands.",
    "checked": "2026-11-02"
  },
  {
    "id": "git",
    "title": "Practice a branch and pull request",
    "publisher": "GitHub Docs",
    "format": "Try",
    "url": "https://docs.github.com/en/get-started/using-github/hello-world",
    "note": "Complete the Hello World exercise through a pull request. It works in the browser and does not require programming or a terminal.",
    "checked": "2026-11-02"
  },
  {
    "id": "deploy",
    "title": "Deploying to Vercel",
    "publisher": "Vercel",
    "format": "Reference",
    "url": "https://vercel.com/docs/deployments",
    "note": "Understand preview versus production, then test the URL on another device. Check account eligibility and current limits; the course does not require buying a plan.",
    "checked": "2026-11-02"
  },
  {
    "id": "secrets",
    "title": "Environment variables",
    "publisher": "Vercel",
    "format": "Read",
    "url": "https://vercel.com/docs/environment-variables",
    "note": "Keep server credentials outside Git and browser code. Environment changes require a new deployment. A publishable client identifier and a server secret have different permissions.",
    "checked": "2026-11-02"
  },
  {
    "id": "accessibility",
    "title": "A first accessibility review",
    "publisher": "W3C Web Accessibility Initiative",
    "format": "Try",
    "url": "https://www.w3.org/WAI/test-evaluate/easy-checks/",
    "note": "Try keyboard navigation, visible focus, labels, headings, text resize, and meaningful image alternatives. These checks help find problems; they do not certify accessibility compliance.",
    "checked": "2026-11-02"
  },
  {
    "id": "mcp-video",
    "title": "What an MCP connection adds",
    "publisher": "Microsoft Learn",
    "format": "Optional watch",
    "url": "https://learn.microsoft.com/en-us/shows/visual-studio-code/ask-edit-and-agent-in-depth-overview-of-github-copilot-chat-modes",
    "note": "Optional excerpt 47:00–53:50. Compare the demonstrated MCP with Collavibe: tools expose specific capabilities, not automatic access to a whole conversation.",
    "alternative": "Read Connect agent in your Collavibe workspace and explain which team the connection can access.",
    "checked": "2026-11-02"
  },
  {
    "id": "firestore",
    "title": "Firestore: create, save and read documents",
    "publisher": "Firebase",
    "format": "Read / try",
    "url": "https://firebase.google.com/docs/firestore/quickstart",
    "note": "Database option for Session 3. Read the overview, then follow one add/read example with your agent. Explain collections and documents. Configure appropriate rules before sharing; test mode is permissive.",
    "checked": "2026-12-01"
  },
  {
    "id": "sqlite",
    "title": "When SQLite is appropriate",
    "publisher": "SQLite",
    "format": "Read",
    "url": "https://sqlite.org/whentouse.html",
    "note": "Read the opening comparison with client/server databases. A local file is useful for a local prototype; it is not automatically shared cloud storage.",
    "checked": "2026-12-01"
  },
  {
    "id": "ai-api",
    "title": "Make a first model API request",
    "publisher": "OpenAI",
    "format": "Read / try",
    "url": "https://developers.openai.com/api/docs/quickstart",
    "note": "Session 4 reference, not a coding exercise to memorize. Identify the server-side request, input and model output. Use instructor-approved access; confirm current API credits and usage limits separately from chat access.",
    "checked": "2026-12-01"
  },
  {
    "id": "weather-project",
    "title": "Shayan’s weather-to-playlist project",
    "publisher": "Shayan Ahmad, Ian Chen and Jessica Yu",
    "format": "Example repository",
    "url": "https://github.com/shayanahmad7/Weather-Mood-TaylorSwift-Playlist",
    "note": "Existing notebook combining OpenWeatherMap and Spotify. Discuss the flow and weather-to-mood decision. Live hosting and current end-to-end functionality were not verified; consult current provider docs rather than copying its historical setup instructions.",
    "checked": "2026-12-01"
  },
  {
    "id": "spotify",
    "title": "Spotify development access and quota modes",
    "publisher": "Spotify for Developers",
    "format": "Reference",
    "url": "https://developer.spotify.com/documentation/web-api/concepts/quota-modes",
    "note": "Check current development restrictions before choosing the playlist route. Authorization, allowed users and endpoint availability make this more involved than a no-key API pair.",
    "checked": "2026-12-01"
  },
  {
    "id": "collavibe-guide",
    "title": "Connect your agent to Collavibe",
    "publisher": "Collavibe",
    "format": "Try",
    "url": "https://collavibe.vercel.app/",
    "note": "From Session 3, sign in, choose the project team and open Connect agent. Follow the instructions for your client. Start and sync a work session in the agent; a repo link alone does not connect the agent.",
    "checked": "2026-12-01"
  }
];
