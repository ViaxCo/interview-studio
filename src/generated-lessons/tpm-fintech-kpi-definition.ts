import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-fintech-kpi-definition",
  "track": "TPM",
  "category": "Metrics & Outcomes",
  "level": "Foundational",
  "question": "How do you design KPIs for a fintech product before shipping a new feature?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Beginners often confuse “what to measure” with “what to optimize.”\n\nIn fintech, many teams track everything and end up making poor decisions because they cannot tell if outcomes are healthy. Start with a clean chain:\n\n```txt\nobjective\nbehavior you want users to do\nsuccess metric that proves behavior\nrisk guardrail that prevents harm\n```\n\nWithout this chain, teams optimize the wrong metric and accidentally increase support load, abuse, or complaint rates."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose you’re adding scheduled international transfers.\n\nA weak KPI set might include only:\n- number of transfer attempts\n- page impressions\n\nThose can rise while money success worsens.\n\nA stronger set for fintech might be:\n- transfer schedule completion rate\n- first-time success rate\n- failed payout due to compliance checks\n- support tickets for transfer delays\n- reconciliation error rate\n- customer trust score or churn in affected cohort\n\nPairing growth and risk metrics catches imbalance:\n\n```txt\ngood adoption + poor reliability = fake win\n```\n\nIf users schedule more but fail more, you found a false positive in success."
    },
    {
      "title": "Make it practical",
      "body": "I use four KPI buckets before launch:\n\n1. **Adoption:** what adoption target indicates users are trying the feature?\n2. **Reliability:** is the system delivering expected financial outcomes?\n3. **Trust and risk:** are users blocked, confused, or unsupported?\n4. **Efficiency:** are operations and support still manageable?\n\nFor each bucket, define:\n\n- metric name\n- calculation rule\n- baseline\n- target\n- safety threshold that triggers pause/review\n\nThen decide in advance what happens if the safety threshold breaks."
    },
    {
      "title": "Common mistakes",
      "body": "One common mistake is using conversion-only KPIs and ignoring harm (chargeback, disputes, reconciliation errors).\n\nAnother is not setting baseline values, making percentage changes impossible to interpret.\n\nA third is adding too many KPIs and avoiding decision clarity. Fewer, clearer metrics are better."
    }
  ],
  "answer": "Beginners often confuse “what to measure” with “what to optimize.”",
  "reasoning": "I use four KPI buckets before launch:\n\n1. **Adoption:** what adoption target indicates users are trying the feature?\n2. **Reliability:** is the system delivering expected financial outcomes?\n3. **Trust and risk:** are users blocked, confused, or unsupported?\n4. **Efficiency:** are operations and support still manageable?\n\nFor each bucket, define:\n\n- metric name\n- calculation rule\n- baseline\n- target\n- safety threshold that triggers pause/review\n\nThen decide in advance what happens if the safety threshold breaks.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What is the difference between a behavior metric and a health metric?",
    "How do you balance growth and risk metrics for fintech launches?",
    "Why does a safety threshold need explicit fallback actions?",
    "Which metric would you inspect first for transfer flow reliability?",
    "What is a leading sign that a feature is “successful but dangerous”?"
  ],
  "interviewAnswer": "I define KPIs around business behavior and safety together: adoption, reliability, risk, and operations. I set baselines, targets, and explicit thresholds before launch, and I define freeze conditions if risk metrics cross limits. A KPI set is useful only when it tells us what to do, not just what is happening.",
  "sourceLinks": [
    {
      "label": "Amplitude: Product metrics framework",
      "url": "https://amplitude.com/blog/metrics-framework"
    },
    {
      "label": "Reforge: North Star and supporting metrics",
      "url": "https://www.reforge.com/"
    }
  ],
  "beginnerExplanation": "Beginners often confuse “what to measure” with “what to optimize.”\n\nIn fintech, many teams track everything and end up making poor decisions because they cannot tell if outcomes are healthy. Start with a clean chain:\n\n```txt\nobjective\nbehavior you want users to do\nsuccess metric that proves behavior\nrisk guardrail that prevents harm\n```\n\nWithout this chain, teams optimize the wrong metric and accidentally increase support load, abuse, or complaint rates.",
  "example": "Suppose you’re adding scheduled international transfers.\n\nA weak KPI set might include only:\n- number of transfer attempts\n- page impressions\n\nThose can rise while money success worsens.\n\nA stronger set for fintech might be:\n- transfer schedule completion rate\n- first-time success rate\n- failed payout due to compliance checks\n- support tickets for transfer delays\n- reconciliation error rate\n- customer trust score or churn in affected cohort\n\nPairing growth and risk metrics catches imbalance:\n\n```txt\ngood adoption + poor reliability = fake win\n```\n\nIf users schedule more but fail more, you found a false positive in success.",
  "commonMistakes": "One common mistake is using conversion-only KPIs and ignoring harm (chargeback, disputes, reconciliation errors).\n\nAnother is not setting baseline values, making percentage changes impossible to interpret.\n\nA third is adding too many KPIs and avoiding decision clarity. Fewer, clearer metrics are better."
};
