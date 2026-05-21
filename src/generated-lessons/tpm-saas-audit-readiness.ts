import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-saas-audit-readiness",
  "track": "TPM",
  "category": "Governance",
  "level": "Foundational",
  "question": "What should a TPM verify before a fintech audit request around AI and payments?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Audits usually check evidence, not opinions. Beginners should ask: what can we show quickly that proves process works?\n\nFor fintech AI and payments, your readiness mindset is:\n\n```txt\npolicy\nprocess\nevidence\ncontinuous monitoring\n```\n\nYou do not need perfect maturity, but you need traceable records and ownership."
    },
    {
      "title": "Walkthrough",
      "body": "Before an audit, teams may realize they can’t prove:\n- why a control decision was made,\n- who approved a high-risk change,\n- how long incident response took,\n- whether users were informed correctly.\n\nReadiness means pre-collecting:\n- policy references,\n- incident summaries,\n- model/decision logs,\n- support and escalation records,\n- post-incident actions with owners.\n\nWhen this evidence is ready, audit is less painful and faster to pass."
    },
    {
      "title": "Make it practical",
      "body": "I keep an audit readiness pack with owners:\n\n- risk and compliance policy set\n- access control map\n- key telemetry and logs\n- incident postmortem links\n- training and handoff evidence\n- rollback and change-control evidence\n\nThe pack should map each control to a document or log source so reviewers can confirm quickly."
    },
    {
      "title": "Common mistakes",
      "body": "Preparing evidence during the audit instead of during normal operations.\n\nHaving no owner for evidence collection.\n\nTreating AI and payment logs separately without linking decision outcomes."
    }
  ],
  "answer": "Audits usually check evidence, not opinions. Beginners should ask: what can we show quickly that proves process works?",
  "reasoning": "I keep an audit readiness pack with owners:\n\n- risk and compliance policy set\n- access control map\n- key telemetry and logs\n- incident postmortem links\n- training and handoff evidence\n- rollback and change-control evidence\n\nThe pack should map each control to a document or log source so reviewers can confirm quickly.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What evidence should prove an AI decision path?",
    "Why is audit readiness a continuous process?",
    "What control evidence is often forgotten in fintech?",
    "How does an owner map improve compliance readiness?",
    "What helps teams avoid a “panic response” to audit notices?"
  ],
  "interviewAnswer": "I prepare audit readiness as a living set of policy, control, and log evidence mapped to owners. For fintech, this means proving decision paths, access controls, incident handling, and user communication with reusable artifacts rather than reactive fire drills.",
  "sourceLinks": [
    {
      "label": "FCA: Supervisory statements on readiness",
      "url": "https://www.fca.org.uk/firms"
    },
    {
      "label": "OCC: Third-party risk management expectations",
      "url": "https://www.occ.treas.gov/news-and-awareness/publications"
    }
  ],
  "beginnerExplanation": "Audits usually check evidence, not opinions. Beginners should ask: what can we show quickly that proves process works?\n\nFor fintech AI and payments, your readiness mindset is:\n\n```txt\npolicy\nprocess\nevidence\ncontinuous monitoring\n```\n\nYou do not need perfect maturity, but you need traceable records and ownership.",
  "example": "Before an audit, teams may realize they can’t prove:\n- why a control decision was made,\n- who approved a high-risk change,\n- how long incident response took,\n- whether users were informed correctly.\n\nReadiness means pre-collecting:\n- policy references,\n- incident summaries,\n- model/decision logs,\n- support and escalation records,\n- post-incident actions with owners.\n\nWhen this evidence is ready, audit is less painful and faster to pass.",
  "commonMistakes": "Preparing evidence during the audit instead of during normal operations.\n\nHaving no owner for evidence collection.\n\nTreating AI and payment logs separately without linking decision outcomes."
};
