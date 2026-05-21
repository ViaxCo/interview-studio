import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-ai-baseline-for-production",
  "track": "TPM",
  "category": "AI Product Readiness",
  "level": "Foundational",
  "question": "What must be in place before shipping a fintech AI feature to production?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "AI in fintech feels different because it can influence money decisions, approvals, fraud signals, and customer trust.\n\nBefore shipping, a beginner should understand “build first” is not enough. Shipping first requires a production baseline:\n\n```txt\nquality checks\nhuman accountability\nsafety rails\nauditability\nmonitoring\n```\n\nIf any one layer is missing, the feature can move fast into user impact before you have control over harm."
    },
    {
      "title": "Walkthrough",
      "body": "Imagine an AI assistant that suggests credit limit adjustments.\n\nBefore launch, ask:\n\n- What is the default action if AI confidence is low?\n- Can a human operator override?\n- What logging records are stored for each suggestion?\n- How is model error detected quickly?\n- What metric says “stop and investigate now”?\n\nA rushed launch often forgets:\n- explicit fallback behavior,\n- decision visibility to the user and operations,\n- and post-launch error detection.\n\nSo the pre-production checklist is not optional ceremony; it is product safety."
    },
    {
      "title": "Make it practical",
      "body": "I set a baseline using five minimum controls:\n\n1. **Human-in-the-loop policy:** which actions require review.\n2. **Risk boundaries:** max recommendation scope (e.g., no auto-decision above threshold).\n3. **Logging contract:** log input snapshot, model version, recommendation, reviewer action.\n4. **Rollback rule:** exact trigger for disabling AI assistance quickly.\n5. **Support runbook:** script for operators when recommendations conflict with policy.\n\nExample rollout flow:\n\n```txt\ninternal pilot → shadow mode → constrained rollout → wider rollout with weekly review\n```\n\nThis reduces blast radius while teams validate behavior in real users."
    },
    {
      "title": "Common mistakes",
      "body": "A common mistake is assuming model confidence equals business correctness.\n\nAnother is no override trail. If a human overrides suggestions, but nobody knows why, learning stalls.\n\nThird is shipping without a clear rollback plan. In fintech, rollback time is part of quality."
    }
  ],
  "answer": "AI in fintech feels different because it can influence money decisions, approvals, fraud signals, and customer trust.",
  "reasoning": "I set a baseline using five minimum controls:\n\n1. **Human-in-the-loop policy:** which actions require review.\n2. **Risk boundaries:** max recommendation scope (e.g., no auto-decision above threshold).\n3. **Logging contract:** log input snapshot, model version, recommendation, reviewer action.\n4. **Rollback rule:** exact trigger for disabling AI assistance quickly.\n5. **Support runbook:** script for operators when recommendations conflict with policy.\n\nExample rollout flow:\n\n```txt\ninternal pilot → shadow mode → constrained rollout → wider rollout with weekly review\n```\n\nThis reduces blast radius while teams validate behavior in real users.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What are the five minimum controls you need for fintech AI production?",
    "Why is logging more important than raw model accuracy in early launch?",
    "What triggers should pause model recommendations?",
    "How does human-in-the-loop reduce risk without slowing the feature entirely?",
    "What does a safe initial rollout look like?"
  ],
  "interviewAnswer": "Before launching AI in fintech, I require policy, controls, observability, and rollback paths. I define escalation thresholds, human override rules, and complete audit logging before broad rollout. The product ships safely when teams can explain, correct, and stop AI behavior confidently.",
  "sourceLinks": [
    {
      "label": "NIST AI RMF: AI risk management",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    },
    {
      "label": "Google: AI incident response overview",
      "url": "https://services.google.com/fh/files/misc/responsible_ai_practices_white_paper.pdf"
    }
  ],
  "beginnerExplanation": "AI in fintech feels different because it can influence money decisions, approvals, fraud signals, and customer trust.\n\nBefore shipping, a beginner should understand “build first” is not enough. Shipping first requires a production baseline:\n\n```txt\nquality checks\nhuman accountability\nsafety rails\nauditability\nmonitoring\n```\n\nIf any one layer is missing, the feature can move fast into user impact before you have control over harm.",
  "example": "Imagine an AI assistant that suggests credit limit adjustments.\n\nBefore launch, ask:\n\n- What is the default action if AI confidence is low?\n- Can a human operator override?\n- What logging records are stored for each suggestion?\n- How is model error detected quickly?\n- What metric says “stop and investigate now”?\n\nA rushed launch often forgets:\n- explicit fallback behavior,\n- decision visibility to the user and operations,\n- and post-launch error detection.\n\nSo the pre-production checklist is not optional ceremony; it is product safety.",
  "commonMistakes": "A common mistake is assuming model confidence equals business correctness.\n\nAnother is no override trail. If a human overrides suggestions, but nobody knows why, learning stalls.\n\nThird is shipping without a clear rollback plan. In fintech, rollback time is part of quality."
};
