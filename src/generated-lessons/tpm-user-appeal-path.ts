import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-user-appeal-path",
  "track": "TPM",
  "category": "Customer Operations",
  "level": "Foundational",
  "question": "How should a fintech TPM design an appeal path for users blocked by automated decisions?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Automated systems in fintech can block users for legitimate reasons, but also occasionally unfairly block valid users.\n\nBeginners usually focus on detection and forget appeals. For trustworthy products, appeal pathways are core design.\n\nUse this flow:\n\n```txt\nautomatic decision\nclear reason class\neasy appeal action\nreviewer ownership\ndecision + lesson\n```\n\nThe difference between a good and bad fintech AI system is often the appeal experience."
    },
    {
      "title": "Walkthrough",
      "body": "Scenario: a transfer is declined for identity mismatch.\n\nUser gets generic rejection, no explanation, and no way to contest. Trust is lost and support load rises.\n\nBetter flow:\n\n1. show safe reason class (`unable to verify identity`, `document quality issue`, `policy review needed`),\n2. provide a structured appeal button,\n3. route to manual reviewer with context,\n4. reply with outcome and expected ETA.\n\nThe first appeal should be usable by non-technical customers."
    },
    {
      "title": "Make it practical",
      "body": "I design a minimum appeal contract:\n\n- appeal start within app or web with upload of missing evidence,\n- expected first review SLA,\n- single queue with SLA priority,\n- clear statuses (`submitted`, `under review`, `resolved`, `needs more info`),\n- audit record with date, reviewer, and reason.\n\nAlso keep FAQ and template responses for common outcomes to protect consistency."
    },
    {
      "title": "Common mistakes",
      "body": "Hiding appeal options behind support call and making the process hard.\n\nUsing binary responses with no intermediate statuses.\n\nNot closing loop with outcomes and appeal metrics."
    }
  ],
  "answer": "Automated systems in fintech can block users for legitimate reasons, but also occasionally unfairly block valid users.",
  "reasoning": "I design a minimum appeal contract:\n\n- appeal start within app or web with upload of missing evidence,\n- expected first review SLA,\n- single queue with SLA priority,\n- clear statuses (`submitted`, `under review`, `resolved`, `needs more info`),\n- audit record with date, reviewer, and reason.\n\nAlso keep FAQ and template responses for common outcomes to protect consistency.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What makes an appeal path “usable” for users?",
    "Why is manual review owner assignment important?",
    "How should status updates be phrased to avoid over-promising?",
    "Why must appeals be auditable?",
    "What metric shows your appeal process is healthy?"
  ],
  "interviewAnswer": "I build appeals as first-class product behavior, not an exception flow. Users should see a safe reason class, submit evidence, receive clear status updates, and get a tracked manual decision. Auditable outcomes are essential for fairness and trust in fintech.",
  "sourceLinks": [
    {
      "label": "CFPB: Complaint and adverse action notices",
      "url": "https://www.consumerfinance.gov/"
    },
    {
      "label": "FCA: Customer challenge principles",
      "url": "https://www.fca.org.uk/"
    }
  ],
  "beginnerExplanation": "Automated systems in fintech can block users for legitimate reasons, but also occasionally unfairly block valid users.\n\nBeginners usually focus on detection and forget appeals. For trustworthy products, appeal pathways are core design.\n\nUse this flow:\n\n```txt\nautomatic decision\nclear reason class\neasy appeal action\nreviewer ownership\ndecision + lesson\n```\n\nThe difference between a good and bad fintech AI system is often the appeal experience.",
  "example": "Scenario: a transfer is declined for identity mismatch.\n\nUser gets generic rejection, no explanation, and no way to contest. Trust is lost and support load rises.\n\nBetter flow:\n\n1. show safe reason class (`unable to verify identity`, `document quality issue`, `policy review needed`),\n2. provide a structured appeal button,\n3. route to manual reviewer with context,\n4. reply with outcome and expected ETA.\n\nThe first appeal should be usable by non-technical customers.",
  "commonMistakes": "Hiding appeal options behind support call and making the process hard.\n\nUsing binary responses with no intermediate statuses.\n\nNot closing loop with outcomes and appeal metrics."
};
