---
id: tpm-slo-for-money-movements
track: TPM
category: Monitoring & Ops
level: Foundational
question: How do you define SLIs/SLOs for money movement features versus non-financial features?
sources:
  - label: Google: SRE Workbook on SLIs and SLOs
    url: https://sre.google/sre-book/part-iii/
  - label: AWS: Best practices for operational excellence
    url: https://docs.aws.amazon.com/wellarchitected/latest/framework/wat-operational-excellence.html
---

## Learn it

Not all features deserve the same strictness. A money transfer that is delayed has different risk than a delayed transaction tag in analytics.

At foundation level, define:

```txt
SLI: what we measure
SLO: target reliability bar
error budget: tolerated failure before urgent action
```

For fintech, I usually separate financial-path SLIs from support/surface SLIs.

## Walkthrough

Suppose you run two functions:
- `transfer.create` (money moves)
- `summary.export` (reporting)

If both share one SLO, teams might hide transfer reliability problems by letting low-risk reporting behavior consume budget.

Define separate SLIs:

- money movement completion rate
- hold/reversal accuracy
- settlement latency
- support tickets per transaction

And define less critical SLIs for:

- report generation reliability
- activity feed rendering speed

This split creates clearer tradeoffs when incidents happen.

## Make it practical

A practical fintech SLO split:

```txt
SLO-1 (money movement):
  availability >= 99.9% by successful completions
  p95 completion <= 45s
  failed/held transactions <= 0.5%

SLO-2 (non-financial UX):
  dashboard chart load within target latency
  status page refresh reliability
```

Then define what happens when SLO-1 breaches:
- trigger dedicated incident channel,
- notify finance and leadership,
- pause new non-essential releases if needed.

Keep the budget visible so teams can see how close we are to urgent recovery.

## Common mistakes

Treating all product pages as equally critical.

Using a single SLO that hides high-impact financial failures in aggregate stats.

Not translating SLO breach into action. A number without response thresholds is just decoration.

## Check yourself

- Why should money movement have stricter SLIs than non-financial flows?
- What happens if reporting failure hides transfer risk?
- What two fields make an SLO useful in decisions?
- What is the first response step on SLO breach for transfers?
- How does error budget support product tradeoffs?

## Interview version

I define separate SLOs for money movement and non-financial flows. Money-critical paths get stricter availability and latency targets with explicit breach owners. This keeps the team from trading reporting polish for transfer safety and forces immediate action when core financial reliability drops.

