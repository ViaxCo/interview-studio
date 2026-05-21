import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-slo-for-money-movements",
  "track": "TPM",
  "category": "Monitoring & Ops",
  "level": "Foundational",
  "question": "How do you define SLIs/SLOs for money movement features versus non-financial features?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Not all features deserve the same strictness. A money transfer that is delayed has different risk than a delayed transaction tag in analytics.\n\nAt foundation level, define:\n\n```txt\nSLI: what we measure\nSLO: target reliability bar\nerror budget: tolerated failure before urgent action\n```\n\nFor fintech, I usually separate financial-path SLIs from support/surface SLIs."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose you run two functions:\n- `transfer.create` (money moves)\n- `summary.export` (reporting)\n\nIf both share one SLO, teams might hide transfer reliability problems by letting low-risk reporting behavior consume budget.\n\nDefine separate SLIs:\n\n- money movement completion rate\n- hold/reversal accuracy\n- settlement latency\n- support tickets per transaction\n\nAnd define less critical SLIs for:\n\n- report generation reliability\n- activity feed rendering speed\n\nThis split creates clearer tradeoffs when incidents happen."
    },
    {
      "title": "Make it practical",
      "body": "A practical fintech SLO split:\n\n```txt\nSLO-1 (money movement):\n  availability >= 99.9% by successful completions\n  p95 completion <= 45s\n  failed/held transactions <= 0.5%\n\nSLO-2 (non-financial UX):\n  dashboard chart load within target latency\n  status page refresh reliability\n```\n\nThen define what happens when SLO-1 breaches:\n- trigger dedicated incident channel,\n- notify finance and leadership,\n- pause new non-essential releases if needed.\n\nKeep the budget visible so teams can see how close we are to urgent recovery."
    },
    {
      "title": "Common mistakes",
      "body": "Treating all product pages as equally critical.\n\nUsing a single SLO that hides high-impact financial failures in aggregate stats.\n\nNot translating SLO breach into action. A number without response thresholds is just decoration."
    }
  ],
  "answer": "Not all features deserve the same strictness. A money transfer that is delayed has different risk than a delayed transaction tag in analytics.",
  "reasoning": "A practical fintech SLO split:\n\n```txt\nSLO-1 (money movement):\n  availability >= 99.9% by successful completions\n  p95 completion <= 45s\n  failed/held transactions <= 0.5%\n\nSLO-2 (non-financial UX):\n  dashboard chart load within target latency\n  status page refresh reliability\n```\n\nThen define what happens when SLO-1 breaches:\n- trigger dedicated incident channel,\n- notify finance and leadership,\n- pause new non-essential releases if needed.\n\nKeep the budget visible so teams can see how close we are to urgent recovery.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why should money movement have stricter SLIs than non-financial flows?",
    "What happens if reporting failure hides transfer risk?",
    "What two fields make an SLO useful in decisions?",
    "What is the first response step on SLO breach for transfers?",
    "How does error budget support product tradeoffs?"
  ],
  "interviewAnswer": "I define separate SLOs for money movement and non-financial flows. Money-critical paths get stricter availability and latency targets with explicit breach owners. This keeps the team from trading reporting polish for transfer safety and forces immediate action when core financial reliability drops.",
  "sourceLinks": [
    {
      "label": "Google: SRE Workbook on SLIs and SLOs",
      "url": "https://sre.google/sre-book/part-iii/"
    },
    {
      "label": "AWS: Best practices for operational excellence",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/wat-operational-excellence.html"
    }
  ],
  "beginnerExplanation": "Not all features deserve the same strictness. A money transfer that is delayed has different risk than a delayed transaction tag in analytics.\n\nAt foundation level, define:\n\n```txt\nSLI: what we measure\nSLO: target reliability bar\nerror budget: tolerated failure before urgent action\n```\n\nFor fintech, I usually separate financial-path SLIs from support/surface SLIs.",
  "example": "Suppose you run two functions:\n- `transfer.create` (money moves)\n- `summary.export` (reporting)\n\nIf both share one SLO, teams might hide transfer reliability problems by letting low-risk reporting behavior consume budget.\n\nDefine separate SLIs:\n\n- money movement completion rate\n- hold/reversal accuracy\n- settlement latency\n- support tickets per transaction\n\nAnd define less critical SLIs for:\n\n- report generation reliability\n- activity feed rendering speed\n\nThis split creates clearer tradeoffs when incidents happen.",
  "commonMistakes": "Treating all product pages as equally critical.\n\nUsing a single SLO that hides high-impact financial failures in aggregate stats.\n\nNot translating SLO breach into action. A number without response thresholds is just decoration."
};
