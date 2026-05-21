import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-ticket-severity-sla",
  "track": "TPM",
  "category": "Agile Delivery",
  "level": "Foundational",
  "question": "How do you define and apply severity and SLA for support tickets?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "A support queue can look urgent and still need a calm response plan. Severity tells how serious the issue is. SLA tells how fast we are expected to resolve, respond, or escalate.\n\nBeginners often confuse severity with urgency.\n\nA simple way to separate:\n\n```txt\nSeverity\n\nWhat is broken and how bad is the user/business impact.\n\nSLA\n\nWhat is the promised or agreed response and recovery target.\n```\n\nA fintech example: a single VIP transfer failure may deserve low queue length but high severity and tight SLA."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose you support a remittance feature.\n\n- A user cannot upload ID documents after policy changes.\n- Ten users can see a typo on a tooltip.\n\nSeverity for identity upload is higher because it blocks onboarding and potentially cash flow. The tooltip is support risk but not critical to core money movement.\n\nTo define practical SLAs, combine:\n\n- time to first response\n- time to workaround\n- time to permanent fix\n- update cadence\n- escalation thresholds\n\nA good table helps:\n\n```txt\nS1 (Critical): first response < 5 min; workaround < 30 min; leadership updates every 30 min.\nS2 (High): first response < 30 min; workaround < 4h; regular incident channel updates.\nS3 (Medium): same-day update with business-hours recovery.\nS4 (Low): update in next cycle with transparent status notes.\n```\n\nThese numbers are examples. The lesson is that each company needs the same shared understanding and visible ownership."
    },
    {
      "title": "Make it practical",
      "body": "I use a severity ladder with measurable triggers:\n\n- Financial impact threshold\n- User cohort value\n- Platform availability impact\n- Compliance visibility requirement\n\nThen I attach SLA commitments:\n\n- response-time promise\n- investigation handoff\n- communication cadence\n- “what counts as resolved” definition\n\nThis reduces debate during incidents because the team is no longer arguing labels; it is enforcing agreed outcomes."
    },
    {
      "title": "Common mistakes",
      "body": "A common mistake is making an SLA policy that no one updates during incidents. Promise without ownership is not a plan.\n\nAnother mistake is using one default SLA for all queues. High-risk flows need stricter thresholds than informational features.\n\nA third mistake is defining SLA with a single number only. You need at least response time and resolution confidence, plus update cadence."
    }
  ],
  "answer": "A support queue can look urgent and still need a calm response plan. Severity tells how serious the issue is. SLA tells how fast we are expected to resolve, respond, or escalate.",
  "reasoning": "I use a severity ladder with measurable triggers:\n\n- Financial impact threshold\n- User cohort value\n- Platform availability impact\n- Compliance visibility requirement\n\nThen I attach SLA commitments:\n\n- response-time promise\n- investigation handoff\n- communication cadence\n- “what counts as resolved” definition\n\nThis reduces debate during incidents because the team is no longer arguing labels; it is enforcing agreed outcomes.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What is the difference between severity and urgency?",
    "Why is cohort/value a factor in fintech severity?",
    "What should a severity-SLA matrix include?",
    "Why does update cadence matter as much as fix time?",
    "What is the harm in a single generic SLA across all teams?"
  ],
  "interviewAnswer": "I would define severity by customer and financial impact and map each severity level to SLA commitments for response, workaround, recovery, and communication. The point is not only speed, but also predictability: every team and support rep knows what to do and when, especially for money-critical features.",
  "sourceLinks": [
    {
      "label": "Atlassian: ITIL incident priority guidance",
      "url": "https://www.atlassian.com/incident-management/itil#service-impact"
    },
    {
      "label": "ServiceNow: Priority and impact",
      "url": "https://www.servicenow.com/products/itsm/priority-and-urgency.html"
    }
  ],
  "beginnerExplanation": "A support queue can look urgent and still need a calm response plan. Severity tells how serious the issue is. SLA tells how fast we are expected to resolve, respond, or escalate.\n\nBeginners often confuse severity with urgency.\n\nA simple way to separate:\n\n```txt\nSeverity\n\nWhat is broken and how bad is the user/business impact.\n\nSLA\n\nWhat is the promised or agreed response and recovery target.\n```\n\nA fintech example: a single VIP transfer failure may deserve low queue length but high severity and tight SLA.",
  "example": "Suppose you support a remittance feature.\n\n- A user cannot upload ID documents after policy changes.\n- Ten users can see a typo on a tooltip.\n\nSeverity for identity upload is higher because it blocks onboarding and potentially cash flow. The tooltip is support risk but not critical to core money movement.\n\nTo define practical SLAs, combine:\n\n- time to first response\n- time to workaround\n- time to permanent fix\n- update cadence\n- escalation thresholds\n\nA good table helps:\n\n```txt\nS1 (Critical): first response < 5 min; workaround < 30 min; leadership updates every 30 min.\nS2 (High): first response < 30 min; workaround < 4h; regular incident channel updates.\nS3 (Medium): same-day update with business-hours recovery.\nS4 (Low): update in next cycle with transparent status notes.\n```\n\nThese numbers are examples. The lesson is that each company needs the same shared understanding and visible ownership.",
  "commonMistakes": "A common mistake is making an SLA policy that no one updates during incidents. Promise without ownership is not a plan.\n\nAnother mistake is using one default SLA for all queues. High-risk flows need stricter thresholds than informational features.\n\nA third mistake is defining SLA with a single number only. You need at least response time and resolution confidence, plus update cadence."
};
