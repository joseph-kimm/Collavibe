# Compact workspace release

Production: https://collavibe.vercel.app
Deployment: dpl_5R8FkwizPSWB8L5p8jYW2m64htRg (READY)
Deployed source: ace539b (application change: 6814280)

## Automated checks
- TypeScript check passed.
- Full suite: 220 tests passed across 34 files.
- Final targeted run: 21 tests passed across routing, repository identity and landing/icon checks.
- Earlier unrestricted concurrent run hit HTTP startup and account-test timeouts; a subsequent full run passed. No server behavior was changed in this release.
- Retired repository deep links resolve to the tree while preserving project/session identity.

## Browser checks
Chrome, local demo plus signed-in production papi / Collavibe project, account Shani.
- Desktop 1306 × 736: all five navigation buttons share one row; live tree begins at y=138 and is 563px high (77% of viewport). No horizontal document overflow.
- Phone 390 × 844: identity/actions plus one project-tab row; canvas uses actual remaining height. No horizontal document overflow; zoom controls remain inside the screen.
- Sidebar open/close, full-canvas focus and exit, Tree/Outline switch, contributor/feature grouping, search/clear, menu Escape and outside dismissal checked.
- Project menu exposes linked repository, copy URL, agent setup, permissions, portfolio and export without a permanent repository panel.
- Live Project access dialog lists Shayan, Joseph and Shani, with owner-only invitation controls correctly absent for Shani.
- Live Tickets and Meetings load their real controls. Session details retain six GitHub commit links for the previous release and a loaded session discussion form.
- Manual New feature controls and Branches & files tab are absent. Agent-created features and existing feature editing remain supported.

No production comments, invites or unrelated account records were created for this UI verification. Demo videos intentionally unchanged pending Shayan's later instruction.
