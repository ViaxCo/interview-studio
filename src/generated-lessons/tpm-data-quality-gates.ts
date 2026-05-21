import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-data-quality-gates",
  "track": "TPM",
  "category": "Governance",
  "level": "Foundational",
  "question": "What data quality gates should a fintech TPM add before using data in production decisions?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Decisions are only as good as the data feeding them. In fintech, that includes onboarding, payment, risk, and support data.\n\nBeginner framing:\n\n```txt\ncompleteness\naccuracy\ntimeliness\nconsistency\n```\n\nIf any dimension fails, product decisions can become unfair or unsafe."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose a fraud model uses source country, device, and transaction velocity.\n\nIf country field suddenly becomes missing for one partner, model outcomes drift fast.\n\nData quality gates should include:\n- required fields complete,\n- invalid format rate,\n- duplicate transaction ratio,\n- delayed arrival windows,\n- and reconciliation consistency.\n\nFor production decisions, missing critical fields should fail fast and route for review."
    },
    {
      "title": "Make it practical",
      "body": "I use a gate template at every pipeline handoff:\n\n```txt\ninput source\nrequired fields\nacceptance thresholds\nowner\naction on fail\n```\n\nExample:\n- onboarding email required > 99.5% complete,\n- recipient account number format > 99.9% valid,\n- risk events delayed > 5 minutes triggers warning.\n\nIf a gate fails:\n- pause automated downstream action,\n- alert data owner,\n- notify finance/product if customer-facing decisions change."
    },
    {
      "title": "Common mistakes",
      "body": "Assuming upstream completeness implies downstream trust.\n\nMonitoring quality only as a dashboard and not linking it to behavior lock.\n\nNo ownership per data source."
    }
  ],
  "answer": "Decisions are only as good as the data feeding them. In fintech, that includes onboarding, payment, risk, and support data.",
  "reasoning": "I use a gate template at every pipeline handoff:\n\n```txt\ninput source\nrequired fields\nacceptance thresholds\nowner\naction on fail\n```\n\nExample:\n- onboarding email required > 99.5% complete,\n- recipient account number format > 99.9% valid,\n- risk events delayed > 5 minutes triggers warning.\n\nIf a gate fails:\n- pause automated downstream action,\n- alert data owner,\n- notify finance/product if customer-facing decisions change.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Which four quality dimensions matter most in fintech product decisions?",
    "Why is quality gating different from one-time QA testing?",
    "What action should happen when a required source field fails?",
    "How should a data owner be notified?",
    "Why is low quality data dangerous for AI-assisted decisions?"
  ],
  "interviewAnswer": "I apply production data-quality gates before critical fintech decisions: required fields, format validity, latency, and reconciliation consistency. Gate failures block unsafe automation and trigger manual review, not silent model or product behavior.",
  "sourceLinks": [
    {
      "label": "DAMA DMBOK Data Quality",
      "url": "https://www.dama.org/"
    },
    {
      "label": "IBM: Data quality dimensions",
      "url": "https://www.ibm.com/topics/data-quality"
    }
  ],
  "beginnerExplanation": "Decisions are only as good as the data feeding them. In fintech, that includes onboarding, payment, risk, and support data.\n\nBeginner framing:\n\n```txt\ncompleteness\naccuracy\ntimeliness\nconsistency\n```\n\nIf any dimension fails, product decisions can become unfair or unsafe.",
  "example": "Suppose a fraud model uses source country, device, and transaction velocity.\n\nIf country field suddenly becomes missing for one partner, model outcomes drift fast.\n\nData quality gates should include:\n- required fields complete,\n- invalid format rate,\n- duplicate transaction ratio,\n- delayed arrival windows,\n- and reconciliation consistency.\n\nFor production decisions, missing critical fields should fail fast and route for review.",
  "commonMistakes": "Assuming upstream completeness implies downstream trust.\n\nMonitoring quality only as a dashboard and not linking it to behavior lock.\n\nNo ownership per data source."
};
