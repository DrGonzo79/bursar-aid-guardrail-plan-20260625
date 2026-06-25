# CEO Review — Bursar Guardrail

## Premise challenge
The source idea is strong because the pain is concrete and financially consequential. The weak version is “student aid chatbot.” The investable version is “pre-submit aid-loss prevention for community colleges.” That precision matters.

## ICP challenge
Academic advisors are users, not the economic buyer. The buyer is Student Success, Financial Aid, Enrollment Management, or CFO/Compliance depending on institution size. GTM must speak to retention dollars, aid compliance, appeal workload, and student trust.

## Wedge challenge
If the MVP requires deep two-way SIS + financial-aid integration, sales cycles and security reviews kill speed. The first product must accept CSV/SFTP/API-lite import and run in advisory mode before it blocks any registration action.

## GTM challenge
Regional conferences and consortiums are plausible but slow. Add a sharper first motion: a free retrospective “aid-loss leakage audit” using de-identified prior-term enrollment/withdrawal data. Turn the audit into a board-ready ROI memo.

## Economics challenge
$3–$5/student/year can work only if onboarding is templated and integrations are repeatable. A 6,000-student college at $4/student is $24K ARR; services cannot exceed $6K first-year gross burden unless charged separately. Add setup fees and a paid pilot.

## Moat challenge
Rules alone are copyable. The moat must be: institution-calibrated rule packs, integration maps by SIS, labeled appeal/retention outcomes, benchmark data across similar colleges, and trusted compliance reporting.

## Architecture challenge
Do not put an LLM in charge of eligibility decisions. Deterministic rules produce explainable warnings; AI summarizes scenarios, drafts advisor notes, and helps map policies. Every warning needs citations to school policy/rule configuration and an audit trail.

## Observability / failure modes
False negatives are dangerous: a student loses aid with no warning. False positives are annoying but survivable. Instrument every event: eligible population, risky action, warning shown, advisor referral, student action, subsequent package/bill outcome, appeal avoided or created.

## Decisions applied to artifacts
- Renamed concept to Bursar Guardrail to avoid confusion with generic bursar systems while keeping the source’s “Bursar” cue.
- Buyer repositioned from academic advisors to Financial Aid + Student Success leadership.
- MVP narrowed to Pell/course-load/add-drop/SAP warnings.
- GTM upgraded to paid pilot plus free leakage audit.
- AI strategy constrained to explain/summarize/draft, not decide eligibility.
- Added setup fees, pilot pricing, and onboarding economics.
