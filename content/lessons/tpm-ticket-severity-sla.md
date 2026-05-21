---
id: tpm-ticket-severity-sla
track: TPM
category: Agile Delivery
level: Foundational
question: How do you define and apply severity and SLA for support tickets?
sources:
  - label: Atlassian: ITIL incident priority guidance
    url: https://www.atlassian.com/incident-management/itil#service-impact
  - label: ServiceNow: Priority and impact
    url: https://www.servicenow.com/products/itsm/priority-and-urgency.html
---

## Learn it

A support queue can look urgent and still need a calm response plan. Severity tells how serious the issue is. SLA tells how fast we are expected to resolve, respond, or escalate.

Beginners often confuse severity with urgency.

A simple way to separate:

```txt
Severity

What is broken and how bad is the user/business impact.

SLA

What is the promised or agreed response and recovery target.
```

A fintech example: a single VIP transfer failure may deserve low queue length but high severity and tight SLA.

## Walkthrough

Suppose you support a remittance feature.

- A user cannot upload ID documents after policy changes.
- Ten users can see a typo on a tooltip.

Severity for identity upload is higher because it blocks onboarding and potentially cash flow. The tooltip is support risk but not critical to core money movement.

To define practical SLAs, combine:

- time to first response
- time to workaround
- time to permanent fix
- update cadence
- escalation thresholds

A good table helps:

```txt
S1 (Critical): first response < 5 min; workaround < 30 min; leadership updates every 30 min.
S2 (High): first response < 30 min; workaround < 4h; regular incident channel updates.
S3 (Medium): same-day update with business-hours recovery.
S4 (Low): update in next cycle with transparent status notes.
```

These numbers are examples. The lesson is that each company needs the same shared understanding and visible ownership.

## Make it practical

I use a severity ladder with measurable triggers:

- Financial impact threshold
- User cohort value
- Platform availability impact
- Compliance visibility requirement

Then I attach SLA commitments:

- response-time promise
- investigation handoff
- communication cadence
- “what counts as resolved” definition

This reduces debate during incidents because the team is no longer arguing labels; it is enforcing agreed outcomes.

## Common mistakes

A common mistake is making an SLA policy that no one updates during incidents. Promise without ownership is not a plan.

Another mistake is using one default SLA for all queues. High-risk flows need stricter thresholds than informational features.

A third mistake is defining SLA with a single number only. You need at least response time and resolution confidence, plus update cadence.

## Check yourself

- What is the difference between severity and urgency?
- Why is cohort/value a factor in fintech severity?
- What should a severity-SLA matrix include?
- Why does update cadence matter as much as fix time?
- What is the harm in a single generic SLA across all teams?

## Interview version

I would define severity by customer and financial impact and map each severity level to SLA commitments for response, workaround, recovery, and communication. The point is not only speed, but also predictability: every team and support rep knows what to do and when, especially for money-critical features.
