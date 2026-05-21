---
id: tpm-risk-tiering-playbook
track: TPM
level: Foundational
category: Risk & Compliance
question: How do you build a practical risk-tiering playbook for fintech support and automation?
sources:
  - label: Basel Committee: Operational risk principles
    url: https://www.bis.org/bcbs/operational_risk.htm
  - label: FCA: Operational resilience guidance
    url: https://www.fca.org.uk/
---

## Learn it

Not all fintech risks need the same response speed. The key is a shared way to classify severity into tiers that everyone acts on.

Simple beginner view:

```txt
tier 1 = immediate money or safety risk
tier 2 = service quality risk
tier 3 = convenience or optimization issues
```

This avoids emotionally driven prioritization.

## Walkthrough

Consider three events:
- duplicate transfer attempts (high risk),
- delayed app greeting text,
- delayed analytics report.

Only the first likely becomes Tier 1.

In a playbook, define for each tier:
- response owner,
- update speed,
- communication audience,
- acceptance criteria.

For fintech, Tier 1 usually includes any unresolved money movement impact.

## Make it practical

I keep a tier table:

```txt
risk area | impact | example | response target | owner
money movement | blocked transfer | card-to-bank fail | immediate | incident + risk
compliance | false positive block | identity flagged | same-day | compliance + product
ux friction | label typo | dashboard issue | scheduled | product
```

Then pair with escalation thresholds, so nobody debates when to wake on-call.

## Common mistakes

Using one priority level for every risk.

Not reviewing tier definitions after incidents.

Tiering only with words and no measurable criteria.

## Check yourself

- What makes a risk Tier 1 in fintech?
- How does tiering help reduce on-call noise?
- Why do playbooks need owner and audience per tier?
- Give one example where risk is high but not urgent.
- How do you refresh tier definitions over time?

## Interview version

I define risk tiers with explicit owners, response targets, and escalation channels. A risk-tiering playbook helps teams respond consistently and proportionally, especially when money movement, compliance, and user trust are involved.

