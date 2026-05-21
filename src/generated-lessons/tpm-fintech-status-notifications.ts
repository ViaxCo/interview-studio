import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-fintech-status-notifications",
  "track": "TPM",
  "category": "Product Operations",
  "level": "Foundational",
  "question": "How do you design status notifications for fintech users when processing is delayed?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "In fintech, delay is not just inconvenience — it is trust.\n\nBeginners sometimes think any delay notification should be apologetic only. Better is to make it useful.\n\nFor user trust, status updates should cover:\n\n```txt\nstate\nnext action\nexpected update\nhuman support path\n```\n\nThis reduces repeated support tickets and support overload."
    },
    {
      "title": "Walkthrough",
      "body": "A user initiated card top-up and sees “processing.”\n\nIf the system is slow, and the user gets no update, they may open multiple support tickets and start duplicate payments.\n\nBetter status design:\n\n- show state transitions like `submitted`, `pending risk check`, `queued`, `completed`.\n- give one clear expected update window (`within 30 minutes`) when exact time is unknown.\n- offer a visible support path: `Need help?`\n- avoid blaming the user for backend delay.\n\nFor enterprise users, include a trust signal:\n- incident link or reference id\n- whether funds are safe\n- whether support is currently handling the issue"
    },
    {
      "title": "Make it practical",
      "body": "I design status communication around three moments:\n\n1. **On delay detection:** update in-app and by push/email, not only support response.\n2. **During delay:** periodic progress updates with known state and next check time.\n3. **Resolution:** completion message and “why this happened” summary.\n\nThe content quality matters:\n\n```txt\nGood:\n\"Your top-up is delayed during anti-fraud validation. Funds are not lost and remain secured.\"\n\nBad:\n\"Transaction processing issue. Please try again later.\"\n```"
    },
    {
      "title": "Common mistakes",
      "body": "Overloading users with raw error codes instead of plain outcomes.\n\nUsing one generic message for all delays.\n\nNot linking in-app updates to support queue data, causing duplication."
    }
  ],
  "answer": "In fintech, delay is not just inconvenience — it is trust.",
  "reasoning": "I design status communication around three moments:\n\n1. **On delay detection:** update in-app and by push/email, not only support response.\n2. **During delay:** periodic progress updates with known state and next check time.\n3. **Resolution:** completion message and “why this happened” summary.\n\nThe content quality matters:\n\n```txt\nGood:\n\"Your top-up is delayed during anti-fraud validation. Funds are not lost and remain secured.\"\n\nBad:\n\"Transaction processing issue. Please try again later.\"\n```",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What does useful delay status include besides apology?",
    "How does state-specific messaging reduce repeated user actions?",
    "Why is expected update timing important?",
    "What does “funds are safe” language communicate?",
    "How do you connect status notifications with support workflows?"
  ],
  "interviewAnswer": "I define status notifications around clear state, user-facing safety, and timing expectations. If a delay happens, we communicate what happened, what remains pending, and what users should do next, with a defined support path so trust is maintained during uncertainty.",
  "sourceLinks": [
    {
      "label": "NIST: Incident and outage communication",
      "url": "https://www.nist.gov/cyberframework"
    },
    {
      "label": "Intercom: Building clear status and incident updates",
      "url": "https://www.intercom.com/blog/product-update-communications/"
    }
  ],
  "beginnerExplanation": "In fintech, delay is not just inconvenience — it is trust.\n\nBeginners sometimes think any delay notification should be apologetic only. Better is to make it useful.\n\nFor user trust, status updates should cover:\n\n```txt\nstate\nnext action\nexpected update\nhuman support path\n```\n\nThis reduces repeated support tickets and support overload.",
  "example": "A user initiated card top-up and sees “processing.”\n\nIf the system is slow, and the user gets no update, they may open multiple support tickets and start duplicate payments.\n\nBetter status design:\n\n- show state transitions like `submitted`, `pending risk check`, `queued`, `completed`.\n- give one clear expected update window (`within 30 minutes`) when exact time is unknown.\n- offer a visible support path: `Need help?`\n- avoid blaming the user for backend delay.\n\nFor enterprise users, include a trust signal:\n- incident link or reference id\n- whether funds are safe\n- whether support is currently handling the issue",
  "commonMistakes": "Overloading users with raw error codes instead of plain outcomes.\n\nUsing one generic message for all delays.\n\nNot linking in-app updates to support queue data, causing duplication."
};
