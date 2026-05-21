---
id: tpm-ai-access-controls
track: TPM
level: Foundational
category: AI Product Readiness
question: How do you ensure proper access and action controls for AI-assisted decisions in fintech?
sources:
  - label: ISO 27001: Access control principles
    url: https://www.iso.org/standard/27001
  - label: NIST: AI safety and controls
    url: https://www.nist.gov/itl/ai-risk-management-framework
---

## Learn it

AI in fintech often gains power because recommendations look fast and objective. Without access control, that power becomes risky.

For beginners, think in role layers:

```txt
who can see
who can change
who can override
who can approve
```

Good controls do not slow the team; they stop silent damage.

## Walkthrough

Imagine an AI agent that suggests transaction reversals.

If everyone can trigger overrides:
- audit trails weaken,
- unauthorized decisions happen,
- recovery becomes hard.

Better setup:
- read-only roles for analysts with recommendations,
- dual-approach approval for high-risk actions,
- immutable logs for every manual override,
- segmented access for support vs policy teams.

Each action should have minimum privileges based on risk.

## Make it practical

Build access control matrix:

```txt
role | data access | recommendation access | override rights | audit scope
```

Then define control tests:
- can unauthorized roles submit high-risk approvals?
- can overrides be made without logs?
- are emergency actions reversible?

Also include training:
- explain why roles exist,
- what “escalation” looks like for each role.

## Common mistakes

Treating AI as low-risk because output is just “recommendation.”

Giving broad override rights for speed.

Weak auditability around who approved what.

## Check yourself

- What roles are needed for fintech AI recommendations?
- Why is dual-approval useful for high-impact actions?
- What is the risk of weak access controls?
- How should emergency privileges be constrained?
- How do logs support accountability?

## Interview version

I enforce role-based access for AI workflows: view, recommend, override, and approve are separate permissions. High-risk actions require stricter approval and immutable audit logs, so fintech systems stay safe and explainable.

