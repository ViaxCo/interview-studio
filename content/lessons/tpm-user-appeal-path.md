---
id: tpm-user-appeal-path
track: TPM
category: Customer Operations
level: Foundational
question: How should a fintech TPM design an appeal path for users blocked by automated decisions?
sources:
  - label: CFPB: Complaint and adverse action notices
    url: https://www.consumerfinance.gov/
  - label: FCA: Customer challenge principles
    url: https://www.fca.org.uk/
---

## Learn it

Automated systems in fintech can block users for legitimate reasons, but also occasionally unfairly block valid users.

Beginners usually focus on detection and forget appeals. For trustworthy products, appeal pathways are core design.

Use this flow:

```txt
automatic decision
clear reason class
easy appeal action
reviewer ownership
decision + lesson
```

The difference between a good and bad fintech AI system is often the appeal experience.

## Walkthrough

Scenario: a transfer is declined for identity mismatch.

User gets generic rejection, no explanation, and no way to contest. Trust is lost and support load rises.

Better flow:

1. show safe reason class (`unable to verify identity`, `document quality issue`, `policy review needed`),
2. provide a structured appeal button,
3. route to manual reviewer with context,
4. reply with outcome and expected ETA.

The first appeal should be usable by non-technical customers.

## Make it practical

I design a minimum appeal contract:

- appeal start within app or web with upload of missing evidence,
- expected first review SLA,
- single queue with SLA priority,
- clear statuses (`submitted`, `under review`, `resolved`, `needs more info`),
- audit record with date, reviewer, and reason.

Also keep FAQ and template responses for common outcomes to protect consistency.

## Common mistakes

Hiding appeal options behind support call and making the process hard.

Using binary responses with no intermediate statuses.

Not closing loop with outcomes and appeal metrics.

## Check yourself

- What makes an appeal path “usable” for users?
- Why is manual review owner assignment important?
- How should status updates be phrased to avoid over-promising?
- Why must appeals be auditable?
- What metric shows your appeal process is healthy?

## Interview version

I build appeals as first-class product behavior, not an exception flow. Users should see a safe reason class, submit evidence, receive clear status updates, and get a tracked manual decision. Auditable outcomes are essential for fairness and trust in fintech.

