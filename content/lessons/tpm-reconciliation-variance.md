---
id: tpm-reconciliation-variance
track: TPM
category: Transactions & Accounting
level: Foundational
question: What reconciliation checks should a TPM require before and after fintech payouts go live?
sources:
  - label: ODFI: Transaction reconciliation basics
    url: https://www.odfi.com/
  - label: Plaid: Reconciliation best practices
    url: https://plaid.com/docs/
---

## Learn it

Reconciliation is where finance, product, and engineering meet. If reconciliation variance is ignored, users may see wrong balances long after incident banners disappear.

Foundation-level thinking:

```txt
sum of events
sum of payouts
sum of external confirmations
difference = variance
```

Small variance can be normal if explained, but unexplained variance is a risk.

## Walkthrough

Suppose a day closes with:
- 10,000 payout requests,
- 9,980 settled confirmations,
- 20 pending too long,
- 20 mismatch totals.

If variance is not investigated in a taught way, you may miss the root cause:
- duplicate sends,
- timing window mismatch,
- external processor rounding,
- retry without idempotency.

Your reconciliation checks should separate:
- expected variance sources,
- error variance,
- fraud/fraud-review variance.

## Make it practical

I use a pre-launch and post-launch reconciliation framework:

1. **Pre-launch:** define source of truth tables and reconciliation owner.
2. **Go-live day:** compare internal ledger, partner ledger, and settlement reports every interval.
3. **Variance buckets:** rounding, duplication, delay, unknown.
4. **Escalation threshold:** when to page operations.
5. **Recovery plan:** freeze new payouts if unknown variance crosses limit.

Simple control:

```txt
variance %
<= 0.2%: monitor
0.2% - 1%: investigate before expansion
> 1%: pause cohort + review root cause
```

## Common mistakes

Treating all variance as expected jitter.

Investigating only after month-end close.

Lacking owners for external reconciliation feeds.

## Check yourself

- Why do payout systems need reconciliation thresholds?
- What are the three most common variance buckets?
- What signal should trigger operations escalation?
- How does reconciliation ownership reduce incident duration?
- Why is pause logic important for unknown variance?

## Interview version

I require clear pre/post launch reconciliation ownership with defined variance buckets and escalation thresholds. The checks compare internal state, partner confirmations, and settlements so unexplained gaps are caught early before trust or payouts are affected.

