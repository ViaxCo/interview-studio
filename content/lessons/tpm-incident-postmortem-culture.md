---
id: tpm-incident-postmortem-culture
track: TPM
category: Incident Management
level: Foundational
question: How do you run a postmortem that teaches the team instead of assigning blame?
sources:
  - label: PagerDuty: Incident retrospectives
    url: https://www.pagerduty.com/blog/incident-review-retrospectives/
  - label: Atlassian: Blameless postmortems
    url: https://www.atlassian.com/incident-management/blameless-postmortems
---

## Learn it

A postmortem is not a punishment session. It is learning infrastructure.

Beginners often confuse explanation with blame. In strong teams, learning beats blame.

Think of a postmortem as:

```txt
what happened
what worked
what failed
what changes now
```

The goal is to prevent recurrence with clear action ownership.

## Walkthrough

A recurring incident: card top-up failures happen around month-end.

A blame-only review may focus on “who broke it.” A teaching review asks:

- what sequence led to failure,
- what signal was missed,
- what decision delayed mitigation,
- what process can catch this earlier.

A concise template:

```txt
timeline
impact
root causes (technical + process + people)
corrective actions
owners
target date
```

This creates repeatable learning, not one-off memory.

## Make it practical

For foundational discipline, run a short postmortem format:

1. 24-hour factual timeline.
2. 48-hour action list with owners.
3. 2-week follow-up check on each action.
4. One prevention control added to runbook or SLA matrix.

Also include:
- one “customer communication” lesson,
- one “engineering telemetry” lesson,
- one “decision threshold” lesson.

## Common mistakes

No timeline, only opinions.

Ignoring human process causes and only focusing on code.

No closure check after action items, causing repeated failures.

## Check yourself

- What does a blameless review enable?
- Why is a timeline necessary before opinion?
- What action should happen within 48 hours?
- What is the value of separating technical and process causes?
- How do you verify follow-through?

## Interview version

I run postmortems in a blameless format with timeline, impact, causes, and owner-driven actions. I include a 48-hour action check and close the loop later, so the team learns and prevents similar incidents without blame games.

