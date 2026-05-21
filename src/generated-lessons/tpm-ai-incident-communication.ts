import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-ai-incident-communication",
  "track": "TPM",
  "category": "AI Product Readiness",
  "level": "Foundational",
  "question": "How do you communicate AI model incidents to non-technical teams and users in fintech?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Model incidents are often technical, but your communication audience is business, support, and users.\n\nBeginners should separate:\n\n```txt\nwhat broke technically\nwhat changed for user\nwhat is happening now\nwhat to expect\n```\n\nGood communication reduces rumor and rework."
    },
    {
      "title": "Walkthrough",
      "body": "A fraud AI temporarily over-blocks normal transfers.\n\nTechnical root might be model confidence drift, but users need to know why transfers are delayed and when recovery returns.\n\nIf you only say “AI regression,” product and support staff cannot act well.\n\nBetter communication:\n- explain observed user behavior (delays/blocks),\n- explain temporary impact (manual review),\n- provide clear workaround,\n- provide update cadence and ownership.\n\nDo not overshare internal signals; communicate enough for safe action."
    },
    {
      "title": "Make it practical",
      "body": "Use three-layer messaging:\n\n1. **Support team:** what to tell users and how to classify cases.\n2. **Customer-facing:** plain language, expected timelines, and reassurance.\n3. **Leadership:** risk impact, scope, recovery timeline.\n\nSample user message:\n\n```txt\nWe are seeing more manual reviews in fraud checks today.\nMost users can complete action with verification in 15–30 minutes.\nNo funds are being lost.\n```\n\nThis avoids both panic and confusion."
    },
    {
      "title": "Common mistakes",
      "body": "Sharing too many technical internals and losing clarity.\n\nNo clear timeline and escalation cadence.\n\nDifferent teams giving different language."
    }
  ],
  "answer": "Model incidents are often technical, but your communication audience is business, support, and users.",
  "reasoning": "Use three-layer messaging:\n\n1. **Support team:** what to tell users and how to classify cases.\n2. **Customer-facing:** plain language, expected timelines, and reassurance.\n3. **Leadership:** risk impact, scope, recovery timeline.\n\nSample user message:\n\n```txt\nWe are seeing more manual reviews in fraud checks today.\nMost users can complete action with verification in 15–30 minutes.\nNo funds are being lost.\n```\n\nThis avoids both panic and confusion.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is audience-specific AI communication important?",
    "What should support know versus what users need to know?",
    "What is the safest minimal explanation for users?",
    "How can cadence reduce repeat escalations?",
    "What can go wrong without unified wording?"
  ],
  "interviewAnswer": "I communicate model incidents with layered language: support, customer, leadership each get purpose-fit information. The message states current user impact, workaround, timeline, and safety. That keeps business teams effective while preserving technical control.",
  "sourceLinks": [
    {
      "label": "Google: Responsible AI communications",
      "url": "https://ai.google/responsibility/responsible-ai-practices/"
    },
    {
      "label": "Harvard Business Review: Explaining algorithmic decisions",
      "url": "https://hbr.org/"
    }
  ],
  "beginnerExplanation": "Model incidents are often technical, but your communication audience is business, support, and users.\n\nBeginners should separate:\n\n```txt\nwhat broke technically\nwhat changed for user\nwhat is happening now\nwhat to expect\n```\n\nGood communication reduces rumor and rework.",
  "example": "A fraud AI temporarily over-blocks normal transfers.\n\nTechnical root might be model confidence drift, but users need to know why transfers are delayed and when recovery returns.\n\nIf you only say “AI regression,” product and support staff cannot act well.\n\nBetter communication:\n- explain observed user behavior (delays/blocks),\n- explain temporary impact (manual review),\n- provide clear workaround,\n- provide update cadence and ownership.\n\nDo not overshare internal signals; communicate enough for safe action.",
  "commonMistakes": "Sharing too many technical internals and losing clarity.\n\nNo clear timeline and escalation cadence.\n\nDifferent teams giving different language."
};
