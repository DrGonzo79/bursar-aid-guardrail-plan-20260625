# Architecture — Bursar Guardrail

## Design principles
- Explainable > magical.
- Advisory mode first; blocking mode only after trust.
- Institution data stays institution-scoped.
- Rules are versioned, tested, and auditable.

## System components
1. **Ingestion layer**: CSV/SFTP/API connectors for Ellucian, Jenzabar, Colleague, and exports from aid systems. Normalizes terms, students, courses, aid categories, SAP status, and calendar deadlines.
2. **Policy/rules service**: Versioned rule packs for credit thresholds, census dates, add/drop, withdrawals, SAP pace/GPA, grant-specific constraints, and institution overrides.
3. **Risk engine**: Computes scenario deltas and red/yellow/green warnings. Produces structured explanation, cited rules, and recommended action.
4. **Case router**: Creates advisor/aid-office tasks with urgency, SLA, owner, and outcome status.
5. **Advisor dashboard**: Operational queue, risk analytics, drilldown, notes, and outcome capture.
6. **Student warning widget**: Embeddable component or hosted link for registration/change moments.
7. **Analytics warehouse**: Aggregated events for ROI, appeal reduction, retention, and policy tuning.

## Data model
- `Student`: id, campus, program, cohort, aid-dependency flags, SAP snapshot.
- `Term`: dates, census/drop/withdrawal windows, school calendar.
- `EnrollmentEvent`: before/after credits, courses, timestamp, source, action type.
- `AidPackage`: aid categories, grants, scholarships, amount ranges, eligibility constraints.
- `PolicyRule`: trigger, condition, effect, citation, owner, effective dates, test cases.
- `RiskEvent`: severity, estimated aid delta, reason codes, explanation, rule refs.
- `AdvisorCase`: assignee, SLA, notes, intervention, outcome.

## Security/compliance
- FERPA-aware access controls, SSO/SAML, tenant isolation, encryption at rest/in transit.
- Audit logs for rule changes, warning displays, case edits, exports.
- Data minimization: import only fields required for rules and analytics.

## Observability
Track ingestion freshness, rule coverage, risk-event volume, warning latency, false-positive/false-negative investigations, advisor SLA, changed student decisions, appeals, and retained enrollment estimate.
