import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-model-cost-controls",
  "track": "TPM",
  "category": "AI Product Readiness",
  "level": "Foundational",
  "question": "How do you control cost and latency tradeoffs in fintech AI features without hurting user trust?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "AI can improve support and risk decisions, but unbounded AI usage can become expensive and slow.\n\nBeginners often treat cost control as purely financial, forgetting user trust and latency.\n\nUse this balance:\n\n```txt\nquality\nlatency\ncost\ntrust\n```\n\nFor fintech, if latency or cost pushes up support load, trust can be damaged even if model quality is strong."
    },
    {
      "title": "Walkthrough",
      "body": "You run a chat assistant for dispute triage.\n\nIf every message calls a large model, costs rise and responses slow at peak.\n\nStart with practical controls:\n- cache for repeated intent templates,\n- lower-cost model for classification and routing,\n- high-cost model only for complex escalations,\n- hard limits by user/action type.\n\nThis keeps throughput stable and budgets predictable."
    },
    {
      "title": "Make it practical",
      "body": "Define AI cost guardrails:\n\n1. **Model policy by request type**\n2. **Per-feature usage ceiling**\n3. **Latency SLA by request class**\n4. **Fallback when budget exceeded**\n\nTrack weekly:\n- average latency,\n- failover rate to cheaper path,\n- cost per user action,\n- quality of outcomes.\n\nIf the failover rate climbs, tune prompts or routing rules."
    },
    {
      "title": "Common mistakes",
      "body": "Optimizing only for quality without setting cost ceilings.\n\nUsing one model for all requests.\n\nNo fallback path when budget or latency thresholds are exceeded."
    }
  ],
  "answer": "AI can improve support and risk decisions, but unbounded AI usage can become expensive and slow.",
  "reasoning": "Define AI cost guardrails:\n\n1. **Model policy by request type**\n2. **Per-feature usage ceiling**\n3. **Latency SLA by request class**\n4. **Fallback when budget exceeded**\n\nTrack weekly:\n- average latency,\n- failover rate to cheaper path,\n- cost per user action,\n- quality of outcomes.\n\nIf the failover rate climbs, tune prompts or routing rules.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is cost control also a user-experience concern?",
    "Which requests are suitable for lightweight routing?",
    "What happens without model fallback?",
    "How do you preserve trust while reducing cost?",
    "What would you report in a weekly AI cost review?"
  ],
  "interviewAnswer": "I set model-routing and cost guardrails before launch: lightweight models for routine classification, higher-cost models for edge decisions, hard limits, and fallback behavior when thresholds are hit. This balances quality, trust, and operating cost.",
  "sourceLinks": [
    {
      "label": "AWS: Generative AI cost optimization",
      "url": "https://aws.amazon.com/machine-learning/genai/cost-optimization/"
    },
    {
      "label": "OpenAI: Usage and controls",
      "url": "https://platform.openai.com/docs/guides/rate-limits"
    }
  ],
  "beginnerExplanation": "AI can improve support and risk decisions, but unbounded AI usage can become expensive and slow.\n\nBeginners often treat cost control as purely financial, forgetting user trust and latency.\n\nUse this balance:\n\n```txt\nquality\nlatency\ncost\ntrust\n```\n\nFor fintech, if latency or cost pushes up support load, trust can be damaged even if model quality is strong.",
  "example": "You run a chat assistant for dispute triage.\n\nIf every message calls a large model, costs rise and responses slow at peak.\n\nStart with practical controls:\n- cache for repeated intent templates,\n- lower-cost model for classification and routing,\n- high-cost model only for complex escalations,\n- hard limits by user/action type.\n\nThis keeps throughput stable and budgets predictable.",
  "commonMistakes": "Optimizing only for quality without setting cost ceilings.\n\nUsing one model for all requests.\n\nNo fallback path when budget or latency thresholds are exceeded."
};
