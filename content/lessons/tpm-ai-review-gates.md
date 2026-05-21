---
id: tpm-ai-review-gates
track: TPM
category: AI Product Readiness
level: Foundational
question: How do you set review gates for AI changes before they go to production in fintech?
sources:
  - label: ISO 42001: AI management systems
    url: https://www.iso.org/standard/81230.html
  - label: NIST AI RMF: Governing risk
    url: https://www.nist.gov/itl/ai-risk-management-framework
---

## Learn it

AI improvements can be pushed quickly, but in fintech any model change can affect risk, trust, and money outcomes.

Beginners usually ask “who approves deployment?” when they also need “what evidence must be present?”

Use a gated checklist:

```txt
accuracy check
harm check
business check
human check
rollback check
```

The gate is not bureaucracy; it is speed with control.

## Walkthrough

Suppose the risk model threshold is proposed to lower false positives.

Before production, check:
- historical impact on approved/declined split,
- any increase in appeals,
- whether confidence now routes too many exceptions to manual review,
- and whether explanations are still understandable for auditors and support.

If one gate fails, do not push.

## Make it practical

I define a pre-release gate template:

1. **Model behavior report** with sample drift and error class.
2. **Policy check** by risk/compliance stakeholders.
3. **Ops readiness** for monitoring and override path.
4. **Support readiness** with updated scripts for changed behavior.
5. **Launch scope** and blast-radius limit.
6. **Rollback trigger** with clear date and owner.

A lightweight rule:

```txt
no gate passed -> no production release
partial gate -> constrained release only
all gates passed -> wider rollout
```

## Common mistakes

Missing explainability and auditability expectations in release gates.

Using one gate review for all AI features regardless of use impact.

Assuming test data quality is enough without production sampling checks.

## Check yourself

- What five gates should always be present for fintech AI model changes?
- Why is operations readiness separate from model quality?
- What is the purpose of a constrained rollout gate outcome?
- How do support and compliance become part of the go/no-go decision?
- What role does rollback trigger play in gate design?

## Interview version

I use phased AI release gates: behavior metrics, policy alignment, operations readiness, support readiness, and rollback readiness. A model change ships only when all gates pass or with explicit constraints and a fast disable path.

