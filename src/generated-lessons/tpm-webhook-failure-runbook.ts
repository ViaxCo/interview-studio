import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-webhook-failure-runbook",
  "track": "TPM",
  "category": "API & Partner Integration",
  "level": "Foundational",
  "question": "How would you build a webhook failure runbook for a fintech integration?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "A webhook is a message from a partner saying \"something happened.\" In fintech, those messages can change whether you release funds, show status, or escalate support.\n\nA beginner trap is treating webhooks as optional observability. They are operationally critical.\n\nUse this mental model:\n\n```txt\nintent\n\npartner tells us an event happened\n\nverification\n\nwe check authenticity and idempotency\n\nreliability\n\nwe retry safely and keep an audit trail\n```\n\nThe runbook is the shared playbook for what the team does when the message is missing, late, duplicated, or malformed."
    },
    {
      "title": "Walkthrough",
      "body": "Imagine a payout webhook that marks transfer as completed.\n\nFailure scenarios:\n\n- webhook never arrives\n- arrives after five minutes\n- same webhook delivered twice\n- webhook signature invalid\n\nIf each case has a documented behavior, support and operations are no longer guessing.\n\nA beginner response should cover:\n\n- event signature validation\n- retries with backoff and cap\n- idempotency key checks\n- reconciliation path when webhook and internal status disagree\n- ownership and handoff conditions"
    },
    {
      "title": "Make it practical",
      "body": "A minimal fintech webhook runbook includes:\n\n```txt\n1) Detect: no event in X minutes for known action\n2) Validate: signature, payload, and event id\n3) Investigate: compare internal action id, partner logs, queue health\n4) Heal: replay missed events or manual sync job\n5) Confirm: status parity between systems\n6) Communicate: support and customer message if needed\n7) Postmortem: reason, fix, prevention\n```\n\nInclude a “do not” section too:\n\n- do not apply webhook updates without idempotency checks\n- do not show partner status directly to user without reconciliation\n- do not assume retry means eventual consistency happened"
    },
    {
      "title": "Common mistakes",
      "body": "A common mistake is one-way debugging. Teams debug only outbound calls and forget incoming event processing.\n\nAnother is no manual repair path. If a webhook is missed for ten minutes, there should still be a recovery route.\n\nA third is lacking ownership boundaries. Webhook incidents cross product, platform, and support; owner clarity should be built in."
    }
  ],
  "answer": "A webhook is a message from a partner saying \"something happened.\" In fintech, those messages can change whether you release funds, show status, or escalate support.",
  "reasoning": "A minimal fintech webhook runbook includes:\n\n```txt\n1) Detect: no event in X minutes for known action\n2) Validate: signature, payload, and event id\n3) Investigate: compare internal action id, partner logs, queue health\n4) Heal: replay missed events or manual sync job\n5) Confirm: status parity between systems\n6) Communicate: support and customer message if needed\n7) Postmortem: reason, fix, prevention\n```\n\nInclude a “do not” section too:\n\n- do not apply webhook updates without idempotency checks\n- do not show partner status directly to user without reconciliation\n- do not assume retry means eventual consistency happened",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What does the runbook need to cover on first detection of webhook failure?",
    "Why is idempotency central in webhook workflows?",
    "How do you verify webhook and internal status parity?",
    "What should trigger manual repair vs automated replay?",
    "Which teams should be alerted when webhook failure rate increases?"
  ],
  "interviewAnswer": "I would document webhook reliability as a first-class operational flow: detect, validate, reconcile, recover, and communicate. The runbook should define ownership, retry/replay rules, idempotency checks, and manual fallback steps so finance, support, and engineering can restore confidence quickly.",
  "sourceLinks": [
    {
      "label": "Stripe: Webhook endpoint guidelines",
      "url": "https://stripe.com/docs/webhooks/quickstart"
    },
    {
      "label": "Twilio: Webhook reliability patterns",
      "url": "https://www.twilio.com/docs/glossary/webhook"
    }
  ],
  "beginnerExplanation": "A webhook is a message from a partner saying \"something happened.\" In fintech, those messages can change whether you release funds, show status, or escalate support.\n\nA beginner trap is treating webhooks as optional observability. They are operationally critical.\n\nUse this mental model:\n\n```txt\nintent\n\npartner tells us an event happened\n\nverification\n\nwe check authenticity and idempotency\n\nreliability\n\nwe retry safely and keep an audit trail\n```\n\nThe runbook is the shared playbook for what the team does when the message is missing, late, duplicated, or malformed.",
  "example": "Imagine a payout webhook that marks transfer as completed.\n\nFailure scenarios:\n\n- webhook never arrives\n- arrives after five minutes\n- same webhook delivered twice\n- webhook signature invalid\n\nIf each case has a documented behavior, support and operations are no longer guessing.\n\nA beginner response should cover:\n\n- event signature validation\n- retries with backoff and cap\n- idempotency key checks\n- reconciliation path when webhook and internal status disagree\n- ownership and handoff conditions",
  "commonMistakes": "A common mistake is one-way debugging. Teams debug only outbound calls and forget incoming event processing.\n\nAnother is no manual repair path. If a webhook is missed for ten minutes, there should still be a recovery route.\n\nA third is lacking ownership boundaries. Webhook incidents cross product, platform, and support; owner clarity should be built in."
};
