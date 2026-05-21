---
id: tpm-incident-root-cause-framework
track: TPM
category: Incident Management
level: Foundational
question: How do you run a fast root-cause framework when one fintech incident spans product, engineering, and support?
sources:
  - label: Google SRE: Incident management framework
    url: https://sre.google/sre-book/table-of-contents/
  - label: Atlassian: Five Whys for problem investigation
    url: https://www.atlassian.com/incident-management/five-whys
---

## Learn it

In a fintech system, incidents often have overlapping symptoms:
- support sees customer complaints,
- engineering sees failed jobs,
- finance sees incorrect reconciliations.

Beginners usually jump directly to fixing the symptom. A better foundation is:

```txt
observe
isolate layer
validate assumptions
fix loop
share learnings
```

This framework prevents repeated incidents caused by one-layer thinking.

## Walkthrough

Imagine scheduled payouts show as “completed” in the app but are still pending in the ledger partner.

If you fix only the app status display, reconciliation still fails and trust still drops.

Use a simple investigation sequence:

1. **Layer separation:** app layer, orchestration layer, ledger layer, partner layer.
2. **Single hypothesis:** is it timing, state write, or reporting lag?
3. **Evidence pull:** compare user-visible status, internal event logs, and partner callback data.
4. **Human impact check:** how many users affected and whether funds are at risk.
5. **Action:** patch immediate confusion and assign long-term cause owner.

You do not need to identify all reasons in 20 minutes. You need a clear chain from symptom to one confirmed root candidate.

## Make it practical

I use a one-page root-cause board:

```txt
symptom
affected flow
checked layer
evidence
current hypothesis
owner
temporary mitigation
permanent fix
```

Keep it updated live during incident:

- `investigating`: checking layer and evidence
- `mitigating`: short-term mitigation applied
- `confirming`: fix verified in pilot
- `closed`: incident solved and follow-up task opened

## Common mistakes

A common mistake is blaming only the surface. If you only fix UI wording, backend corruption persists.

Another is delaying root-cause ownership until after public status update.

Third is not assigning a permanent fix owner; you finish the day with a workaround and no durable closure.

## Check yourself

- Which layers should you check first for transaction state mismatch?
- Why does layer-by-layer isolation speed up decision quality?
- What is the difference between mitigation and permanent fix?
- What should the root-cause board include for handoff?
- Why is ownership assignment required before postmortem?

## Interview version

I start with a layer-first root-cause framework: isolate app, orchestration, ledger, and partner paths, then validate against concrete evidence. I record one confirmed hypothesis, apply a mitigation quickly, and assign a permanent owner for the same run so the issue doesn’t repeat under the same conditions.

