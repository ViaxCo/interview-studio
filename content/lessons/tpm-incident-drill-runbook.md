---
id: tpm-incident-drill-runbook
track: TPM
level: Foundational
category: Incident Management
question: Why should fintech teams run incident drills before a major payments release?
sources:
  - label: Google: Incident simulation practices
    url: https://sre.google/sre-book/table-of-contents/
  - label: AWS: Tabletop exercises for incident response
    url: https://aws.amazon.com/incident-response/
---

## Learn it

Incident readiness is tested before the first real emergency.

Beginners think drills are optional training. In fintech, they are operational rehearsal for high-stakes moments.

Use this purpose:

```txt
practice coordination
practice communication
practice escalation
measure gaps
```

Drills reveal weak links when no customer impact is happening.

## Walkthrough

Before a payroll release, run a scripted scenario:

- webhook delivery delayed
- payment status mismatch appears
- support queue spikes

Each participant plays a role:
- incident commander,
- support lead,
- engineering owner,
- risk/compliance observer.

After drill, track what happened:
- how fast ownership formed,
- whether update rhythm stayed stable,
- if escalation was right,
- if recovery action was executed safely.

This creates real readiness, not theoretical.

## Make it practical

I run short recurring drills:

1. **Setup:** realistic, realistic enough to force action.
2. **Execution:** 45-minute simulation with expected decision points.
3. **Debrief:** one-page gap list.
4. **Action:** fix one process weakness before the next week.

Use a scorecard:
- owner assignment time
- first update time
- correct routing rate
- post-drill action closure

## Common mistakes

Creating ultra-long drills with no business relevance.

Inviting too many participants and losing role clarity.

Treating drill outcomes as optional reports.

## Check yourself

- What does a fintech incident drill protect against?
- Which roles should be mandatory in a fintech incident drill?
- What are two practical metrics to track during simulation?
- How do drills improve confidence before launch?
- Why should drill actions produce real follow-up tasks?

## Interview version

I use incident drills to validate ownership, communication, escalation, and recovery behavior before high-risk releases. The goal is clear action under pressure, then concrete process fixes from learned gaps.

