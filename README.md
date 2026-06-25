# Bursar Guardrail

A build plan for **pre-submit financial-aid risk warnings** at community colleges.

Students change course loads, withdraw, or approach satisfactory academic progress limits without seeing grant consequences. Bursar Guardrail sits between SIS events and financial-aid rules so schools can warn students before they accidentally create a bill, lose aid, or trigger an appeal.

- Public idea source: https://www.ideabrowser.com/idea/aid-appeal-course-load-risk-checker-82a362cb
- Static prototype: https://drgonzo79.github.io/bursar-aid-guardrail-plan-20260625/
- Repo: https://github.com/DrGonzo79/bursar-aid-guardrail-plan-20260625

## ICP
Pell-heavy community colleges with 3K–15K students, retention pressure, and fragmented registrar/aid/advising workflows. Primary buyer: VP Student Success, Financial Aid Director, or Enrollment Management. Daily users: aid counselors, advisors, registrar staff.

## JTBD
“When a student is about to make an enrollment change, tell us whether aid is at risk, why, what safer options exist, and who should intervene—before the student submits.”

## MVP
1. Import enrollment, aid-package, SAP, and academic-calendar data from Ellucian/Jenzabar CSV/SFTP or API-lite.
2. Run deterministic rules for full-time/part-time thresholds, add/drop dates, withdrawal windows, SAP pace/GPA, summer enrollment, and state/Pell grant constraints.
3. Show a student-facing warning and advisor dashboard.
4. Route high-risk cases to the right queue.
5. Capture outcomes for audit, retention ROI, and rule improvement.

## Business model
- Free lead magnet: Aid Risk Scenario Simulator.
- Paid pilot: $99/month per institution or $5K 90-day leakage audit + pilot setup.
- Core: $3–$5 per learner annually with $7.5K–$15K implementation fee.
- Expansion: compliance reporting, emergency-grant routing, SAP appeal workflows, predictive retention alerts.

## Why now
Retention pressure, AI-driven advisement expectations, low-competition financial-aid search demand, and fragmented student-success stacks create a timely wedge. The page showed “Federal student aid estimator” around 9.9K volume and +662% growth, with opportunity/problem/why-now scores of 8/9/9.

## Repo contents
- `index.html`, `styles.css`, `script.js` — polished static prototype.
- `docs/` — product, architecture, GTM, roadmap, risks, CEO review, Office Hours diagnostic.
- `research/notes.md` — summarized source research and public-page signals.
- `src/README.md` — implementation notes for a future app.
