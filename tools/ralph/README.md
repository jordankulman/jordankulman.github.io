// tools/ralph/README.md
# Ralph Loop Research Workflow (Mission Focus)
The Ralph Loop is adapted for this revenue mission, not academic research. It focuses on verifiable financial outcomes.
## Principles
- **Honest Qualification Invariants**: Never fabricate revenue, traction, or testimonials. Stay within the project folder.
- **Clear User Stories with Acceptance Criteria**: Each pass must verify a measurable business outcome (e.g., "Ledger matches target", "Service page prices are canonical").
- **Automated Verification**: Validate ledger totals, URL status (200), and price consistency across site/Gumroad.
- **Iteration Tracking**: Log files changed, entries added, and verification results in revenue/ledger.csv.
## Workflow Template
**Phase 1: Context**: MISSION.md (Goal: €500 in 14 days), Invariants (Honesty, Folder Constraint), Tech Stack (Web/CSV/MD).
**Phase 2: User Stories**: stories.json (US-001 to US-005).
**Phase 3: Execution**: Execute US-001, then US-002, then US-003/005 (outreach/plan), then US-004 (tracking).
**Phase 4: Iteration**: Daily logging to revenue/ledger.csv and pipeline.csv, reviewed against MISSION.md.
## Validation Script**: Use validate.mjs to check all ACs against the current state.
## Best Practices
- **Focus**: Maximize high-value service sales (€199-€399) over low-AOV templates.
- **Distribution**: Leverage warm network first; otherwise, targeted public posts; avoid mass scraping.
- **Safety**: Do not fabricate data or claim accreditation you don't have.
