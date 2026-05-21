import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-support-routing-matrix",
  "track": "TPM",
  "category": "Support Operations",
  "level": "Foundational",
  "question": "How do you design a support routing matrix for fintech AI and payment incidents?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Support routing is the difference between a stable team and a collapsing queue.\n\nBeginners often see support as “a channel after deployment.” In fintech, support routing should be built before launch because users discover issues fast.\n\nUse this beginner lens:\n\n```txt\nuser issue -> issue class -> team owner -> expected resolution path\n```\n\nA routing matrix avoids repeated reassignments."
    },
    {
      "title": "Walkthrough",
      "body": "Users report three issues:\n- delayed transfer status,\n- blocked card due to AI fraud rule,\n- invoice mismatch in statements.\n\nWithout a matrix, all land in one queue and take longer.\n\nWith routing:\n- transfer status delays go to payments + operations,\n- AI fraud blocks go to risk + model governance,\n- statement mismatch goes to billing reconciliation.\n\nEvery class also has escalation depth:\n- L1 first response,\n- L2 technical,\n- L3 risk/legal when needed."
    },
    {
      "title": "Make it practical",
      "body": "I use a simple routing sheet:\n\n```txt\nIssue type | likely impact | correct queue | escalation owner | required response\ntransfer delay | money movement | payments | fintech-oncall | immediate triage\nai hold decision | compliance/risk | risk operations | risk lead | explain + verify\nstatement mismatch | trust/revenue | finance ops | finance lead | data investigation\n```\n\nThen support agents have scripts for each route and clear confidence tags like:\n- “confirmed outage”\n- “investigating”\n- “requires manual review”\n\nThis keeps quality from relying on individual heroics."
    },
    {
      "title": "Common mistakes",
      "body": "Routing without impact classes causes repeated misrouting.\n\nNo escalation policy for high-risk categories.\n\nUnclear ownership between AI and payments teams."
    }
  ],
  "answer": "Support routing is the difference between a stable team and a collapsing queue.",
  "reasoning": "I use a simple routing sheet:\n\n```txt\nIssue type | likely impact | correct queue | escalation owner | required response\ntransfer delay | money movement | payments | fintech-oncall | immediate triage\nai hold decision | compliance/risk | risk operations | risk lead | explain + verify\nstatement mismatch | trust/revenue | finance ops | finance lead | data investigation\n```\n\nThen support agents have scripts for each route and clear confidence tags like:\n- “confirmed outage”\n- “investigating”\n- “requires manual review”\n\nThis keeps quality from relying on individual heroics.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is routing not just about who gets the ticket?",
    "What are three fintech issue classes you’d map first?",
    "How should L1 and L2 ownership be different?",
    "What is the purpose of confidence tags in user updates?",
    "How does routing protect product quality under load?"
  ],
  "interviewAnswer": "I design support routing before launch with issue class, owning team, escalation levels, and user-facing confidence tags. In fintech, routing shortens response times because each issue lands directly in the team with the right risk context and authority.",
  "sourceLinks": [
    {
      "label": "Salesforce: Support triage playbooks",
      "url": "https://www.salesforce.com/learning-centre/customer-support/customer-support-processes/"
    },
    {
      "label": "Zendesk: Defining support tiers",
      "url": "https://www.zendesk.com/blog/support-ticket-priorities/"
    }
  ],
  "beginnerExplanation": "Support routing is the difference between a stable team and a collapsing queue.\n\nBeginners often see support as “a channel after deployment.” In fintech, support routing should be built before launch because users discover issues fast.\n\nUse this beginner lens:\n\n```txt\nuser issue -> issue class -> team owner -> expected resolution path\n```\n\nA routing matrix avoids repeated reassignments.",
  "example": "Users report three issues:\n- delayed transfer status,\n- blocked card due to AI fraud rule,\n- invoice mismatch in statements.\n\nWithout a matrix, all land in one queue and take longer.\n\nWith routing:\n- transfer status delays go to payments + operations,\n- AI fraud blocks go to risk + model governance,\n- statement mismatch goes to billing reconciliation.\n\nEvery class also has escalation depth:\n- L1 first response,\n- L2 technical,\n- L3 risk/legal when needed.",
  "commonMistakes": "Routing without impact classes causes repeated misrouting.\n\nNo escalation policy for high-risk categories.\n\nUnclear ownership between AI and payments teams."
};
