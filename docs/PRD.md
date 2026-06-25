# PRD — Bursar Guardrail

## Product thesis
Community colleges lose students when financial-aid consequences appear after enrollment changes. A small, explainable warning system at the moment of decision can prevent surprise bills, reduce appeals, and protect retention.

## Goals
- Warn students and staff before risky schedule changes are submitted.
- Reduce preventable aid-loss incidents and emergency appeals.
- Give financial-aid leadership an auditable view of risk events and interventions.
- Prove ROI within one academic term.

## Non-goals
- Replace financial-aid staff.
- Make final legal eligibility determinations without human review.
- Build a broad CRM/student-success suite in v1.
- Publish or expose private student data outside the institution.

## Personas
- **Financial Aid Director:** owns policy accuracy, compliance, and appeal workload.
- **Student Success VP:** owns retention outcomes and wants ROI.
- **Advisor:** needs clear next action and talking points.
- **Student:** needs a plain-English warning before accidentally losing funding.

## Core workflows
1. Student selects a course drop/change in the registration flow.
2. Bursar Guardrail receives current load, attempted action, aid package, calendar date, and SAP snapshot.
3. Rules engine computes financial-aid and academic-standing risk.
4. User sees warning: likely dollars at risk, reason, safer alternatives, and “talk to advisor” CTA.
5. Advisor receives case with explanation, rule citations, and recommended script.
6. Outcome is logged for retention ROI and compliance audit.

## Requirements
### Functional
- SIS import connector for students, terms, enrollments, course changes, SAP status, and program/major.
- Aid package import for grant/scholarship indicators and need-based funding categories.
- Rules builder with versioning, effective dates, citations, and test cases.
- Risk scoring: green/yellow/red with dollar-range estimate where data permits.
- Advisor dashboard with filters by term, risk type, population, and urgency.
- Student warning component that can be embedded or linked.
- Case routing by campus, program, aid type, and advisor assignment.
- Outcome logging: proceeded, canceled change, changed alternative, advisor contacted, appeal created, bill avoided.

### AI/model strategy
- Deterministic rules are source of truth.
- LLM assists with policy ingestion, plain-English explanations, advisor note drafts, and anomaly summaries.
- Every AI output must include rule references and confidence labels; no autonomous eligibility decisions.

## Success metrics
- 20%+ reduction in preventable aid-loss appeals in pilot cohort.
- 75%+ of red warnings viewed by advisor within 24 hours.
- 30%+ of risky actions modified, delayed, or advisor-mediated.
- Pilot ROI memo accepted by buyer with term-level retained tuition/aid estimate.
