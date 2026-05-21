---
id: tpm-incident-commander-role
track: TPM
level: Foundational
category: Incident Management
question: What is the Incident Commander role in fintech incident handling, and how should it operate?
sources:
  - label: AWS: Incident response roles
    url: https://aws.amazon.com/incident-response/
  - label: SRE: Incident Commander model
    url: https://sre.google/sre-book/table-of-contents/
---

## Learn it

In a real fintech outage, everyone can work on parts. Someone still needs one person making decisions.

Beginner perspective:

```txt
someone owns the now
someone coordinates updates
someone tracks what changed
```

The Incident Commander (IC) is not the best engineer. The IC is the clarity owner.

## Walkthrough

An identity verification outage appears as failed transfers.

Without IC:
- product changes fixes,
- support changes scripts,
- engineering checks errors,
- leadership waits for updates.

With IC:
- a designated person owns status updates,
- one action list is visible,
- engineering and support are synchronized,
- leadership gets one channel and one update schedule.

Clear commander behavior is often the difference between controlled recovery and chaos.

## Make it practical

I define IC responsibility in phases:

1. **Start:** claim incident and set severity.
2. **During:** coordinate triage, updates, and mitigation decisions.
3. **Escalation:** call in needed teams, not all teams.
4. **Resolution:** verify recovery and handover to postmortem.

Also include support for IC:
- a short incident template,
- a “do not discuss scope” rule during hot phase,
- a decision log for what changed and why.

## Common mistakes

Not assigning IC early and letting confusion multiply.

IC trying to solve every technical detail instead of coordinating.

No handoff notes when recovery begins.

## Check yourself

- What exactly does an IC own in the first 30 minutes?
- Why should communication cadence be assigned?
- What is the benefit of a decision log?
- How does IC reduce duplicated work?
- What must happen before IC hands off to postmortem?

## Interview version

I define Incident Commander as the decision and communication owner during fintech incidents. They coordinate severity, updates, mitigation, and escalation paths, with support and engineering aligned to one action board and clear handoff criteria.

