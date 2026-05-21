---
id: tpm-ai-incident-communication
track: TPM
level: Foundational
category: AI Product Readiness
question: How do you communicate AI model incidents to non-technical teams and users in fintech?
sources:
  - label: Google: Responsible AI communications
    url: https://ai.google/responsibility/responsible-ai-practices/
  - label: Harvard Business Review: Explaining algorithmic decisions
    url: https://hbr.org/
---

## Learn it

Model incidents are often technical, but your communication audience is business, support, and users.

Beginners should separate:

```txt
what broke technically
what changed for user
what is happening now
what to expect
```

Good communication reduces rumor and rework.

## Walkthrough

A fraud AI temporarily over-blocks normal transfers.

Technical root might be model confidence drift, but users need to know why transfers are delayed and when recovery returns.

If you only say “AI regression,” product and support staff cannot act well.

Better communication:
- explain observed user behavior (delays/blocks),
- explain temporary impact (manual review),
- provide clear workaround,
- provide update cadence and ownership.

Do not overshare internal signals; communicate enough for safe action.

## Make it practical

Use three-layer messaging:

1. **Support team:** what to tell users and how to classify cases.
2. **Customer-facing:** plain language, expected timelines, and reassurance.
3. **Leadership:** risk impact, scope, recovery timeline.

Sample user message:

```txt
We are seeing more manual reviews in fraud checks today.
Most users can complete action with verification in 15–30 minutes.
No funds are being lost.
```

This avoids both panic and confusion.

## Common mistakes

Sharing too many technical internals and losing clarity.

No clear timeline and escalation cadence.

Different teams giving different language.

## Check yourself

- Why is audience-specific AI communication important?
- What should support know versus what users need to know?
- What is the safest minimal explanation for users?
- How can cadence reduce repeat escalations?
- What can go wrong without unified wording?

## Interview version

I communicate model incidents with layered language: support, customer, leadership each get purpose-fit information. The message states current user impact, workaround, timeline, and safety. That keeps business teams effective while preserving technical control.

