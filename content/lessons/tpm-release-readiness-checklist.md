---
id: tpm-release-readiness-checklist
track: TPM
category: Release & Rollout
level: Foundational
question: What should be on a technical product release readiness checklist for fintech?
sources:
  - label: Google SRE: Release engineering
    url: https://sre.google/sre-book/table-of-contents/#chapter-6-release-engineering
  - label: Atlassian: Release checklist
    url: https://www.atlassian.com/software/jira/features/release-management
---

## Learn it

A release checklist turns “we are done” into “we are ready.”

Beginners often think readiness is only QA sign-off. In fintech, release readiness also includes operations, support, finance, security, and customer communication readiness.

Think of readiness as five lanes:

```txt
functional correctness

observability and rollback

operational runbooks

support visibility

communication and success criteria
```

If one lane is missing, launch risk rises quickly.

## Walkthrough

Imagine adding a new scheduled-transfer guardrail.

A weak checklist checks only unit tests and basic staging flow.

A strong checklist asks:

- What happens to balances on timeout?
- Are retry and idempotency behaviors tested in staging and prod-like data?
- Can support identify failing transfers by id?
- Can an engineer pause the feature in minutes?
- What metrics will trigger an immediate rollback?
- How do we notify affected users and support for first failed transfers?

A fintech release often needs explicit preconditions around reconciliation and legal review, especially when payout behavior changes.

## Make it practical

My checklist has owners and pass/fail criteria per lane:

```txt
1) Product behavior
- acceptance criteria executed
- edge cases tested
- migration and backward compatibility considered

2) Engineering behavior
- idempotent behavior verified
- feature flags configured
- rollback path tested

3) Data and reconciliation
- ledger and status consistency checked
- monitoring query templates prepared
- reconciliation reconciliation tasks run successfully in staging

4) Support and operations
- internal runbook exists
- on-call notified
- escalation channels tested

5) Commercial and compliance
- legal/compliance check if claim language changed
- user-facing wording reviewed
- partner dependencies verified
```

This prevents late discovery that the team can not support its own launch.

## Common mistakes

A common mistake is checking only engineering tasks and leaving support blind.

Another is postponing reconciliation checks to post-launch, hoping anomalies are minimal. In fintech, reconciliation mismatches are often the first sign of a hidden release gap.

A third mistake is skipping rollback drills. If rollback requires ad-hoc instructions during incident, it is often too late.

## Check yourself

- What lanes should a fintech release checklist include?
- Why is rollback tested before launch?
- Why does readiness require support and operations sign-off?
- What reconciliation checks are needed before payments changes?
- How would you stop a launch if readiness fails?

## Interview version

I would use a release readiness checklist with explicit owners across product, engineering, data, support, and compliance. It should include behavior validation, idempotency and retry checks, reconciliation sanity checks, operational runbooks, alert thresholds, and rollback readiness. If any gate is unsafe, we pause and do not launch.
