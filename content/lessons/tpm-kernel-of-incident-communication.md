---
id: tpm-kernel-of-incident-communication
track: TPM
category: Incident Management
level: Foundational
question: What should incident communication look like in the first 30 minutes of a fintech incident?
sources:
  - label: Google SRE: Incident response lifecycle
    url: https://sre.google/sre-book/table-of-contents/#chapter-7
  - label: Atlassian: Incident communication best practices
    url: https://www.atlassian.com/incident-management/how-to-build-an-incident-response-plan
---

## Learn it

In a financial product, unclear communication is often worse than the root technical problem for a short period.

Beginners usually do one of two things: either overshare risk details or over-hide everything. Both create harm.

Use a three-part discipline:

```txt
what happened
what it means now
what we are doing next
```

The goal is not a perfect explanation. The goal is a stable, repeated message for users, support, and leadership.

## Walkthrough

At 2:15 PM, support starts receiving complaints that card payments are taking longer.

At the same time, engineering has not confirmed if this is timeout retries, provider degradation, or a card gateway issue.

Your first update should be:

1. State the observed impact: “Some card payments may be delayed.”
2. State safe boundaries: “You can still view balances; new transfers may be delayed.”
3. State actions and cadence: “We are validating the card gateway and will update every 30 minutes.”

This is enough for everyone to route support calls correctly.

As facts improve, add:

- who is affected,
- workaround if any,
- and the expected recovery rhythm.

## Make it practical

A first-30-minute communication checklist:

```txt
impact summary (one sentence)
current hypothesis level
immediate workaround (if any)
owner and escalation point
next update timestamp
```

If there is customer-facing consequence, include a short status summary for support:

- affected features
- known user symptoms
- who is impacted (segment)
- where to apply status tag in CRM / support queue

I often create a message draft template so no one writes from scratch.

```txt
Template:
"We are seeing delayed settlements for feature X. This does not affect all users.
Estimated risk: medium. No confirmed financial misallocation.
Containment: retry throttled/reconciliation paused.
Next update at 15:00 UTC."
```

## Common mistakes

A common mistake is waiting for perfect certainty before sending an update. Waiting creates rumor-driven communication.

Another mistake is using vague language: “We are looking into it.” Support can’t prioritize with that alone.

Third, teams sometimes post technical jargon. Customers care about outcome, not internal stack details.

## Check yourself

- What should happen in the first message to support leadership?
- Why is update cadence as important as technical accuracy?
- How do you keep technical updates understandable across teams?
- What is the harm of saying “all clear” too early?
- What is your channel plan when user impact changes quickly?

## Interview version

I send a short, structured first message within 30 minutes: impact, scope, immediate mitigation, and next update time. I avoid speculation and jargon, but I do share a clear status rhythm. This reduces support noise, sets expectations, and keeps decision-makers aligned while engineering confirms root cause.

