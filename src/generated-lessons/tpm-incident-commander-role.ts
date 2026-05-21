import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-incident-commander-role",
  "track": "TPM",
  "category": "Incident Management",
  "level": "Foundational",
  "question": "What is the Incident Commander role in fintech incident handling, and how should it operate?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "In a real fintech outage, everyone can work on parts. Someone still needs one person making decisions.\n\nBeginner perspective:\n\n```txt\nsomeone owns the now\nsomeone coordinates updates\nsomeone tracks what changed\n```\n\nThe Incident Commander (IC) is not the best engineer. The IC is the clarity owner."
    },
    {
      "title": "Walkthrough",
      "body": "An identity verification outage appears as failed transfers.\n\nWithout IC:\n- product changes fixes,\n- support changes scripts,\n- engineering checks errors,\n- leadership waits for updates.\n\nWith IC:\n- a designated person owns status updates,\n- one action list is visible,\n- engineering and support are synchronized,\n- leadership gets one channel and one update schedule.\n\nClear commander behavior is often the difference between controlled recovery and chaos."
    },
    {
      "title": "Make it practical",
      "body": "I define IC responsibility in phases:\n\n1. **Start:** claim incident and set severity.\n2. **During:** coordinate triage, updates, and mitigation decisions.\n3. **Escalation:** call in needed teams, not all teams.\n4. **Resolution:** verify recovery and handover to postmortem.\n\nAlso include support for IC:\n- a short incident template,\n- a “do not discuss scope” rule during hot phase,\n- a decision log for what changed and why."
    },
    {
      "title": "Common mistakes",
      "body": "Not assigning IC early and letting confusion multiply.\n\nIC trying to solve every technical detail instead of coordinating.\n\nNo handoff notes when recovery begins."
    }
  ],
  "answer": "In a real fintech outage, everyone can work on parts. Someone still needs one person making decisions.",
  "reasoning": "I define IC responsibility in phases:\n\n1. **Start:** claim incident and set severity.\n2. **During:** coordinate triage, updates, and mitigation decisions.\n3. **Escalation:** call in needed teams, not all teams.\n4. **Resolution:** verify recovery and handover to postmortem.\n\nAlso include support for IC:\n- a short incident template,\n- a “do not discuss scope” rule during hot phase,\n- a decision log for what changed and why.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What exactly does an IC own in the first 30 minutes?",
    "Why should communication cadence be assigned?",
    "What is the benefit of a decision log?",
    "How does IC reduce duplicated work?",
    "What must happen before IC hands off to postmortem?"
  ],
  "interviewAnswer": "I define Incident Commander as the decision and communication owner during fintech incidents. They coordinate severity, updates, mitigation, and escalation paths, with support and engineering aligned to one action board and clear handoff criteria.",
  "sourceLinks": [
    {
      "label": "AWS: Incident response roles",
      "url": "https://aws.amazon.com/incident-response/"
    },
    {
      "label": "SRE: Incident Commander model",
      "url": "https://sre.google/sre-book/table-of-contents/"
    }
  ],
  "beginnerExplanation": "In a real fintech outage, everyone can work on parts. Someone still needs one person making decisions.\n\nBeginner perspective:\n\n```txt\nsomeone owns the now\nsomeone coordinates updates\nsomeone tracks what changed\n```\n\nThe Incident Commander (IC) is not the best engineer. The IC is the clarity owner.",
  "example": "An identity verification outage appears as failed transfers.\n\nWithout IC:\n- product changes fixes,\n- support changes scripts,\n- engineering checks errors,\n- leadership waits for updates.\n\nWith IC:\n- a designated person owns status updates,\n- one action list is visible,\n- engineering and support are synchronized,\n- leadership gets one channel and one update schedule.\n\nClear commander behavior is often the difference between controlled recovery and chaos.",
  "commonMistakes": "Not assigning IC early and letting confusion multiply.\n\nIC trying to solve every technical detail instead of coordinating.\n\nNo handoff notes when recovery begins."
};
