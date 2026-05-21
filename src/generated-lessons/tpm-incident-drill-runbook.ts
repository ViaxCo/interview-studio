import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-incident-drill-runbook",
  "track": "TPM",
  "category": "Incident Management",
  "level": "Foundational",
  "question": "Why should fintech teams run incident drills before a major payments release?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Incident readiness is tested before the first real emergency.\n\nBeginners think drills are optional training. In fintech, they are operational rehearsal for high-stakes moments.\n\nUse this purpose:\n\n```txt\npractice coordination\npractice communication\npractice escalation\nmeasure gaps\n```\n\nDrills reveal weak links when no customer impact is happening."
    },
    {
      "title": "Walkthrough",
      "body": "Before a payroll release, run a scripted scenario:\n\n- webhook delivery delayed\n- payment status mismatch appears\n- support queue spikes\n\nEach participant plays a role:\n- incident commander,\n- support lead,\n- engineering owner,\n- risk/compliance observer.\n\nAfter drill, track what happened:\n- how fast ownership formed,\n- whether update rhythm stayed stable,\n- if escalation was right,\n- if recovery action was executed safely.\n\nThis creates real readiness, not theoretical."
    },
    {
      "title": "Make it practical",
      "body": "I run short recurring drills:\n\n1. **Setup:** realistic, realistic enough to force action.\n2. **Execution:** 45-minute simulation with expected decision points.\n3. **Debrief:** one-page gap list.\n4. **Action:** fix one process weakness before the next week.\n\nUse a scorecard:\n- owner assignment time\n- first update time\n- correct routing rate\n- post-drill action closure"
    },
    {
      "title": "Common mistakes",
      "body": "Creating ultra-long drills with no business relevance.\n\nInviting too many participants and losing role clarity.\n\nTreating drill outcomes as optional reports."
    }
  ],
  "answer": "Incident readiness is tested before the first real emergency.",
  "reasoning": "I run short recurring drills:\n\n1. **Setup:** realistic, realistic enough to force action.\n2. **Execution:** 45-minute simulation with expected decision points.\n3. **Debrief:** one-page gap list.\n4. **Action:** fix one process weakness before the next week.\n\nUse a scorecard:\n- owner assignment time\n- first update time\n- correct routing rate\n- post-drill action closure",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What does a fintech incident drill protect against?",
    "Which roles should be mandatory in a fintech incident drill?",
    "What are two practical metrics to track during simulation?",
    "How do drills improve confidence before launch?",
    "Why should drill actions produce real follow-up tasks?"
  ],
  "interviewAnswer": "I use incident drills to validate ownership, communication, escalation, and recovery behavior before high-risk releases. The goal is clear action under pressure, then concrete process fixes from learned gaps.",
  "sourceLinks": [
    {
      "label": "Google: Incident simulation practices",
      "url": "https://sre.google/sre-book/table-of-contents/"
    },
    {
      "label": "AWS: Tabletop exercises for incident response",
      "url": "https://aws.amazon.com/incident-response/"
    }
  ],
  "beginnerExplanation": "Incident readiness is tested before the first real emergency.\n\nBeginners think drills are optional training. In fintech, they are operational rehearsal for high-stakes moments.\n\nUse this purpose:\n\n```txt\npractice coordination\npractice communication\npractice escalation\nmeasure gaps\n```\n\nDrills reveal weak links when no customer impact is happening.",
  "example": "Before a payroll release, run a scripted scenario:\n\n- webhook delivery delayed\n- payment status mismatch appears\n- support queue spikes\n\nEach participant plays a role:\n- incident commander,\n- support lead,\n- engineering owner,\n- risk/compliance observer.\n\nAfter drill, track what happened:\n- how fast ownership formed,\n- whether update rhythm stayed stable,\n- if escalation was right,\n- if recovery action was executed safely.\n\nThis creates real readiness, not theoretical.",
  "commonMistakes": "Creating ultra-long drills with no business relevance.\n\nInviting too many participants and losing role clarity.\n\nTreating drill outcomes as optional reports."
};
