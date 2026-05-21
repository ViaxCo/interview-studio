import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-ai-access-controls",
  "track": "TPM",
  "category": "AI Product Readiness",
  "level": "Foundational",
  "question": "How do you ensure proper access and action controls for AI-assisted decisions in fintech?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "AI in fintech often gains power because recommendations look fast and objective. Without access control, that power becomes risky.\n\nFor beginners, think in role layers:\n\n```txt\nwho can see\nwho can change\nwho can override\nwho can approve\n```\n\nGood controls do not slow the team; they stop silent damage."
    },
    {
      "title": "Walkthrough",
      "body": "Imagine an AI agent that suggests transaction reversals.\n\nIf everyone can trigger overrides:\n- audit trails weaken,\n- unauthorized decisions happen,\n- recovery becomes hard.\n\nBetter setup:\n- read-only roles for analysts with recommendations,\n- dual-approach approval for high-risk actions,\n- immutable logs for every manual override,\n- segmented access for support vs policy teams.\n\nEach action should have minimum privileges based on risk."
    },
    {
      "title": "Make it practical",
      "body": "Build access control matrix:\n\n```txt\nrole | data access | recommendation access | override rights | audit scope\n```\n\nThen define control tests:\n- can unauthorized roles submit high-risk approvals?\n- can overrides be made without logs?\n- are emergency actions reversible?\n\nAlso include training:\n- explain why roles exist,\n- what “escalation” looks like for each role."
    },
    {
      "title": "Common mistakes",
      "body": "Treating AI as low-risk because output is just “recommendation.”\n\nGiving broad override rights for speed.\n\nWeak auditability around who approved what."
    }
  ],
  "answer": "AI in fintech often gains power because recommendations look fast and objective. Without access control, that power becomes risky.",
  "reasoning": "Build access control matrix:\n\n```txt\nrole | data access | recommendation access | override rights | audit scope\n```\n\nThen define control tests:\n- can unauthorized roles submit high-risk approvals?\n- can overrides be made without logs?\n- are emergency actions reversible?\n\nAlso include training:\n- explain why roles exist,\n- what “escalation” looks like for each role.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What roles are needed for fintech AI recommendations?",
    "Why is dual-approval useful for high-impact actions?",
    "What is the risk of weak access controls?",
    "How should emergency privileges be constrained?",
    "How do logs support accountability?"
  ],
  "interviewAnswer": "I enforce role-based access for AI workflows: view, recommend, override, and approve are separate permissions. High-risk actions require stricter approval and immutable audit logs, so fintech systems stay safe and explainable.",
  "sourceLinks": [
    {
      "label": "ISO 27001: Access control principles",
      "url": "https://www.iso.org/standard/27001"
    },
    {
      "label": "NIST: AI safety and controls",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ],
  "beginnerExplanation": "AI in fintech often gains power because recommendations look fast and objective. Without access control, that power becomes risky.\n\nFor beginners, think in role layers:\n\n```txt\nwho can see\nwho can change\nwho can override\nwho can approve\n```\n\nGood controls do not slow the team; they stop silent damage.",
  "example": "Imagine an AI agent that suggests transaction reversals.\n\nIf everyone can trigger overrides:\n- audit trails weaken,\n- unauthorized decisions happen,\n- recovery becomes hard.\n\nBetter setup:\n- read-only roles for analysts with recommendations,\n- dual-approach approval for high-risk actions,\n- immutable logs for every manual override,\n- segmented access for support vs policy teams.\n\nEach action should have minimum privileges based on risk.",
  "commonMistakes": "Treating AI as low-risk because output is just “recommendation.”\n\nGiving broad override rights for speed.\n\nWeak auditability around who approved what."
};
