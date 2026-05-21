import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-learning-loop-for-foundations",
  "track": "TPM",
  "category": "Team Execution",
  "level": "Foundational",
  "question": "How do you build a learning loop so foundational TPM lessons become stronger over time?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "This lesson is about your team process, not a single incident.\n\nBeginners in interview settings sometimes give process theory only. In real TPM work, the learning loop is what keeps quality stable while moving fast.\n\nA practical loop:\n\n```txt\nmeasure what happened\nlearn what changed\nimprove the system\nrepeat\n```\n\nFor fintech, the loop should be simple, visible, and tied to real usage."
    },
    {
      "title": "Walkthrough",
      "body": "Imagine repeated issues in onboarding after product launches:\n- many support tickets,\n- high false block rate,\n- unclear handoffs.\n\nInstead of adding one more policy, set a loop:\n1. gather metrics weekly,\n2. run a short review with product, support, engineering,\n3. select one lever (copy, thresholds, routing, SLA, alerts),\n4. test and validate impact,\n5. codify improvement in SOP.\n\nThis keeps changes deliberate and documented."
    },
    {
      "title": "Make it practical",
      "body": "Build a lightweight scorecard:\n\n- one reliability metric,\n- one support metric,\n- one risk metric,\n- one user understanding metric.\n\nUse this sequence:\n\n```txt\nobservation (what happened)\ndiagnosis (why it happened)\nchange (what we changed)\nverification (did it help?)\n```\n\nIf a change fails to improve, stop expanding rollout and adjust."
    },
    {
      "title": "Common mistakes",
      "body": "Mistaking activity for learning (many initiatives, no evidence).\n\nChoosing too many experiments at once.\n\nForgetting to communicate outcome and decision to all stakeholders."
    }
  ],
  "answer": "This lesson is about your team process, not a single incident.",
  "reasoning": "Build a lightweight scorecard:\n\n- one reliability metric,\n- one support metric,\n- one risk metric,\n- one user understanding metric.\n\nUse this sequence:\n\n```txt\nobservation (what happened)\ndiagnosis (why it happened)\nchange (what we changed)\nverification (did it help?)\n```\n\nIf a change fails to improve, stop expanding rollout and adjust.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What metrics would you track in a beginner TPM learning loop?",
    "Why is weekly cadence useful?",
    "What is the difference between “doing a project” and “running a learning loop”?",
    "How do you avoid change fatigue?",
    "What does good closure look like in this loop?"
  ],
  "interviewAnswer": "I run a lightweight, visible learning loop with clear metrics, single-purpose experiments, and documented outcomes. In fintech this avoids repeated churn by making product decisions evidence-based and repeatable across teams and launches.",
  "sourceLinks": [
    {
      "label": "Toyota Kata: Continuous improvement principles",
      "url": "https://www.toyota-global.com/"
    },
    {
      "label": "Lean Startup: Build-measure-learn",
      "url": "https://www.pmi.org/"
    }
  ],
  "beginnerExplanation": "This lesson is about your team process, not a single incident.\n\nBeginners in interview settings sometimes give process theory only. In real TPM work, the learning loop is what keeps quality stable while moving fast.\n\nA practical loop:\n\n```txt\nmeasure what happened\nlearn what changed\nimprove the system\nrepeat\n```\n\nFor fintech, the loop should be simple, visible, and tied to real usage.",
  "example": "Imagine repeated issues in onboarding after product launches:\n- many support tickets,\n- high false block rate,\n- unclear handoffs.\n\nInstead of adding one more policy, set a loop:\n1. gather metrics weekly,\n2. run a short review with product, support, engineering,\n3. select one lever (copy, thresholds, routing, SLA, alerts),\n4. test and validate impact,\n5. codify improvement in SOP.\n\nThis keeps changes deliberate and documented.",
  "commonMistakes": "Mistaking activity for learning (many initiatives, no evidence).\n\nChoosing too many experiments at once.\n\nForgetting to communicate outcome and decision to all stakeholders."
};
