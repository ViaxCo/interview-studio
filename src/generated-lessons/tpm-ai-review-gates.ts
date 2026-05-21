import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-ai-review-gates",
  "track": "TPM",
  "category": "AI Product Readiness",
  "level": "Foundational",
  "question": "How do you set review gates for AI changes before they go to production in fintech?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "AI improvements can be pushed quickly, but in fintech any model change can affect risk, trust, and money outcomes.\n\nBeginners usually ask “who approves deployment?” when they also need “what evidence must be present?”\n\nUse a gated checklist:\n\n```txt\naccuracy check\nharm check\nbusiness check\nhuman check\nrollback check\n```\n\nThe gate is not bureaucracy; it is speed with control."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose the risk model threshold is proposed to lower false positives.\n\nBefore production, check:\n- historical impact on approved/declined split,\n- any increase in appeals,\n- whether confidence now routes too many exceptions to manual review,\n- and whether explanations are still understandable for auditors and support.\n\nIf one gate fails, do not push."
    },
    {
      "title": "Make it practical",
      "body": "I define a pre-release gate template:\n\n1. **Model behavior report** with sample drift and error class.\n2. **Policy check** by risk/compliance stakeholders.\n3. **Ops readiness** for monitoring and override path.\n4. **Support readiness** with updated scripts for changed behavior.\n5. **Launch scope** and blast-radius limit.\n6. **Rollback trigger** with clear date and owner.\n\nA lightweight rule:\n\n```txt\nno gate passed -> no production release\npartial gate -> constrained release only\nall gates passed -> wider rollout\n```"
    },
    {
      "title": "Common mistakes",
      "body": "Missing explainability and auditability expectations in release gates.\n\nUsing one gate review for all AI features regardless of use impact.\n\nAssuming test data quality is enough without production sampling checks."
    }
  ],
  "answer": "AI improvements can be pushed quickly, but in fintech any model change can affect risk, trust, and money outcomes.",
  "reasoning": "I define a pre-release gate template:\n\n1. **Model behavior report** with sample drift and error class.\n2. **Policy check** by risk/compliance stakeholders.\n3. **Ops readiness** for monitoring and override path.\n4. **Support readiness** with updated scripts for changed behavior.\n5. **Launch scope** and blast-radius limit.\n6. **Rollback trigger** with clear date and owner.\n\nA lightweight rule:\n\n```txt\nno gate passed -> no production release\npartial gate -> constrained release only\nall gates passed -> wider rollout\n```",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What five gates should always be present for fintech AI model changes?",
    "Why is operations readiness separate from model quality?",
    "What is the purpose of a constrained rollout gate outcome?",
    "How do support and compliance become part of the go/no-go decision?",
    "What role does rollback trigger play in gate design?"
  ],
  "interviewAnswer": "I use phased AI release gates: behavior metrics, policy alignment, operations readiness, support readiness, and rollback readiness. A model change ships only when all gates pass or with explicit constraints and a fast disable path.",
  "sourceLinks": [
    {
      "label": "ISO 42001: AI management systems",
      "url": "https://www.iso.org/standard/81230.html"
    },
    {
      "label": "NIST AI RMF: Governing risk",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    }
  ],
  "beginnerExplanation": "AI improvements can be pushed quickly, but in fintech any model change can affect risk, trust, and money outcomes.\n\nBeginners usually ask “who approves deployment?” when they also need “what evidence must be present?”\n\nUse a gated checklist:\n\n```txt\naccuracy check\nharm check\nbusiness check\nhuman check\nrollback check\n```\n\nThe gate is not bureaucracy; it is speed with control.",
  "example": "Suppose the risk model threshold is proposed to lower false positives.\n\nBefore production, check:\n- historical impact on approved/declined split,\n- any increase in appeals,\n- whether confidence now routes too many exceptions to manual review,\n- and whether explanations are still understandable for auditors and support.\n\nIf one gate fails, do not push.",
  "commonMistakes": "Missing explainability and auditability expectations in release gates.\n\nUsing one gate review for all AI features regardless of use impact.\n\nAssuming test data quality is enough without production sampling checks."
};
