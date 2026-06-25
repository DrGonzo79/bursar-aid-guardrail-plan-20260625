# Source Implementation Notes

Future app skeleton should use:
- Backend: FastAPI or Next.js API routes with PostgreSQL.
- Rules: JSONLogic or custom deterministic rule evaluator with versioned fixtures.
- Ingestion: CSV/SFTP first; SIS API connectors after pilot proof.
- Frontend: React dashboard and embeddable warning widget.
- AI: policy summarizer and advisor-note assistant, never source of eligibility truth.

Initial modules:
1. `ingest/` normalizers for students, terms, enrollments, aid packages.
2. `rules/` policy rule definitions, tests, and scenario evaluator.
3. `risk/` risk-event generator and explanation builder.
4. `cases/` advisor routing and outcome tracking.
5. `analytics/` ROI and retention reporting.
