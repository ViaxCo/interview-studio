---
id: tpm-change-freeze-criteria
track: TPM
category: Product Strategy
level: Foundational
question: When should a fintech team trigger a change freeze near critical billing or settlement periods?
sources:
  - label: Google SRE: Managing risky releases
    url: https://sre.google/sre-book/table-of-contents/#chapter-22
  - label: ISTQB: Release risk controls
    url: https://www.istqb.org/
---

## Learn it

Change freeze protects users and revenue during unstable windows. In fintech, a bad release during payroll, market settlement, or tax windows hurts credibility fast.

Beginners often delay freeze decisions until chaos starts. Better is a rule-based trigger.

Use this view:

```txt
business calendar
recent stability trend
open risk debt
customer concentration risk
support readiness
```

The rule set needs to balance urgency and stability.

## Walkthrough

Suppose release window overlaps:
- end-of-quarter reconciliation,
- regional payroll day,
- and an unresolved partner latency issue.

A change freeze may be the right decision even when the roadmap is behind schedule.

You can still keep safe work moving:
- documentation,
- monitoring,
- customer comms,
- non-user-visible hardening.

Unsafe work like risky pricing changes or large model shifts should pause until windows are stable.

## Make it practical

Freeze criteria template:

- freeze-on conditions:
  - unresolved critical incident in last 72h,
  - support backlog above threshold,
  - external dependency instability,
  - settlement window active.
- freeze-off conditions:
  - incident resolved with verification,
  - support indicators recovered,
  - risk owners have signed reopen checkpoint.

Add communication language:
- why freeze is set,
- exceptions allowed,
- who can unlock,
- expected duration.

This avoids random vetoes and builds trust in decision quality.

## Common mistakes

Using freeze as vague fear instead of explicit criteria.

No documented unlock condition.

No exception policy, causing both blockers and confusion.

## Check yourself

- Which three windows usually justify a fintech freeze?
- How do you balance roadmap pressure with stability risk?
- What makes a freeze decision reusable across teams?
- How do you prevent endless freeze and team stalling?
- What is the role of support readiness in freeze choice?

## Interview version

I trigger change freeze through explicit risk criteria tied to business calendar and stability signals. In fintech, this protects money-critical periods and gives teams a clear path to resume safely once recovery checks are verified.

