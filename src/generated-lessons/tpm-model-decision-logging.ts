import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-model-decision-logging",
  "track": "TPM",
  "category": "AI Product Readiness",
  "level": "Foundational",
  "question": "What should a TPM include in a minimal decision log for AI-assisted fintech actions?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "AI decisions can look simple in a dashboard, but each recommendation sits on data, context, and version state.\n\nBeginners often keep only output and ignore why it happened.\n\nDecision logging should answer:\n\n```txt\nwhat input was used\nwhat model version made the call\nwhy the action was suggested\nwhat human action followed\n```\n\nThis log is the bridge between trust and operability."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose an AI model blocks a transfer for a repeat payee.\n\nWithout logs, support has to guess why.\n\nWith minimal decision logging, you can answer:\n- risk score input components,\n- model confidence,\n- policy rule used,\n- review outcome (auto, queued, approved, overridden),\n- final action and timestamp.\n\nThis lets engineering improve the model and compliance verify fairness."
    },
    {
      "title": "Make it practical",
      "body": "Create a decision log schema for every high-risk AI action:\n\n- request id\n- user segment (privacy-safe)\n- model name and version\n- input feature summary\n- score and confidence\n- recommendation\n- human decision\n- override reason\n- time to decision\n\nSet retention and access rules so logs are available during audits and incident reviews."
    },
    {
      "title": "Common mistakes",
      "body": "Logging too little detail and then searching for context later.\n\nLogging too much sensitive raw data without retention control.\n\nNot linking logs to action outcomes."
    }
  ],
  "answer": "AI decisions can look simple in a dashboard, but each recommendation sits on data, context, and version state.",
  "reasoning": "Create a decision log schema for every high-risk AI action:\n\n- request id\n- user segment (privacy-safe)\n- model name and version\n- input feature summary\n- score and confidence\n- recommendation\n- human decision\n- override reason\n- time to decision\n\nSet retention and access rules so logs are available during audits and incident reviews.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is model version important in a decision log?",
    "What minimum fields should never be omitted?",
    "How does logging support both support teams and compliance?",
    "What retention controls matter here?",
    "How does a decision log help incident response?"
  ],
  "interviewAnswer": "I create a minimal but complete decision log schema for AI fintech actions: input summary, model version, score, recommendation, and human decision with reason. It makes outcomes auditable, improves model debugging, and supports safer incident handling.",
  "sourceLinks": [
    {
      "label": "NIST AI RMF: Documentation and traceability",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework"
    },
    {
      "label": "AI Now: Model transparency considerations",
      "url": "https://ainowinstitute.org/"
    }
  ],
  "beginnerExplanation": "AI decisions can look simple in a dashboard, but each recommendation sits on data, context, and version state.\n\nBeginners often keep only output and ignore why it happened.\n\nDecision logging should answer:\n\n```txt\nwhat input was used\nwhat model version made the call\nwhy the action was suggested\nwhat human action followed\n```\n\nThis log is the bridge between trust and operability.",
  "example": "Suppose an AI model blocks a transfer for a repeat payee.\n\nWithout logs, support has to guess why.\n\nWith minimal decision logging, you can answer:\n- risk score input components,\n- model confidence,\n- policy rule used,\n- review outcome (auto, queued, approved, overridden),\n- final action and timestamp.\n\nThis lets engineering improve the model and compliance verify fairness.",
  "commonMistakes": "Logging too little detail and then searching for context later.\n\nLogging too much sensitive raw data without retention control.\n\nNot linking logs to action outcomes."
};
