import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-change-freeze-criteria",
  "track": "TPM",
  "category": "Product Strategy",
  "level": "Foundational",
  "question": "When should a fintech team trigger a change freeze near critical billing or settlement periods?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Change freeze protects users and revenue during unstable windows. In fintech, a bad release during payroll, market settlement, or tax windows hurts credibility fast.\n\nBeginners often delay freeze decisions until chaos starts. Better is a rule-based trigger.\n\nUse this view:\n\n```txt\nbusiness calendar\nrecent stability trend\nopen risk debt\ncustomer concentration risk\nsupport readiness\n```\n\nThe rule set needs to balance urgency and stability."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose release window overlaps:\n- end-of-quarter reconciliation,\n- regional payroll day,\n- and an unresolved partner latency issue.\n\nA change freeze may be the right decision even when the roadmap is behind schedule.\n\nYou can still keep safe work moving:\n- documentation,\n- monitoring,\n- customer comms,\n- non-user-visible hardening.\n\nUnsafe work like risky pricing changes or large model shifts should pause until windows are stable."
    },
    {
      "title": "Make it practical",
      "body": "Freeze criteria template:\n\n- freeze-on conditions:\n  - unresolved critical incident in last 72h,\n  - support backlog above threshold,\n  - external dependency instability,\n  - settlement window active.\n- freeze-off conditions:\n  - incident resolved with verification,\n  - support indicators recovered,\n  - risk owners have signed reopen checkpoint.\n\nAdd communication language:\n- why freeze is set,\n- exceptions allowed,\n- who can unlock,\n- expected duration.\n\nThis avoids random vetoes and builds trust in decision quality."
    },
    {
      "title": "Common mistakes",
      "body": "Using freeze as vague fear instead of explicit criteria.\n\nNo documented unlock condition.\n\nNo exception policy, causing both blockers and confusion."
    }
  ],
  "answer": "Change freeze protects users and revenue during unstable windows. In fintech, a bad release during payroll, market settlement, or tax windows hurts credibility fast.",
  "reasoning": "Freeze criteria template:\n\n- freeze-on conditions:\n  - unresolved critical incident in last 72h,\n  - support backlog above threshold,\n  - external dependency instability,\n  - settlement window active.\n- freeze-off conditions:\n  - incident resolved with verification,\n  - support indicators recovered,\n  - risk owners have signed reopen checkpoint.\n\nAdd communication language:\n- why freeze is set,\n- exceptions allowed,\n- who can unlock,\n- expected duration.\n\nThis avoids random vetoes and builds trust in decision quality.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Which three windows usually justify a fintech freeze?",
    "How do you balance roadmap pressure with stability risk?",
    "What makes a freeze decision reusable across teams?",
    "How do you prevent endless freeze and team stalling?",
    "What is the role of support readiness in freeze choice?"
  ],
  "interviewAnswer": "I trigger change freeze through explicit risk criteria tied to business calendar and stability signals. In fintech, this protects money-critical periods and gives teams a clear path to resume safely once recovery checks are verified.",
  "sourceLinks": [
    {
      "label": "Google SRE: Managing risky releases",
      "url": "https://sre.google/sre-book/table-of-contents/#chapter-22"
    },
    {
      "label": "ISTQB: Release risk controls",
      "url": "https://www.istqb.org/"
    }
  ],
  "beginnerExplanation": "Change freeze protects users and revenue during unstable windows. In fintech, a bad release during payroll, market settlement, or tax windows hurts credibility fast.\n\nBeginners often delay freeze decisions until chaos starts. Better is a rule-based trigger.\n\nUse this view:\n\n```txt\nbusiness calendar\nrecent stability trend\nopen risk debt\ncustomer concentration risk\nsupport readiness\n```\n\nThe rule set needs to balance urgency and stability.",
  "example": "Suppose release window overlaps:\n- end-of-quarter reconciliation,\n- regional payroll day,\n- and an unresolved partner latency issue.\n\nA change freeze may be the right decision even when the roadmap is behind schedule.\n\nYou can still keep safe work moving:\n- documentation,\n- monitoring,\n- customer comms,\n- non-user-visible hardening.\n\nUnsafe work like risky pricing changes or large model shifts should pause until windows are stable.",
  "commonMistakes": "Using freeze as vague fear instead of explicit criteria.\n\nNo documented unlock condition.\n\nNo exception policy, causing both blockers and confusion."
};
