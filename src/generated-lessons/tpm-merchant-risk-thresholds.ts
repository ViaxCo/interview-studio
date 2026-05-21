import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-merchant-risk-thresholds",
  "track": "TPM",
  "category": "Risk & Compliance",
  "level": "Foundational",
  "question": "How do you set and monitor merchant risk thresholds that can evolve over time?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Risk thresholds are a product control, not a static legal checkbox.\n\nFor fintech merchants, beginners should track:\n\n```txt\nwhat threshold means\nwho set it\nwho reviews it\nwhat triggers change\n```\n\nThresholds change as fraud patterns and user mix shift."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose you set a velocity-based review threshold at 20 transfers/hour.\n\nIf conditions change and fraud increases, that threshold may be too high.\n\nA mature approach:\n- define initial thresholds,\n- monitor alert/false-positive rates,\n- run weekly review against outcomes,\n- adjust only with documented rationale and communication.\n\nThresholds should have a built-in review cadence."
    },
    {
      "title": "Make it practical",
      "body": "I define a threshold playbook:\n\n- current threshold value,\n- rationale,\n- owning team,\n- review interval,\n- change criteria,\n- expected impact if threshold moves.\n\nFor operational safety:\n- simulate threshold moves on historical data,\n- measure impact on completion and fraud,\n- communicate change to support and compliance before activation."
    },
    {
      "title": "Common mistakes",
      "body": "Changing thresholds in response to one noisy incident.\n\nMoving risk gates without recording rationale.\n\nNo review cadence and no rollback plan."
    }
  ],
  "answer": "Risk thresholds are a product control, not a static legal checkbox.",
  "reasoning": "I define a threshold playbook:\n\n- current threshold value,\n- rationale,\n- owning team,\n- review interval,\n- change criteria,\n- expected impact if threshold moves.\n\nFor operational safety:\n- simulate threshold moves on historical data,\n- measure impact on completion and fraud,\n- communicate change to support and compliance before activation.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What should every merchant risk threshold include?",
    "Why do thresholds require explicit owners?",
    "How do you avoid threshold overfitting?",
    "What are two outcomes to monitor after a threshold change?",
    "Why should threshold changes be documented?"
  ],
  "interviewAnswer": "I define risk thresholds with owners, rationale, and periodic review. I simulate changes before rollout, monitor fraud and user impact afterward, and only adjust with documented decisions so the control remains understandable and auditable.",
  "sourceLinks": [
    {
      "label": "OCC: Merchant risk management principles",
      "url": "https://www.occ.treas.gov/topics/supervision-and-examination/banking-and-customer-protection/bank-products/index-banking-products.html"
    },
    {
      "label": "FSB: Guidelines on risk frameworks",
      "url": "https://www.fsb.org/"
    }
  ],
  "beginnerExplanation": "Risk thresholds are a product control, not a static legal checkbox.\n\nFor fintech merchants, beginners should track:\n\n```txt\nwhat threshold means\nwho set it\nwho reviews it\nwhat triggers change\n```\n\nThresholds change as fraud patterns and user mix shift.",
  "example": "Suppose you set a velocity-based review threshold at 20 transfers/hour.\n\nIf conditions change and fraud increases, that threshold may be too high.\n\nA mature approach:\n- define initial thresholds,\n- monitor alert/false-positive rates,\n- run weekly review against outcomes,\n- adjust only with documented rationale and communication.\n\nThresholds should have a built-in review cadence.",
  "commonMistakes": "Changing thresholds in response to one noisy incident.\n\nMoving risk gates without recording rationale.\n\nNo review cadence and no rollback plan."
};
