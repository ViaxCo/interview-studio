import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-payment-fallback-tree",
  "track": "TPM",
  "category": "Payments Operations",
  "level": "Foundational",
  "question": "How do you design fallback flows for failed fintech payment actions?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Payments fail sometimes, and users care about recovery more than root cause details.\n\nBeginners often ask only “what broke?” while users need “what now?”\n\nA fallback tree defines what to do when a payment path cannot complete:\n\n```txt\nretry safely\nmanual hold\nuser alternative\nsupport handoff\n```\n\nThe goal is predictable recovery, not perfect automation."
    },
    {
      "title": "Walkthrough",
      "body": "Scenario: payout execution fails intermittently after card verification.\n\nA good fallback tree:\n- first failure: retry with capped delay,\n- repeated failure: move to review queue,\n- if user retries too many times: suggest alternate payment method or scheduled retry,\n- if policy violation: block and explain.\n\nEach branch should include who monitors the queue and expected time."
    },
    {
      "title": "Make it practical",
      "body": "I define fallback branches with:\n\n1. **Decision point:** what condition triggers this branch?\n2. **Automation action:** what the system should do.\n3. **User message:** concise status and next step.\n4. **Owner:** operations/support or risk owner.\n5. **Exit criteria:** when normal flow resumes.\n\nThis helps reduce user frustration and support load during incidents."
    },
    {
      "title": "Common mistakes",
      "body": "Retrying infinitely without user communication.\n\nNo transition to manual handling.\n\nDifferent teams using different fallback messages and timelines."
    }
  ],
  "answer": "Payments fail sometimes, and users care about recovery more than root cause details.",
  "reasoning": "I define fallback branches with:\n\n1. **Decision point:** what condition triggers this branch?\n2. **Automation action:** what the system should do.\n3. **User message:** concise status and next step.\n4. **Owner:** operations/support or risk owner.\n5. **Exit criteria:** when normal flow resumes.\n\nThis helps reduce user frustration and support load during incidents.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is a user-facing fallback tree essential for fintech payments?",
    "What conditions should trigger manual review?",
    "How do you avoid duplicate retries?",
    "What should the support handoff include?",
    "Which fallback state protects trust the most?"
  ],
  "interviewAnswer": "I design payment fallback trees with deterministic branches: automatic retry, manual review, user alternative paths, and support handoff. Each branch has condition, owner, user message, and exit condition so recovery stays consistent under stress.",
  "sourceLinks": [
    {
      "label": "PCI Security Standards Council",
      "url": "https://www.pcisecuritystandards.org/"
    },
    {
      "label": "NACHA: Payment error handling guidance",
      "url": "https://www.nacha.org/"
    }
  ],
  "beginnerExplanation": "Payments fail sometimes, and users care about recovery more than root cause details.\n\nBeginners often ask only “what broke?” while users need “what now?”\n\nA fallback tree defines what to do when a payment path cannot complete:\n\n```txt\nretry safely\nmanual hold\nuser alternative\nsupport handoff\n```\n\nThe goal is predictable recovery, not perfect automation.",
  "example": "Scenario: payout execution fails intermittently after card verification.\n\nA good fallback tree:\n- first failure: retry with capped delay,\n- repeated failure: move to review queue,\n- if user retries too many times: suggest alternate payment method or scheduled retry,\n- if policy violation: block and explain.\n\nEach branch should include who monitors the queue and expected time.",
  "commonMistakes": "Retrying infinitely without user communication.\n\nNo transition to manual handling.\n\nDifferent teams using different fallback messages and timelines."
};
