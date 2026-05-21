---
id: tpm-merchant-risk-thresholds
track: TPM
level: Foundational
category: Risk & Compliance
question: How do you set and monitor merchant risk thresholds that can evolve over time?
sources:
  - label: OCC: Merchant risk management principles
    url: https://www.occ.treas.gov/topics/supervision-and-examination/banking-and-customer-protection/bank-products/index-banking-products.html
  - label: FSB: Guidelines on risk frameworks
    url: https://www.fsb.org/
---

## Learn it

Risk thresholds are a product control, not a static legal checkbox.

For fintech merchants, beginners should track:

```txt
what threshold means
who set it
who reviews it
what triggers change
```

Thresholds change as fraud patterns and user mix shift.

## Walkthrough

Suppose you set a velocity-based review threshold at 20 transfers/hour.

If conditions change and fraud increases, that threshold may be too high.

A mature approach:
- define initial thresholds,
- monitor alert/false-positive rates,
- run weekly review against outcomes,
- adjust only with documented rationale and communication.

Thresholds should have a built-in review cadence.

## Make it practical

I define a threshold playbook:

- current threshold value,
- rationale,
- owning team,
- review interval,
- change criteria,
- expected impact if threshold moves.

For operational safety:
- simulate threshold moves on historical data,
- measure impact on completion and fraud,
- communicate change to support and compliance before activation.

## Common mistakes

Changing thresholds in response to one noisy incident.

Moving risk gates without recording rationale.

No review cadence and no rollback plan.

## Check yourself

- What should every merchant risk threshold include?
- Why do thresholds require explicit owners?
- How do you avoid threshold overfitting?
- What are two outcomes to monitor after a threshold change?
- Why should threshold changes be documented?

## Interview version

I define risk thresholds with owners, rationale, and periodic review. I simulate changes before rollout, monitor fraud and user impact afterward, and only adjust with documented decisions so the control remains understandable and auditable.

