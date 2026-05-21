import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-reconciliation-variance",
  "track": "TPM",
  "category": "Transactions & Accounting",
  "level": "Foundational",
  "question": "What reconciliation checks should a TPM require before and after fintech payouts go live?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Reconciliation is where finance, product, and engineering meet. If reconciliation variance is ignored, users may see wrong balances long after incident banners disappear.\n\nFoundation-level thinking:\n\n```txt\nsum of events\nsum of payouts\nsum of external confirmations\ndifference = variance\n```\n\nSmall variance can be normal if explained, but unexplained variance is a risk."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose a day closes with:\n- 10,000 payout requests,\n- 9,980 settled confirmations,\n- 20 pending too long,\n- 20 mismatch totals.\n\nIf variance is not investigated in a taught way, you may miss the root cause:\n- duplicate sends,\n- timing window mismatch,\n- external processor rounding,\n- retry without idempotency.\n\nYour reconciliation checks should separate:\n- expected variance sources,\n- error variance,\n- fraud/fraud-review variance."
    },
    {
      "title": "Make it practical",
      "body": "I use a pre-launch and post-launch reconciliation framework:\n\n1. **Pre-launch:** define source of truth tables and reconciliation owner.\n2. **Go-live day:** compare internal ledger, partner ledger, and settlement reports every interval.\n3. **Variance buckets:** rounding, duplication, delay, unknown.\n4. **Escalation threshold:** when to page operations.\n5. **Recovery plan:** freeze new payouts if unknown variance crosses limit.\n\nSimple control:\n\n```txt\nvariance %\n<= 0.2%: monitor\n0.2% - 1%: investigate before expansion\n> 1%: pause cohort + review root cause\n```"
    },
    {
      "title": "Common mistakes",
      "body": "Treating all variance as expected jitter.\n\nInvestigating only after month-end close.\n\nLacking owners for external reconciliation feeds."
    }
  ],
  "answer": "Reconciliation is where finance, product, and engineering meet. If reconciliation variance is ignored, users may see wrong balances long after incident banners disappear.",
  "reasoning": "I use a pre-launch and post-launch reconciliation framework:\n\n1. **Pre-launch:** define source of truth tables and reconciliation owner.\n2. **Go-live day:** compare internal ledger, partner ledger, and settlement reports every interval.\n3. **Variance buckets:** rounding, duplication, delay, unknown.\n4. **Escalation threshold:** when to page operations.\n5. **Recovery plan:** freeze new payouts if unknown variance crosses limit.\n\nSimple control:\n\n```txt\nvariance %\n<= 0.2%: monitor\n0.2% - 1%: investigate before expansion\n> 1%: pause cohort + review root cause\n```",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why do payout systems need reconciliation thresholds?",
    "What are the three most common variance buckets?",
    "What signal should trigger operations escalation?",
    "How does reconciliation ownership reduce incident duration?",
    "Why is pause logic important for unknown variance?"
  ],
  "interviewAnswer": "I require clear pre/post launch reconciliation ownership with defined variance buckets and escalation thresholds. The checks compare internal state, partner confirmations, and settlements so unexplained gaps are caught early before trust or payouts are affected.",
  "sourceLinks": [
    {
      "label": "ODFI: Transaction reconciliation basics",
      "url": "https://www.odfi.com/"
    },
    {
      "label": "Plaid: Reconciliation best practices",
      "url": "https://plaid.com/docs/"
    }
  ],
  "beginnerExplanation": "Reconciliation is where finance, product, and engineering meet. If reconciliation variance is ignored, users may see wrong balances long after incident banners disappear.\n\nFoundation-level thinking:\n\n```txt\nsum of events\nsum of payouts\nsum of external confirmations\ndifference = variance\n```\n\nSmall variance can be normal if explained, but unexplained variance is a risk.",
  "example": "Suppose a day closes with:\n- 10,000 payout requests,\n- 9,980 settled confirmations,\n- 20 pending too long,\n- 20 mismatch totals.\n\nIf variance is not investigated in a taught way, you may miss the root cause:\n- duplicate sends,\n- timing window mismatch,\n- external processor rounding,\n- retry without idempotency.\n\nYour reconciliation checks should separate:\n- expected variance sources,\n- error variance,\n- fraud/fraud-review variance.",
  "commonMistakes": "Treating all variance as expected jitter.\n\nInvestigating only after month-end close.\n\nLacking owners for external reconciliation feeds."
};
