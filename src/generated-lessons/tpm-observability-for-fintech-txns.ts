import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-observability-for-fintech-txns",
  "track": "TPM",
  "category": "Monitoring & Ops",
  "level": "Foundational",
  "question": "What observability should you insist on before improving a fintech transaction flow?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Without good observability, TPMs can only react to headlines. With good observability, you can predict issues before users feel pain.\n\nFor fintech transactions, key signals are not just latency and error count:\n\n```txt\nbusiness success state (completed, held, failed, pending)\nfinancial risk state (reversal, retry, decline)\ntiming behavior (spikes, stale queues)\ncustomer impact pattern (segment and geography)\n```\n\nThe point is to connect user experience to operational behavior."
    },
    {
      "title": "Walkthrough",
      "body": "A transfer flow fails for some users with no obvious error spikes.\n\nIf logs only track HTTP status, you may miss:\n- silent retries causing duplicate attempts,\n- partner callback lag making status appear wrong,\n- queue backlog making completion slow.\n\nStart by defining the minimum transaction observability:\n\n- end-to-end latency percentiles,\n- status transition counts (pending/complete/failed/unknown),\n- partner callback delay and failure rates,\n- manual override rate,\n- reconciliation exceptions.\n\nThis gives you a baseline to detect not only failure, but *degradation*."
    },
    {
      "title": "Make it practical",
      "body": "Create a transaction health dashboard with:\n\n1. **Functional gauges:** completion rate by feature.\n2. **Risk gauges:** hold/review/reject split and reason tags.\n3. **Reliability gauges:** retry count, queue delay, webhook delay.\n4. **Support gauges:** related support ticket ratio per 1,000 transactions.\n\nFor each gauge define:\n- alert threshold,\n- alert owner,\n- and action if breached.\n\nI write small interpretation notes next to each alert:\n\n```txt\nWebhook delay > 5m means upstream integration degradation; check partner status and queue backlog.\nUnknown status increase means monitoring gap between systems.\n```"
    },
    {
      "title": "Common mistakes",
      "body": "Beginners often over-collect metrics and under-interpret thresholds.\n\nAnother is having too many red alerts with no action owner.\n\nThird is not tagging metrics by segment; premium users may be affected differently from long-tail users."
    }
  ],
  "answer": "Without good observability, TPMs can only react to headlines. With good observability, you can predict issues before users feel pain.",
  "reasoning": "Create a transaction health dashboard with:\n\n1. **Functional gauges:** completion rate by feature.\n2. **Risk gauges:** hold/review/reject split and reason tags.\n3. **Reliability gauges:** retry count, queue delay, webhook delay.\n4. **Support gauges:** related support ticket ratio per 1,000 transactions.\n\nFor each gauge define:\n- alert threshold,\n- alert owner,\n- and action if breached.\n\nI write small interpretation notes next to each alert:\n\n```txt\nWebhook delay > 5m means upstream integration degradation; check partner status and queue backlog.\nUnknown status increase means monitoring gap between systems.\n```",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is transaction status distribution as important as error rate?",
    "What is the first thing you inspect if completion drops but error rate is normal?",
    "Why do queue depth and callback delay matter in fintech?",
    "How should alerts be designed to force action?",
    "What owner model keeps the team from ignoring observability?"
  ],
  "interviewAnswer": "I define a lean transaction observability set before launch: status transitions, retry behavior, callback delay, queue health, and support correlation. I then set clear thresholds, owners, and runbook actions so we can move from “something is wrong” to “who to fix and what first.”",
  "sourceLinks": [
    {
      "label": "New Relic: Incident and transaction observability",
      "url": "https://newrelic.com/learning/new-relic-experience/transaction-monitoring"
    },
    {
      "label": "Google: Distributed tracing guide",
      "url": "https://cloud.google.com/stackdriver/docs/stackdriver-framework"
    }
  ],
  "beginnerExplanation": "Without good observability, TPMs can only react to headlines. With good observability, you can predict issues before users feel pain.\n\nFor fintech transactions, key signals are not just latency and error count:\n\n```txt\nbusiness success state (completed, held, failed, pending)\nfinancial risk state (reversal, retry, decline)\ntiming behavior (spikes, stale queues)\ncustomer impact pattern (segment and geography)\n```\n\nThe point is to connect user experience to operational behavior.",
  "example": "A transfer flow fails for some users with no obvious error spikes.\n\nIf logs only track HTTP status, you may miss:\n- silent retries causing duplicate attempts,\n- partner callback lag making status appear wrong,\n- queue backlog making completion slow.\n\nStart by defining the minimum transaction observability:\n\n- end-to-end latency percentiles,\n- status transition counts (pending/complete/failed/unknown),\n- partner callback delay and failure rates,\n- manual override rate,\n- reconciliation exceptions.\n\nThis gives you a baseline to detect not only failure, but *degradation*.",
  "commonMistakes": "Beginners often over-collect metrics and under-interpret thresholds.\n\nAnother is having too many red alerts with no action owner.\n\nThird is not tagging metrics by segment; premium users may be affected differently from long-tail users."
};
