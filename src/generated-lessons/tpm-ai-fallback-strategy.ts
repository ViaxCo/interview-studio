import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-ai-fallback-strategy",
  "track": "TPM",
  "category": "AI Product Readiness",
  "level": "Foundational",
  "question": "How do you design a reliable fallback strategy when AI suggestions are wrong in fintech?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "AI systems make mistakes. In fintech, a bad suggestion can produce user pain, support burden, or worse, financial risk.\n\nA beginner-friendly model is:\n\n```txt\nAI can suggest\nsystem validates\nhuman confirms where needed\ncustomer sees clear outcome\n```\n\nYour fallback strategy answers: *what happens when the model is uncertain, incorrect, or unavailable?*"
    },
    {
      "title": "Walkthrough",
      "body": "Suppose an AI risk model flags a transfer as high risk and recommends freezing it.\n\nPossible cases:\n\n- Confidence is low and the action is wrong.\n- Downstream service is unavailable and model cannot return output.\n- A legal rule changed and old recommendations are stale.\n\nWithout fallback:\n- the user gets rejected without explanation,\n- support receives unclear cases,\n- leadership cannot tell if harm was controlled.\n\nWith fallback strategy:\n- medium confidence auto-hold only for high-risk paths,\n- uncertain outputs route to manual review,\n- missing output defaults to conservative safe path,\n- and every fallback is recorded with a reason."
    },
    {
      "title": "Make it practical",
      "body": "Use a layered fallback playbook:\n\n```txt\nLayer 1: Soft confidence failures → show alternative explanation and request human confirmation.\nLayer 2: Policy conflicts → block recommendation and open case queue.\nLayer 3: Service outage → disable AI action and use deterministic rule-based fallback.\nLayer 4: Unknown state → escalate to on-call and communicate delay state to user.\n```\n\nBuild the policy before launch:\n\n- which AI recommendations can be automatically accepted,\n- which must be reviewed,\n- how long manual review can wait,\n- and when to auto-disable the feature."
    },
    {
      "title": "Common mistakes",
      "body": "One mistake is treating fallback as only “retry.” Retry is not the same as safe behavior.\n\nAnother is building AI confidence thresholds after launch instead of before.\n\nThird is sending users different outcomes with no consistent messaging. Fallback must have user-safe copy."
    }
  ],
  "answer": "AI systems make mistakes. In fintech, a bad suggestion can produce user pain, support burden, or worse, financial risk.",
  "reasoning": "Use a layered fallback playbook:\n\n```txt\nLayer 1: Soft confidence failures → show alternative explanation and request human confirmation.\nLayer 2: Policy conflicts → block recommendation and open case queue.\nLayer 3: Service outage → disable AI action and use deterministic rule-based fallback.\nLayer 4: Unknown state → escalate to on-call and communicate delay state to user.\n```\n\nBuild the policy before launch:\n\n- which AI recommendations can be automatically accepted,\n- which must be reviewed,\n- how long manual review can wait,\n- and when to auto-disable the feature.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is fallback policy central to fintech AI safety?",
    "Which decisions should always require human review?",
    "How do you choose between conservative and permissive fallback modes?",
    "What should users see during fallback?",
    "What metric indicates your fallback path is being overused?"
  ],
  "interviewAnswer": "I design AI fallbacks as a first-class product behavior: uncertainty, error, and service degradation all have explicit paths. The safest design defines what is auto-approved, what is human-reviewed, and what is blocked or deferred, with consistent user messaging and full audit logs.",
  "sourceLinks": [
    {
      "label": "OpenAI: Responsible AI usage examples",
      "url": "https://openai.com/responsible-ai"
    },
    {
      "label": "McKinsey: AI failure mode management",
      "url": "https://www.mckinsey.com/capabilities/mckinsey-digital"
    }
  ],
  "beginnerExplanation": "AI systems make mistakes. In fintech, a bad suggestion can produce user pain, support burden, or worse, financial risk.\n\nA beginner-friendly model is:\n\n```txt\nAI can suggest\nsystem validates\nhuman confirms where needed\ncustomer sees clear outcome\n```\n\nYour fallback strategy answers: *what happens when the model is uncertain, incorrect, or unavailable?*",
  "example": "Suppose an AI risk model flags a transfer as high risk and recommends freezing it.\n\nPossible cases:\n\n- Confidence is low and the action is wrong.\n- Downstream service is unavailable and model cannot return output.\n- A legal rule changed and old recommendations are stale.\n\nWithout fallback:\n- the user gets rejected without explanation,\n- support receives unclear cases,\n- leadership cannot tell if harm was controlled.\n\nWith fallback strategy:\n- medium confidence auto-hold only for high-risk paths,\n- uncertain outputs route to manual review,\n- missing output defaults to conservative safe path,\n- and every fallback is recorded with a reason.",
  "commonMistakes": "One mistake is treating fallback as only “retry.” Retry is not the same as safe behavior.\n\nAnother is building AI confidence thresholds after launch instead of before.\n\nThird is sending users different outcomes with no consistent messaging. Fallback must have user-safe copy."
};
