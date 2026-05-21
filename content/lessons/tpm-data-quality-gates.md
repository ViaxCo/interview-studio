---
id: tpm-data-quality-gates
track: TPM
level: Foundational
category: Governance
question: What data quality gates should a fintech TPM add before using data in production decisions?
sources:
  - label: DAMA DMBOK Data Quality
    url: https://www.dama.org/
  - label: IBM: Data quality dimensions
    url: https://www.ibm.com/topics/data-quality
---

## Learn it

Decisions are only as good as the data feeding them. In fintech, that includes onboarding, payment, risk, and support data.

Beginner framing:

```txt
completeness
accuracy
timeliness
consistency
```

If any dimension fails, product decisions can become unfair or unsafe.

## Walkthrough

Suppose a fraud model uses source country, device, and transaction velocity.

If country field suddenly becomes missing for one partner, model outcomes drift fast.

Data quality gates should include:
- required fields complete,
- invalid format rate,
- duplicate transaction ratio,
- delayed arrival windows,
- and reconciliation consistency.

For production decisions, missing critical fields should fail fast and route for review.

## Make it practical

I use a gate template at every pipeline handoff:

```txt
input source
required fields
acceptance thresholds
owner
action on fail
```

Example:
- onboarding email required > 99.5% complete,
- recipient account number format > 99.9% valid,
- risk events delayed > 5 minutes triggers warning.

If a gate fails:
- pause automated downstream action,
- alert data owner,
- notify finance/product if customer-facing decisions change.

## Common mistakes

Assuming upstream completeness implies downstream trust.

Monitoring quality only as a dashboard and not linking it to behavior lock.

No ownership per data source.

## Check yourself

- Which four quality dimensions matter most in fintech product decisions?
- Why is quality gating different from one-time QA testing?
- What action should happen when a required source field fails?
- How should a data owner be notified?
- Why is low quality data dangerous for AI-assisted decisions?

## Interview version

I apply production data-quality gates before critical fintech decisions: required fields, format validity, latency, and reconciliation consistency. Gate failures block unsafe automation and trigger manual review, not silent model or product behavior.

