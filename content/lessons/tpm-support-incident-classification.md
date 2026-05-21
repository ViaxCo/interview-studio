---
id: tpm-support-incident-classification
track: TPM
category: Incident Management
level: Foundational
question: How would you classify and prioritize support incidents in a fintech team?
sources:
  - label: Atlassian: Incident management
    url: https://www.atlassian.com/incident-management/what-is-it
  - label: Google SRE: Service Level Objectives
    url: https://sre.google/sre-book/table-of-contents/#chapter-4-emergency-response
---

## Learn it

Support incidents are not all the same level of urgency. A payment outage and a cosmetic bug can both be annoying, but one can directly affect money movement and trust while the other may not.

For beginners, the first trap is treating every report as either “urgent” or “not urgent.”

A better model is:

```txt
customer impact

what breaks for users and who is affected


severity

what is the business risk if this continues


urgency

how quickly support, revenue, or reputation is damaged
```

In fintech, we usually classify with both impact and urgency together. If high-value users cannot move funds, severity is high even if the ticket count is low.

## Walkthrough

Imagine these two alerts arrive at 10:15 PM:

- Alert A: 2 enterprise users report failed card top-ups after a model update.
- Alert B: 900 users report that a non-critical dashboard chart uses one wrong label.

A weak triage reads “Alert B has more users, so it is more critical.”

A stronger triage asks:

- Who is blocked? If users cannot move money, impact is high.
- Is there a compliance or fraud risk? If yes, urgency increases.
- Are users getting wrong financial outcomes? Then this is often an immediate fix class.
- Can support reduce harm quickly? If yes, escalation speed can be adjusted.

Use a simple class like:

```txt
P0: Money movement, transfer block, account access lockout, security breach risk.
P1: Major feature unavailable for a major segment, elevated support volume.
P2: Degraded UX without financial risk.
P3: Low impact, low urgency, mostly cosmetic.
```

For fintech, severity should include reputation and finance consequences, not just page load times.

## Make it practical

A practical incident intake sheet usually includes:

- incident id
- channel
- affected feature
- affected users (count + segment)
- symptom
- money-risk flag
- security/risk flag
- workaround availability
- owner/team
- first action
- update frequency

Then classify in one pass:

1. Customer impact: is customer value creation blocked?
2. Financial risk: is money at risk now?
3. Trust risk: is brand trust likely to dip?
4. Regulatory risk: could this create compliance exposure?
5. Escalation requirement: do operations, legal, and leadership need immediate visibility?

This keeps the team from over-optimizing the wrong queue.

## Common mistakes

One common mistake is classifying by ticket volume alone. Twenty low-risk UI tickets can be lower priority than two blocked payments.

Another mistake is delaying owner assignment. If no owner is clear, response time will stall regardless of the right urgency label.

A third mistake is not including a workaround in the triage. Even before root-cause, a workable workaround can reduce user harm.

## Check yourself

- What are the two axes that define severity in fintech incidents?
- Why is money-risk separate from user-count risk?
- How would you classify a feature with low volume but legal compliance implications?
- Why is owner assignment critical in the first 10 minutes?
- What is a practical triage output by the end of initial assessment?

## Interview version

I would classify fintech incidents by customer impact and financial/compliance risk, then assign urgency based on harm likelihood. I would separate true money or trust blockers from cosmetic issues, assign ownership immediately, and include a workaround path. A good process uses a standard rubric, explicit severity labels, and a fast handoff path to operations, support, and leadership if money movement is at stake.
