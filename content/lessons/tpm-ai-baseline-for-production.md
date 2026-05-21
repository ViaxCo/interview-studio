---
id: tpm-ai-baseline-for-production
track: TPM
category: AI Product Readiness
level: Foundational
question: What must be in place before shipping a fintech AI feature to production?
sources:
  - label: NIST AI RMF: AI risk management
    url: https://www.nist.gov/itl/ai-risk-management-framework
  - label: Google: AI incident response overview
    url: https://services.google.com/fh/files/misc/responsible_ai_practices_white_paper.pdf
---

## Learn it

AI in fintech feels different because it can influence money decisions, approvals, fraud signals, and customer trust.

Before shipping, a beginner should understand “build first” is not enough. Shipping first requires a production baseline:

```txt
quality checks
human accountability
safety rails
auditability
monitoring
```

If any one layer is missing, the feature can move fast into user impact before you have control over harm.

## Walkthrough

Imagine an AI assistant that suggests credit limit adjustments.

Before launch, ask:

- What is the default action if AI confidence is low?
- Can a human operator override?
- What logging records are stored for each suggestion?
- How is model error detected quickly?
- What metric says “stop and investigate now”?

A rushed launch often forgets:
- explicit fallback behavior,
- decision visibility to the user and operations,
- and post-launch error detection.

So the pre-production checklist is not optional ceremony; it is product safety.

## Make it practical

I set a baseline using five minimum controls:

1. **Human-in-the-loop policy:** which actions require review.
2. **Risk boundaries:** max recommendation scope (e.g., no auto-decision above threshold).
3. **Logging contract:** log input snapshot, model version, recommendation, reviewer action.
4. **Rollback rule:** exact trigger for disabling AI assistance quickly.
5. **Support runbook:** script for operators when recommendations conflict with policy.

Example rollout flow:

```txt
internal pilot → shadow mode → constrained rollout → wider rollout with weekly review
```

This reduces blast radius while teams validate behavior in real users.

## Common mistakes

A common mistake is assuming model confidence equals business correctness.

Another is no override trail. If a human overrides suggestions, but nobody knows why, learning stalls.

Third is shipping without a clear rollback plan. In fintech, rollback time is part of quality.

## Check yourself

- What are the five minimum controls you need for fintech AI production?
- Why is logging more important than raw model accuracy in early launch?
- What triggers should pause model recommendations?
- How does human-in-the-loop reduce risk without slowing the feature entirely?
- What does a safe initial rollout look like?

## Interview version

Before launching AI in fintech, I require policy, controls, observability, and rollback paths. I define escalation thresholds, human override rules, and complete audit logging before broad rollout. The product ships safely when teams can explain, correct, and stop AI behavior confidently.

