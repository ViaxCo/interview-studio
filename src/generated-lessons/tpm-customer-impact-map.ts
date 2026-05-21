import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-customer-impact-map",
  "track": "TPM",
  "category": "Product Strategy",
  "level": "Foundational",
  "question": "How do you map and communicate customer impact before changing fintech flows?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Impact mapping means seeing who is affected before and during a product change.\n\nFor beginners, avoid “all customers” thinking. Impact is usually uneven.\n\nUse:\n\n```txt\nwho\nwhat action\nwhat breakage type\nwhat support risk\n```\n\nThis becomes a practical planning tool for fintech changes."
    },
    {
      "title": "Walkthrough",
      "body": "Example: adding a stronger fraud check in checkout.\n\nWithout mapping, the team may miss:\n- high-frequency SME merchants,\n- international corridors,\n- mobile-only segments.\n\nWith mapping, you create affected segments and likely outcomes:\n\n- segment A: false-positive increase expected\n- segment B: longer review time\n- segment C: minor UI timing changes\n\nThen you plan support scripts and communication based on segment risk."
    },
    {
      "title": "Make it practical",
      "body": "Build a one-page impact map:\n\n```txt\nsegment | frequency | flow touched | expected impact | support burden | mitigation\n```\n\nPilot before broad release for the highest-risk segment and use early feedback to adjust thresholds.\n\nPair with a communication matrix:\n- internal teams,\n- support team,\n- external users."
    },
    {
      "title": "Common mistakes",
      "body": "Assuming uniform user behavior and impact.\n\nMaking changes first and mapping impact later.\n\nCommunicating with only broad terms, no segment detail."
    }
  ],
  "answer": "Impact mapping means seeing who is affected before and during a product change.",
  "reasoning": "Build a one-page impact map:\n\n```txt\nsegment | frequency | flow touched | expected impact | support burden | mitigation\n```\n\nPilot before broad release for the highest-risk segment and use early feedback to adjust thresholds.\n\nPair with a communication matrix:\n- internal teams,\n- support team,\n- external users.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is impact mapping more practical than a single customer statement?",
    "What does segment-level planning help with?",
    "Which flow changes usually need extra support scripts?",
    "How do you choose a pilot segment?",
    "How does impact mapping reduce trust risk?"
  ],
  "interviewAnswer": "I map impact by user segment and action before rollout: who is touched, what changes, and what support load rises. This allows targeted rollout, clearer communication, and safer decisions for high-value and high-risk customers.",
  "sourceLinks": [
    {
      "label": "Stripe: Customer impact assessment",
      "url": "https://stripe.com/docs/radar"
    },
    {
      "label": "Intercom: Customer communication playbook",
      "url": "https://www.intercom.com/help/en/articles/170-how-to-communicate-with-your-customers"
    }
  ],
  "beginnerExplanation": "Impact mapping means seeing who is affected before and during a product change.\n\nFor beginners, avoid “all customers” thinking. Impact is usually uneven.\n\nUse:\n\n```txt\nwho\nwhat action\nwhat breakage type\nwhat support risk\n```\n\nThis becomes a practical planning tool for fintech changes.",
  "example": "Example: adding a stronger fraud check in checkout.\n\nWithout mapping, the team may miss:\n- high-frequency SME merchants,\n- international corridors,\n- mobile-only segments.\n\nWith mapping, you create affected segments and likely outcomes:\n\n- segment A: false-positive increase expected\n- segment B: longer review time\n- segment C: minor UI timing changes\n\nThen you plan support scripts and communication based on segment risk.",
  "commonMistakes": "Assuming uniform user behavior and impact.\n\nMaking changes first and mapping impact later.\n\nCommunicating with only broad terms, no segment detail."
};
