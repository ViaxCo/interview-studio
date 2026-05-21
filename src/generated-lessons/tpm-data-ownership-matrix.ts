import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-data-ownership-matrix",
  "track": "TPM",
  "category": "Governance",
  "level": "Foundational",
  "question": "How do you define data ownership for fintech and AI product teams?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Data in fintech is shared across product, engineering, model, and support. If you do not define ownership, incidents become blame games.\n\nA practical ownership model answers:\n\n```txt\nwho creates the data\nwho can change it\nwho approves usage\nwho is accountable when data is wrong\n```\n\nThis prevents delays like “support says product owns it” vs “product says engineering owns it” while customers wait."
    },
    {
      "title": "Walkthrough",
      "body": "Imagine a failed payout due to bad beneficiary details.\n\nThe data touched:\n- customer profile from onboarding\n- beneficiary bank details from KYC flow\n- risk score from scoring service\n- payout status in ledger database\n\nIf no ownership is set, teams debate whether the bug is:\nform validation, bank partner formatting, risk override, or ledger sync.\n\nWith ownership matrix, each data element has one accountable owner:\n\n- onboarding data: product + KYC operations\n- risk features: model governance\n- payout status transitions: payments platform\n- reconciliation reports: analytics platform\n\nThen incident handling is faster because ownership maps to resolution."
    },
    {
      "title": "Make it practical",
      "body": "I usually maintain a simple matrix:\n\n```txt\nData domain | Source system | Steward | Consumer teams | Change control | Error escalation contact\n```\n\nFor each row include:\n\n- refresh frequency,\n- who can edit,\n- approval level for schema changes,\n- retention policy,\n- retention and deletion triggers,\n- legal/compliance constraints.\n\nThis matrix is not just documentation; it is an operational contract."
    },
    {
      "title": "Common mistakes",
      "body": "A common mistake is sharing ownership for too many domains. “Cross-functional” works, “no accountable owner” fails.\n\nSecond is ignoring data change events. Ownership should cover who owns schema changes and migration risk.\n\nThird is treating model features as purely technical. In fintech, features can carry legal and fairness implications too."
    }
  ],
  "answer": "Data in fintech is shared across product, engineering, model, and support. If you do not define ownership, incidents become blame games.",
  "reasoning": "I usually maintain a simple matrix:\n\n```txt\nData domain | Source system | Steward | Consumer teams | Change control | Error escalation contact\n```\n\nFor each row include:\n\n- refresh frequency,\n- who can edit,\n- approval level for schema changes,\n- retention policy,\n- retention and deletion triggers,\n- legal/compliance constraints.\n\nThis matrix is not just documentation; it is an operational contract.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What two questions define data accountability?",
    "Why do many fintech incidents stall without a single owner?",
    "Which column in a data ownership matrix speeds up incident response?",
    "How do you enforce ownership when adding new model features?",
    "What happens if data ownership is not linked to escalation contact?"
  ],
  "interviewAnswer": "I define a clear ownership matrix for every critical data domain: owner, consumers, change rights, retention policy, and escalation path. This avoids cross-team ambiguity during incidents and creates a reliable path from data issue to fix owner, especially when AI features depend on the same data.",
  "sourceLinks": [
    {
      "label": "Open Banking UK: API and data ownership principles",
      "url": "https://www.openbanking.org.uk/"
    },
    {
      "label": "OECD: Principles on data governance",
      "url": "https://www.oecd.org/going-beyond/financial-regulation-and-data/"
    }
  ],
  "beginnerExplanation": "Data in fintech is shared across product, engineering, model, and support. If you do not define ownership, incidents become blame games.\n\nA practical ownership model answers:\n\n```txt\nwho creates the data\nwho can change it\nwho approves usage\nwho is accountable when data is wrong\n```\n\nThis prevents delays like “support says product owns it” vs “product says engineering owns it” while customers wait.",
  "example": "Imagine a failed payout due to bad beneficiary details.\n\nThe data touched:\n- customer profile from onboarding\n- beneficiary bank details from KYC flow\n- risk score from scoring service\n- payout status in ledger database\n\nIf no ownership is set, teams debate whether the bug is:\nform validation, bank partner formatting, risk override, or ledger sync.\n\nWith ownership matrix, each data element has one accountable owner:\n\n- onboarding data: product + KYC operations\n- risk features: model governance\n- payout status transitions: payments platform\n- reconciliation reports: analytics platform\n\nThen incident handling is faster because ownership maps to resolution.",
  "commonMistakes": "A common mistake is sharing ownership for too many domains. “Cross-functional” works, “no accountable owner” fails.\n\nSecond is ignoring data change events. Ownership should cover who owns schema changes and migration risk.\n\nThird is treating model features as purely technical. In fintech, features can carry legal and fairness implications too."
};
