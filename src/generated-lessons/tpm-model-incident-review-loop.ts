import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-model-incident-review-loop",
  "track": "TPM",
  "category": "AI Product Readiness",
  "level": "Foundational",
  "question": "How do you create an incident review loop for AI-assisted fintech decisions?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "AI incidents are not one-off bugs; they are pattern problems that can repeat.\n\nFor a beginner, this looks like:\n\n```txt\nincident happens\nwhy it happened\nwhat signal changed first\nwhat control failed\nwhat changed for next model behavior\n```\n\nThis loop is central in fintech because model behavior can drift by user mix, fraud patterns, and external data shifts."
    },
    {
      "title": "Walkthrough",
      "body": "Scenario: your credit risk assistant incorrectly escalates too many good users on weekends.\n\nIf we fix only the dashboard chart, the issue might return.\n\nA review loop should include:\n\n1. incident snapshot (scope, customer segment, financial impact)\n2. decision trace (inputs, version, prompt/context, override path)\n3. root-cause hypothesis (data shift, prompt drift, rule change)\n4. proposed control updates (confidence threshold, feature weighting, manual review rule)\n5. verification by comparison in pilot cohort\n\nFor fintech, include a human-impact check:\n- were users harmed with false blocks?\n- how many appeals were needed?\n- was support burden within accepted range?"
    },
    {
      "title": "Make it practical",
      "body": "I run a weekly incident-review packet for AI:\n\n```txt\nincident_count\nfalse_positive_ratio\nmanual_override_rate\nappeals_open_to_resolved_time\nimpact_by_segment\ntop root causes\n```\n\nThen we tie each trend to a product response:\n- tighten, loosen, or remove a confidence threshold,\n- change prompts/rules,\n- add model explainability fields for reviewers,\n- adjust roll-out scope temporarily."
    },
    {
      "title": "Common mistakes",
      "body": "Ignoring incidents as one-time events.\n\nChanging only model parameters without documenting operational controls.\n\nNot including support and compliance in the review loop, leading to repeated customer friction."
    }
  ],
  "answer": "AI incidents are not one-off bugs; they are pattern problems that can repeat.",
  "reasoning": "I run a weekly incident-review packet for AI:\n\n```txt\nincident_count\nfalse_positive_ratio\nmanual_override_rate\nappeals_open_to_resolved_time\nimpact_by_segment\ntop root causes\n```\n\nThen we tie each trend to a product response:\n- tighten, loosen, or remove a confidence threshold,\n- change prompts/rules,\n- add model explainability fields for reviewers,\n- adjust roll-out scope temporarily.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What data should be in the incident snapshot?",
    "Why is manual override rate a useful AI health indicator?",
    "How do you prevent the same incident from returning?",
    "What does a \"control update\" mean in a PM context?",
    "How should review cadence change after a serious false-positive event?"
  ],
  "interviewAnswer": "I treat AI fintech incidents as recurring operational learning signals. After each incident, I document decision trace, impact, and manual review outcomes, then adjust thresholds, rollout scope, and support playbooks. The goal is to reduce recurrence while preserving model value and customer trust.",
  "sourceLinks": [
    {
      "label": "AWS: AI operational monitoring",
      "url": "https://docs.aws.amazon.com/solutions/latest/operational-resilience/"
    },
    {
      "label": "Deloitte: Model monitoring and governance",
      "url": "https://www2.deloitte.com/us/en/pages/risk/solutions/model-risk-management.html"
    }
  ],
  "beginnerExplanation": "AI incidents are not one-off bugs; they are pattern problems that can repeat.\n\nFor a beginner, this looks like:\n\n```txt\nincident happens\nwhy it happened\nwhat signal changed first\nwhat control failed\nwhat changed for next model behavior\n```\n\nThis loop is central in fintech because model behavior can drift by user mix, fraud patterns, and external data shifts.",
  "example": "Scenario: your credit risk assistant incorrectly escalates too many good users on weekends.\n\nIf we fix only the dashboard chart, the issue might return.\n\nA review loop should include:\n\n1. incident snapshot (scope, customer segment, financial impact)\n2. decision trace (inputs, version, prompt/context, override path)\n3. root-cause hypothesis (data shift, prompt drift, rule change)\n4. proposed control updates (confidence threshold, feature weighting, manual review rule)\n5. verification by comparison in pilot cohort\n\nFor fintech, include a human-impact check:\n- were users harmed with false blocks?\n- how many appeals were needed?\n- was support burden within accepted range?",
  "commonMistakes": "Ignoring incidents as one-time events.\n\nChanging only model parameters without documenting operational controls.\n\nNot including support and compliance in the review loop, leading to repeated customer friction."
};
