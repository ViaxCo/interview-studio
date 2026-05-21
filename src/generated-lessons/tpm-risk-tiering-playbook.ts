import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-risk-tiering-playbook",
  "track": "TPM",
  "category": "Risk & Compliance",
  "level": "Foundational",
  "question": "How do you build a practical risk-tiering playbook for fintech support and automation?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Not all fintech risks need the same response speed. The key is a shared way to classify severity into tiers that everyone acts on.\n\nSimple beginner view:\n\n```txt\ntier 1 = immediate money or safety risk\ntier 2 = service quality risk\ntier 3 = convenience or optimization issues\n```\n\nThis avoids emotionally driven prioritization."
    },
    {
      "title": "Walkthrough",
      "body": "Consider three events:\n- duplicate transfer attempts (high risk),\n- delayed app greeting text,\n- delayed analytics report.\n\nOnly the first likely becomes Tier 1.\n\nIn a playbook, define for each tier:\n- response owner,\n- update speed,\n- communication audience,\n- acceptance criteria.\n\nFor fintech, Tier 1 usually includes any unresolved money movement impact."
    },
    {
      "title": "Make it practical",
      "body": "I keep a tier table:\n\n```txt\nrisk area | impact | example | response target | owner\nmoney movement | blocked transfer | card-to-bank fail | immediate | incident + risk\ncompliance | false positive block | identity flagged | same-day | compliance + product\nux friction | label typo | dashboard issue | scheduled | product\n```\n\nThen pair with escalation thresholds, so nobody debates when to wake on-call."
    },
    {
      "title": "Common mistakes",
      "body": "Using one priority level for every risk.\n\nNot reviewing tier definitions after incidents.\n\nTiering only with words and no measurable criteria."
    }
  ],
  "answer": "Not all fintech risks need the same response speed. The key is a shared way to classify severity into tiers that everyone acts on.",
  "reasoning": "I keep a tier table:\n\n```txt\nrisk area | impact | example | response target | owner\nmoney movement | blocked transfer | card-to-bank fail | immediate | incident + risk\ncompliance | false positive block | identity flagged | same-day | compliance + product\nux friction | label typo | dashboard issue | scheduled | product\n```\n\nThen pair with escalation thresholds, so nobody debates when to wake on-call.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What makes a risk Tier 1 in fintech?",
    "How does tiering help reduce on-call noise?",
    "Why do playbooks need owner and audience per tier?",
    "Give one example where risk is high but not urgent.",
    "How do you refresh tier definitions over time?"
  ],
  "interviewAnswer": "I define risk tiers with explicit owners, response targets, and escalation channels. A risk-tiering playbook helps teams respond consistently and proportionally, especially when money movement, compliance, and user trust are involved.",
  "sourceLinks": [
    {
      "label": "Basel Committee: Operational risk principles",
      "url": "https://www.bis.org/bcbs/operational_risk.htm"
    },
    {
      "label": "FCA: Operational resilience guidance",
      "url": "https://www.fca.org.uk/"
    }
  ],
  "beginnerExplanation": "Not all fintech risks need the same response speed. The key is a shared way to classify severity into tiers that everyone acts on.\n\nSimple beginner view:\n\n```txt\ntier 1 = immediate money or safety risk\ntier 2 = service quality risk\ntier 3 = convenience or optimization issues\n```\n\nThis avoids emotionally driven prioritization.",
  "example": "Consider three events:\n- duplicate transfer attempts (high risk),\n- delayed app greeting text,\n- delayed analytics report.\n\nOnly the first likely becomes Tier 1.\n\nIn a playbook, define for each tier:\n- response owner,\n- update speed,\n- communication audience,\n- acceptance criteria.\n\nFor fintech, Tier 1 usually includes any unresolved money movement impact.",
  "commonMistakes": "Using one priority level for every risk.\n\nNot reviewing tier definitions after incidents.\n\nTiering only with words and no measurable criteria."
};
