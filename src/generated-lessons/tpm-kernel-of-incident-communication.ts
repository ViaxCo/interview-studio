import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-kernel-of-incident-communication",
  "track": "TPM",
  "category": "Incident Management",
  "level": "Foundational",
  "question": "What should incident communication look like in the first 30 minutes of a fintech incident?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "In a financial product, unclear communication is often worse than the root technical problem for a short period.\n\nBeginners usually do one of two things: either overshare risk details or over-hide everything. Both create harm.\n\nUse a three-part discipline:\n\n```txt\nwhat happened\nwhat it means now\nwhat we are doing next\n```\n\nThe goal is not a perfect explanation. The goal is a stable, repeated message for users, support, and leadership."
    },
    {
      "title": "Walkthrough",
      "body": "At 2:15 PM, support starts receiving complaints that card payments are taking longer.\n\nAt the same time, engineering has not confirmed if this is timeout retries, provider degradation, or a card gateway issue.\n\nYour first update should be:\n\n1. State the observed impact: “Some card payments may be delayed.”\n2. State safe boundaries: “You can still view balances; new transfers may be delayed.”\n3. State actions and cadence: “We are validating the card gateway and will update every 30 minutes.”\n\nThis is enough for everyone to route support calls correctly.\n\nAs facts improve, add:\n\n- who is affected,\n- workaround if any,\n- and the expected recovery rhythm."
    },
    {
      "title": "Make it practical",
      "body": "A first-30-minute communication checklist:\n\n```txt\nimpact summary (one sentence)\ncurrent hypothesis level\nimmediate workaround (if any)\nowner and escalation point\nnext update timestamp\n```\n\nIf there is customer-facing consequence, include a short status summary for support:\n\n- affected features\n- known user symptoms\n- who is impacted (segment)\n- where to apply status tag in CRM / support queue\n\nI often create a message draft template so no one writes from scratch.\n\n```txt\nTemplate:\n\"We are seeing delayed settlements for feature X. This does not affect all users.\nEstimated risk: medium. No confirmed financial misallocation.\nContainment: retry throttled/reconciliation paused.\nNext update at 15:00 UTC.\"\n```"
    },
    {
      "title": "Common mistakes",
      "body": "A common mistake is waiting for perfect certainty before sending an update. Waiting creates rumor-driven communication.\n\nAnother mistake is using vague language: “We are looking into it.” Support can’t prioritize with that alone.\n\nThird, teams sometimes post technical jargon. Customers care about outcome, not internal stack details."
    }
  ],
  "answer": "In a financial product, unclear communication is often worse than the root technical problem for a short period.",
  "reasoning": "A first-30-minute communication checklist:\n\n```txt\nimpact summary (one sentence)\ncurrent hypothesis level\nimmediate workaround (if any)\nowner and escalation point\nnext update timestamp\n```\n\nIf there is customer-facing consequence, include a short status summary for support:\n\n- affected features\n- known user symptoms\n- who is impacted (segment)\n- where to apply status tag in CRM / support queue\n\nI often create a message draft template so no one writes from scratch.\n\n```txt\nTemplate:\n\"We are seeing delayed settlements for feature X. This does not affect all users.\nEstimated risk: medium. No confirmed financial misallocation.\nContainment: retry throttled/reconciliation paused.\nNext update at 15:00 UTC.\"\n```",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What should happen in the first message to support leadership?",
    "Why is update cadence as important as technical accuracy?",
    "How do you keep technical updates understandable across teams?",
    "What is the harm of saying “all clear” too early?",
    "What is your channel plan when user impact changes quickly?"
  ],
  "interviewAnswer": "I send a short, structured first message within 30 minutes: impact, scope, immediate mitigation, and next update time. I avoid speculation and jargon, but I do share a clear status rhythm. This reduces support noise, sets expectations, and keeps decision-makers aligned while engineering confirms root cause.",
  "sourceLinks": [
    {
      "label": "Google SRE: Incident response lifecycle",
      "url": "https://sre.google/sre-book/table-of-contents/#chapter-7"
    },
    {
      "label": "Atlassian: Incident communication best practices",
      "url": "https://www.atlassian.com/incident-management/how-to-build-an-incident-response-plan"
    }
  ],
  "beginnerExplanation": "In a financial product, unclear communication is often worse than the root technical problem for a short period.\n\nBeginners usually do one of two things: either overshare risk details or over-hide everything. Both create harm.\n\nUse a three-part discipline:\n\n```txt\nwhat happened\nwhat it means now\nwhat we are doing next\n```\n\nThe goal is not a perfect explanation. The goal is a stable, repeated message for users, support, and leadership.",
  "example": "At 2:15 PM, support starts receiving complaints that card payments are taking longer.\n\nAt the same time, engineering has not confirmed if this is timeout retries, provider degradation, or a card gateway issue.\n\nYour first update should be:\n\n1. State the observed impact: “Some card payments may be delayed.”\n2. State safe boundaries: “You can still view balances; new transfers may be delayed.”\n3. State actions and cadence: “We are validating the card gateway and will update every 30 minutes.”\n\nThis is enough for everyone to route support calls correctly.\n\nAs facts improve, add:\n\n- who is affected,\n- workaround if any,\n- and the expected recovery rhythm.",
  "commonMistakes": "A common mistake is waiting for perfect certainty before sending an update. Waiting creates rumor-driven communication.\n\nAnother mistake is using vague language: “We are looking into it.” Support can’t prioritize with that alone.\n\nThird, teams sometimes post technical jargon. Customers care about outcome, not internal stack details."
};
