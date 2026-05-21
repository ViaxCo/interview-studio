import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-release-comms-plan",
  "track": "TPM",
  "category": "Product Operations",
  "level": "Foundational",
  "question": "What should a fintech release communication plan include for high-risk financial changes?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "High-risk fintech changes are rarely technical-only. They affect support teams, regulators, and customers at the same time.\n\nBeginners usually treat release communication as marketing copy. It should be an operations artifact.\n\nUse a practical structure:\n\n```txt\nwho is affected\nwhat changes\nwhat could go wrong\nwhat support should say\nwho approves pause\n```\n\nGood release communication lowers confusion and shortens mean time to confidence."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose you are adding a new card-blocking policy for suspicious login locations.\n\nIf the team only announces “new security update,” support may not know:\n- which alerts are expected,\n- which users should expect temporary friction,\n- whether disputes are likely.\n\nA better release communication pack includes:\n\n- internal summary for support,\n- external summary for impacted users,\n- legal/compliance notice if needed,\n- rollback criteria and decision owners.\n\nCommunication should match rollout phase:\n- pre-release: expect behavior changes,\n- live: monitor and flag anomalies,\n- post-release: share outcomes and refinements."
    },
    {
      "title": "Make it practical",
      "body": "I keep a release communication template with:\n\n1. **Change objective:** why this release now.\n2. **Scope:** who can be affected and who is safe.\n3. **Customer impact examples:** normal and exceptional case.\n4. **Support scripts:** approved phrase for common questions.\n5. **Escalation map:** when to involve security, compliance, or leadership.\n6. **Pause condition:** the exact signal to stop and reassess."
    },
    {
      "title": "Common mistakes",
      "body": "A common mistake is over-communicating technical details and under-communicating user outcomes.\n\nAnother is missing support scripts, causing repetitive and inconsistent replies.\n\nThird is deciding to pause or rollback without pre-agreed conditions."
    }
  ],
  "answer": "High-risk fintech changes are rarely technical-only. They affect support teams, regulators, and customers at the same time.",
  "reasoning": "I keep a release communication template with:\n\n1. **Change objective:** why this release now.\n2. **Scope:** who can be affected and who is safe.\n3. **Customer impact examples:** normal and exceptional case.\n4. **Support scripts:** approved phrase for common questions.\n5. **Escalation map:** when to involve security, compliance, or leadership.\n6. **Pause condition:** the exact signal to stop and reassess.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why are customer impact examples useful in release communication?",
    "What is the role of a pre-approved support script?",
    "How should release communication adapt after launch?",
    "What does a clear pause condition prevent?",
    "Who should be informed before, during, and after the rollout?"
  ],
  "interviewAnswer": "I treat release communication as a risk-management tool, not a one-time memo. I include impacted cohorts, expected user behavior changes, support playbooks, and explicit pause criteria. That alignment lets product, support, and leadership respond quickly if risk signals move.",
  "sourceLinks": [
    {
      "label": "Atlassian: Change management communication",
      "url": "https://www.atlassian.com/blog/project-management/change-management-guide"
    },
    {
      "label": "Productboard: Product release planning",
      "url": "https://www.productboard.com/blog/release-planning-best-practices/"
    }
  ],
  "beginnerExplanation": "High-risk fintech changes are rarely technical-only. They affect support teams, regulators, and customers at the same time.\n\nBeginners usually treat release communication as marketing copy. It should be an operations artifact.\n\nUse a practical structure:\n\n```txt\nwho is affected\nwhat changes\nwhat could go wrong\nwhat support should say\nwho approves pause\n```\n\nGood release communication lowers confusion and shortens mean time to confidence.",
  "example": "Suppose you are adding a new card-blocking policy for suspicious login locations.\n\nIf the team only announces “new security update,” support may not know:\n- which alerts are expected,\n- which users should expect temporary friction,\n- whether disputes are likely.\n\nA better release communication pack includes:\n\n- internal summary for support,\n- external summary for impacted users,\n- legal/compliance notice if needed,\n- rollback criteria and decision owners.\n\nCommunication should match rollout phase:\n- pre-release: expect behavior changes,\n- live: monitor and flag anomalies,\n- post-release: share outcomes and refinements.",
  "commonMistakes": "A common mistake is over-communicating technical details and under-communicating user outcomes.\n\nAnother is missing support scripts, causing repetitive and inconsistent replies.\n\nThird is deciding to pause or rollback without pre-agreed conditions."
};
