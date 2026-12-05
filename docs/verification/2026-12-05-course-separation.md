# Course separation

Vibecode 101 now lives in https://github.com/shayanahmad7/vibecode101 with a separate Vercel site at https://vibecode101-cyan.vercel.app/.

Course pages, community UI, runtime source, starter labs, handbook and curriculum now belong to that repository. Product public portfolios remain here. Legacy course page and asset URLs redirect to the new site. Legacy authenticated course APIs return 410 with the new URL, rather than forwarding cookies or write bodies to another origin.

The migration copied 54 course records across four existing course/demo audiences and verified content equivalence. Original database records remain unchanged for rollback. New cohorts, enrollment, project teams and course records use service-only `vibecode_*` tables; no Collavibe project/team access is granted by enrolling in the course. Existing authentication identities are shared, with distinct browser cookies and role/membership scopes.

Product type checking and all 178 product tests passed after course tests moved to the course repository and HTTP coverage was updated for the redirect boundary. The course has real-service role/privacy/submission/community checks in its own repository. The standalone course video and original product video are unchanged; no video refresh is authorized yet.

Old migration files remain in this repository because deployed databases and historical role-regression tests depend on them. Historical design documents remain as project history, not current course runtime instructions. The obsolete mixed demo-seeding script was retired; its text is preserved in the course repository for provenance.
