import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-incident-root-cause-framework",
  "track": "TPM",
  "category": "Incident Management",
  "level": "Foundational",
  "question": "How do you run a fast root-cause framework when one fintech incident spans product, engineering, and support?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "In a fintech system, incidents often have overlapping symptoms:\n- support sees customer complaints,\n- engineering sees failed jobs,\n- finance sees incorrect reconciliations.\n\nBeginners usually jump directly to fixing the symptom. A better foundation is:\n\n```txt\nobserve\nisolate layer\nvalidate assumptions\nfix loop\nshare learnings\n```\n\nThis framework prevents repeated incidents caused by one-layer thinking."
    },
    {
      "title": "Walkthrough",
      "body": "Imagine scheduled payouts show as “completed” in the app but are still pending in the ledger partner.\n\nIf you fix only the app status display, reconciliation still fails and trust still drops.\n\nUse a simple investigation sequence:\n\n1. **Layer separation:** app layer, orchestration layer, ledger layer, partner layer.\n2. **Single hypothesis:** is it timing, state write, or reporting lag?\n3. **Evidence pull:** compare user-visible status, internal event logs, and partner callback data.\n4. **Human impact check:** how many users affected and whether funds are at risk.\n5. **Action:** patch immediate confusion and assign long-term cause owner.\n\nYou do not need to identify all reasons in 20 minutes. You need a clear chain from symptom to one confirmed root candidate."
    },
    {
      "title": "Make it practical",
      "body": "I use a one-page root-cause board:\n\n```txt\nsymptom\naffected flow\nchecked layer\nevidence\ncurrent hypothesis\nowner\ntemporary mitigation\npermanent fix\n```\n\nKeep it updated live during incident:\n\n- `investigating`: checking layer and evidence\n- `mitigating`: short-term mitigation applied\n- `confirming`: fix verified in pilot\n- `closed`: incident solved and follow-up task opened"
    },
    {
      "title": "Common mistakes",
      "body": "A common mistake is blaming only the surface. If you only fix UI wording, backend corruption persists.\n\nAnother is delaying root-cause ownership until after public status update.\n\nThird is not assigning a permanent fix owner; you finish the day with a workaround and no durable closure."
    }
  ],
  "answer": "In a fintech system, incidents often have overlapping symptoms:\n- support sees customer complaints,\n- engineering sees failed jobs,\n- finance sees incorrect reconciliations.",
  "reasoning": "I use a one-page root-cause board:\n\n```txt\nsymptom\naffected flow\nchecked layer\nevidence\ncurrent hypothesis\nowner\ntemporary mitigation\npermanent fix\n```\n\nKeep it updated live during incident:\n\n- `investigating`: checking layer and evidence\n- `mitigating`: short-term mitigation applied\n- `confirming`: fix verified in pilot\n- `closed`: incident solved and follow-up task opened",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Which layers should you check first for transaction state mismatch?",
    "Why does layer-by-layer isolation speed up decision quality?",
    "What is the difference between mitigation and permanent fix?",
    "What should the root-cause board include for handoff?",
    "Why is ownership assignment required before postmortem?"
  ],
  "interviewAnswer": "I start with a layer-first root-cause framework: isolate app, orchestration, ledger, and partner paths, then validate against concrete evidence. I record one confirmed hypothesis, apply a mitigation quickly, and assign a permanent owner for the same run so the issue doesn’t repeat under the same conditions.",
  "sourceLinks": [
    {
      "label": "Google SRE: Incident management framework",
      "url": "https://sre.google/sre-book/table-of-contents/"
    },
    {
      "label": "Atlassian: Five Whys for problem investigation",
      "url": "https://www.atlassian.com/incident-management/five-whys"
    }
  ],
  "beginnerExplanation": "In a fintech system, incidents often have overlapping symptoms:\n- support sees customer complaints,\n- engineering sees failed jobs,\n- finance sees incorrect reconciliations.\n\nBeginners usually jump directly to fixing the symptom. A better foundation is:\n\n```txt\nobserve\nisolate layer\nvalidate assumptions\nfix loop\nshare learnings\n```\n\nThis framework prevents repeated incidents caused by one-layer thinking.",
  "example": "Imagine scheduled payouts show as “completed” in the app but are still pending in the ledger partner.\n\nIf you fix only the app status display, reconciliation still fails and trust still drops.\n\nUse a simple investigation sequence:\n\n1. **Layer separation:** app layer, orchestration layer, ledger layer, partner layer.\n2. **Single hypothesis:** is it timing, state write, or reporting lag?\n3. **Evidence pull:** compare user-visible status, internal event logs, and partner callback data.\n4. **Human impact check:** how many users affected and whether funds are at risk.\n5. **Action:** patch immediate confusion and assign long-term cause owner.\n\nYou do not need to identify all reasons in 20 minutes. You need a clear chain from symptom to one confirmed root candidate.",
  "commonMistakes": "A common mistake is blaming only the surface. If you only fix UI wording, backend corruption persists.\n\nAnother is delaying root-cause ownership until after public status update.\n\nThird is not assigning a permanent fix owner; you finish the day with a workaround and no durable closure."
};
