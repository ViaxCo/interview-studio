import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-execution-readiness-metrics",
  "track": "TPM",
  "category": "Product Operations",
  "level": "Foundational",
  "question": "What readiness metrics should a TPM track before scaling a fintech AI or payments feature?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Scaling too soon can amplify a small issue into a major incident.\n\nReadiness is not hype; it is evidence.\n\nTrack three layers:\n\n```txt\nstability\nsupport burden\nrisk outcomes\n```\n\nIf all three are stable across the pilot cohort, scale decisions are easier."
    },
    {
      "title": "Walkthrough",
      "body": "You piloted a new identity risk model with 10% of users.\n\nBefore scaling to 60%, check:\n- incident rate under pilot vs control,\n- support ticket per 1,000 actions,\n- manual override ratio,\n- latency and failure outcomes.\n\nIf manual override doubles, model behavior may need revision before full scale."
    },
    {
      "title": "Make it practical",
      "body": "Create a readiness decision matrix:\n\n```txt\nmetric | baseline | pilot current | threshold | scale decision\n```\n\nExample decisions:\n- if override ratio is controlled -> proceed,\n- if support spikes -> pause and adjust prompts/rules,\n- if financial errors rise -> reopen root-cause loop.\n\nKeep a rollback path in place during scaling."
    },
    {
      "title": "Common mistakes",
      "body": "Scaling on positive business conversion alone.\n\nNo clear statistical or operational comparison to baseline.\n\nIgnoring support burden as a readiness signal."
    }
  ],
  "answer": "Scaling too soon can amplify a small issue into a major incident.",
  "reasoning": "Create a readiness decision matrix:\n\n```txt\nmetric | baseline | pilot current | threshold | scale decision\n```\n\nExample decisions:\n- if override ratio is controlled -> proceed,\n- if support spikes -> pause and adjust prompts/rules,\n- if financial errors rise -> reopen root-cause loop.\n\nKeep a rollback path in place during scaling.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What three metrics are essential before scaling?",
    "Why compare against baseline and control?",
    "Which signal should block scaling immediately?",
    "How do rollback options affect scaling confidence?",
    "How do you prove readiness to leadership?"
  ],
  "interviewAnswer": "I scale only when readiness metrics are stable: core reliability, support load, and risk controls. I compare against baseline and keep rollback safeguards while gradually increasing rollout until confidence remains strong.",
  "sourceLinks": [
    {
      "label": "Google Analytics: Product metrics for launches",
      "url": "https://support.google.com/analytics/answer/1012040"
    },
    {
      "label": "Lean Analytics: One metric that matters",
      "url": "https://leananalyticsbook.com/"
    }
  ],
  "beginnerExplanation": "Scaling too soon can amplify a small issue into a major incident.\n\nReadiness is not hype; it is evidence.\n\nTrack three layers:\n\n```txt\nstability\nsupport burden\nrisk outcomes\n```\n\nIf all three are stable across the pilot cohort, scale decisions are easier.",
  "example": "You piloted a new identity risk model with 10% of users.\n\nBefore scaling to 60%, check:\n- incident rate under pilot vs control,\n- support ticket per 1,000 actions,\n- manual override ratio,\n- latency and failure outcomes.\n\nIf manual override doubles, model behavior may need revision before full scale.",
  "commonMistakes": "Scaling on positive business conversion alone.\n\nNo clear statistical or operational comparison to baseline.\n\nIgnoring support burden as a readiness signal."
};
