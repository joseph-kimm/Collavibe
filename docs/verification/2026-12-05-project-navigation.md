# Project navigation and access, December 5, 2026

## Design decisions

References inspected: [Udemy's development catalog](https://www.udemy.com/courses/development/), [Duolingo's home-screen rationale](https://blog.duolingo.com/new-duolingo-home-screen-design/), and [Duolingo's navigation redesign](https://blog.duolingo.com/core-tabs-redesign/). These informed visible grouping, consistent destination labels and guidance at the point of use. They are design references, not evidence of Collavibe usability outcomes.

- A bordered team selector, titled project list, dark green selected project, and separate workspace actions establish a clear hierarchy. Inter and the existing green palette remain consistent.
- Project map uses ordinary wheel/trackpad scrolling, with page-scroll handoff at the boundary; modifier-wheel zoom remains available. Keyboard, drag, fit and focus controls remain.
- Course discussions, stories and examples live in course navigation. The product sidebar contains project/workspace functions. The landing page retains one course link. Legacy course URLs remain compatible.
- Project access is visible in the project header. The owner can issue one-use, seven-day invitation links, revoke unused invitations and remove project guests. Recipients see the project name and access scope before accepting. GitHub permissions remain separate.
- Guests see only shared projects, cannot access team invitation codes or course records, and can connect their own MCP client for those projects. An account that is already a full team member retains its existing team access.

## Validation

- PostgreSQL/PGlite tests execute the actual migration and exercise single-use, invalid, expired, revoked and removed-user invitations; project-scoped writes; owner-only settings; and browser-role denial.
- Disposable cloud identities test owner/guest/outsider HTTP access, ticket assignment, real MCP context/start/choose/sync, and owner-visible handoffs. See scripts/project-access-smoke.ts.
- Browser checks: tree wheel movement at actual size; page handoff at tree boundary; fit/help; phone menu at 390px; owner link creation/copy; sign-in preserving invitation; project-name preview; acceptance; scoped sidebar; tickets; saved sessions.
- No actual user or unrelated repository was used as a test fixture.
