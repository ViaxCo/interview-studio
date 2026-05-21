---
id: tpm-webhook-failure-runbook
track: TPM
category: API & Partner Integration
level: Foundational
question: How would you build a webhook failure runbook for a fintech integration?
sources:
  - label: Stripe: Webhook endpoint guidelines
    url: https://stripe.com/docs/webhooks/quickstart
  - label: Twilio: Webhook reliability patterns
    url: https://www.twilio.com/docs/glossary/webhook
---

## Learn it

A webhook is a message from a partner saying "something happened." In fintech, those messages can change whether you release funds, show status, or escalate support.

A beginner trap is treating webhooks as optional observability. They are operationally critical.

Use this mental model:

```txt
intent

partner tells us an event happened

verification

we check authenticity and idempotency

reliability

we retry safely and keep an audit trail
```

The runbook is the shared playbook for what the team does when the message is missing, late, duplicated, or malformed.

## Walkthrough

Imagine a payout webhook that marks transfer as completed.

Failure scenarios:

- webhook never arrives
- arrives after five minutes
- same webhook delivered twice
- webhook signature invalid

If each case has a documented behavior, support and operations are no longer guessing.

A beginner response should cover:

- event signature validation
- retries with backoff and cap
- idempotency key checks
- reconciliation path when webhook and internal status disagree
- ownership and handoff conditions

## Make it practical

A minimal fintech webhook runbook includes:

```txt
1) Detect: no event in X minutes for known action
2) Validate: signature, payload, and event id
3) Investigate: compare internal action id, partner logs, queue health
4) Heal: replay missed events or manual sync job
5) Confirm: status parity between systems
6) Communicate: support and customer message if needed
7) Postmortem: reason, fix, prevention
```

Include a “do not” section too:

- do not apply webhook updates without idempotency checks
- do not show partner status directly to user without reconciliation
- do not assume retry means eventual consistency happened

## Common mistakes

A common mistake is one-way debugging. Teams debug only outbound calls and forget incoming event processing.

Another is no manual repair path. If a webhook is missed for ten minutes, there should still be a recovery route.

A third is lacking ownership boundaries. Webhook incidents cross product, platform, and support; owner clarity should be built in.

## Check yourself

- What does the runbook need to cover on first detection of webhook failure?
- Why is idempotency central in webhook workflows?
- How do you verify webhook and internal status parity?
- What should trigger manual repair vs automated replay?
- Which teams should be alerted when webhook failure rate increases?

## Interview version

I would document webhook reliability as a first-class operational flow: detect, validate, reconcile, recover, and communicate. The runbook should define ownership, retry/replay rules, idempotency checks, and manual fallback steps so finance, support, and engineering can restore confidence quickly.
