import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-support-time-boxing",
  "track": "TPM",
  "category": "Support Operations",
  "level": "Foundational",
  "question": "How do you time-box support escalations so fintech teams stay responsive during incidents?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Support can stall when teams get trapped in endless analysis with no user-visible progress.\n\nBeginner principle:\n\n```txt\nset time target\nset owner response\nset escalation rule\nset outcome expectation\n```\n\nTime-boxing prevents analysis paralysis while still respecting technical depth."
    },
    {
      "title": "Walkthrough",
      "body": "Case: a critical support question about payment hold appears with no clear owner.\n\nWithout time-boxing:\n- support asks engineering for deep logs;\n- no user response for hours;\n- issue grows.\n\nWith time-boxing:\n- initial review window (for example, 20 minutes),\n- if unresolved, escalate to Incident Commander or product owner,\n- if unresolved after second window, trigger customer communication + workaround.\n\nThis is disciplined urgency, not rushed decision-making."
    },
    {
      "title": "Make it practical",
      "body": "I define escalation timers by incident class:\n\n```txt\ncritical: payment blocked -> escalate in 15 min\nhigh: moderate friction -> escalate in 60 min\nmedium: usability concern -> same-day review\n```\n\nEach escalation has required outputs:\n- diagnosis snapshot,\n- workaround,\n- escalation evidence,\n- next expected update.\n\nA shared dashboard keeps everyone aligned to the same timers."
    },
    {
      "title": "Common mistakes",
      "body": "Waiting for complete certainty before escalating.\n\nUsing one timer for all issues.\n\nNot sending user updates after escalation triggers."
    }
  ],
  "answer": "Support can stall when teams get trapped in endless analysis with no user-visible progress.",
  "reasoning": "I define escalation timers by incident class:\n\n```txt\ncritical: payment blocked -> escalate in 15 min\nhigh: moderate friction -> escalate in 60 min\nmedium: usability concern -> same-day review\n```\n\nEach escalation has required outputs:\n- diagnosis snapshot,\n- workaround,\n- escalation evidence,\n- next expected update.\n\nA shared dashboard keeps everyone aligned to the same timers.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why does time-boxing reduce incident noise?",
    "How should escalation timing vary by severity?",
    "What must be shared at each timer threshold?",
    "How does visible escalation keep teams aligned?",
    "What user harm is reduced by timely escalation?"
  ],
  "interviewAnswer": "I use time-boxed escalation rules by severity, with required outputs at each threshold. It keeps support from stalling and gives users clear expectations while technical teams continue investigation.",
  "sourceLinks": [
    {
      "label": "ServiceNow: Incident duration and SLAs",
      "url": "https://www.servicenow.com/products/itsm/incident-management"
    },
    {
      "label": "ITIL: Escalation principles",
      "url": "https://www.axelos.com/resources"
    }
  ],
  "beginnerExplanation": "Support can stall when teams get trapped in endless analysis with no user-visible progress.\n\nBeginner principle:\n\n```txt\nset time target\nset owner response\nset escalation rule\nset outcome expectation\n```\n\nTime-boxing prevents analysis paralysis while still respecting technical depth.",
  "example": "Case: a critical support question about payment hold appears with no clear owner.\n\nWithout time-boxing:\n- support asks engineering for deep logs;\n- no user response for hours;\n- issue grows.\n\nWith time-boxing:\n- initial review window (for example, 20 minutes),\n- if unresolved, escalate to Incident Commander or product owner,\n- if unresolved after second window, trigger customer communication + workaround.\n\nThis is disciplined urgency, not rushed decision-making.",
  "commonMistakes": "Waiting for complete certainty before escalating.\n\nUsing one timer for all issues.\n\nNot sending user updates after escalation triggers."
};
