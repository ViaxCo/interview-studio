import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-money-movement-impact-priority",
  "track": "TPM",
  "category": "Incident Management",
  "level": "Foundational",
  "question": "How do you define money-movement priority when multiple fintech incidents compete for attention?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Not every incident has the same financial consequence. In fintech, a minor-looking issue can matter more than a high-volume UI complaint if money movement or trust is blocked.\n\nFor beginners, a safe way to think about priority is this:\n\n```txt\nfinancial safety before usability\n\ncore money action before secondary UX\n\ncohort risk before aggregate count\n```\n\nThis keeps the team from overreacting to headline noise and underreacting to high-stakes issues.\n\nIn practice, you build a money-movement lens for each alert:\n\n- Is payment, payout, transfer, or balance behavior affected?\n- Are funds blocked, delayed, reversed, or wrong?\n- Which customer segment is affected and what is their dependency on this action?\n- Could this create regulatory, reputational, or liquidity risk?\n- What workaround can reduce harm in the next 30 minutes?"
    },
    {
      "title": "Walkthrough",
      "body": "Imagine two incidents appear at the same time:\n\n- Incident 1: 2 enterprise payroll customers can’t initiate card-to-bank payouts.\n- Incident 2: 20 customers report an incorrect label on transaction analytics.\n\nA beginner mistake is picking Incident 2 because of volume. The better decision starts with business consequence.\n\nFor Incident 1, even with fewer users:\n\n- Payroll cash-out is blocked.\n- Employers miss payroll cycles.\n- Trust and legal exposure increase quickly.\n\nIncident 2 is still real and should be fixed, but it is usually lower priority because money action still works.\n\nUse a priority scorecard:\n\n```txt\n1) Money path broken? (Payouts, transfer, balance change, card present)\n2) User segment sensitivity (high-value, time-critical, regulated cohort)\n3) Compliance/risk implications (AML/KYC/charge concerns)\n4) Recovery window available (can be worked safely with workaround)\n5) External exposure (customer-facing trust impact)\n```\n\nWhen you score these, Incident 1 gets top response urgency even with lower ticket count."
    },
    {
      "title": "Make it practical",
      "body": "I keep a short triage template so everyone classifies incidents in under 5 minutes:\n\n- impacted_action: transfer / payout / settlement / auth / non-financial\n- financial_risk: none / medium / high / critical\n- user_scope: single, pilot cohort, many users\n- compliance_signal: none / watchlist / regulator-facing\n- workaround_exists: yes / partial / no\n- recommended_response: monitor, workaround, freeze, rollback, investigate\n\nThen the team uses a shared output:\n\n1. **Who is blocked?** (owner + impacted money flow)\n2. **What is first containment?** (pause retries, disable new transactions, etc.)\n3. **What is customer message?** (what we know, ETA of update)\n4. **What is the recovery path?** (investigation, fix, verification, reopen)\n\nThis template helps new TPMs stay calm and consistent."
    },
    {
      "title": "Common mistakes",
      "body": "A common mistake is ranking incidents only by number of reports.\n\nAnother is treating all fintech money workflows the same way. “Payout stuck” and “analytics typo” require different urgency and communication.\n\nThe third mistake is deciding only after engineer deep-dive. Prioritization should be a quick business-risk judgment first, not a postmortem."
    }
  ],
  "answer": "Not every incident has the same financial consequence. In fintech, a minor-looking issue can matter more than a high-volume UI complaint if money movement or trust is blocked.",
  "reasoning": "I keep a short triage template so everyone classifies incidents in under 5 minutes:\n\n- impacted_action: transfer / payout / settlement / auth / non-financial\n- financial_risk: none / medium / high / critical\n- user_scope: single, pilot cohort, many users\n- compliance_signal: none / watchlist / regulator-facing\n- workaround_exists: yes / partial / no\n- recommended_response: monitor, workaround, freeze, rollback, investigate\n\nThen the team uses a shared output:\n\n1. **Who is blocked?** (owner + impacted money flow)\n2. **What is first containment?** (pause retries, disable new transactions, etc.)\n3. **What is customer message?** (what we know, ETA of update)\n4. **What is the recovery path?** (investigation, fix, verification, reopen)\n\nThis template helps new TPMs stay calm and consistent.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What two factors matter more than ticket count in fintech prioritization?",
    "What makes a money-path incident “critical” even with low user volume?",
    "In under 5 minutes, what should your triage output include?",
    "Why is a workaround decision part of incident priority?",
    "What is the danger of leaving money-path incidents in a shared queue?"
  ],
  "interviewAnswer": "I prioritize fintech incidents by business and financial impact first, then scale. I score money-path impact, user criticality, compliance exposure, and workaround availability before choosing response actions. A low-volume payout blocker is usually higher priority than high-volume cosmetic issues, because blocked payments affect trust, revenue, and compliance risk directly.",
  "sourceLinks": [
    {
      "label": "AWS: Prioritization in incident response",
      "url": "https://aws.amazon.com/blogs/mt/common-steps-for-effective-incident-response/"
    },
    {
      "label": "Finextra: Payment system outage response considerations",
      "url": "https://www.finextra.com/blogposting/23158/payment-system-outage-management-best-practices"
    }
  ],
  "beginnerExplanation": "Not every incident has the same financial consequence. In fintech, a minor-looking issue can matter more than a high-volume UI complaint if money movement or trust is blocked.\n\nFor beginners, a safe way to think about priority is this:\n\n```txt\nfinancial safety before usability\n\ncore money action before secondary UX\n\ncohort risk before aggregate count\n```\n\nThis keeps the team from overreacting to headline noise and underreacting to high-stakes issues.\n\nIn practice, you build a money-movement lens for each alert:\n\n- Is payment, payout, transfer, or balance behavior affected?\n- Are funds blocked, delayed, reversed, or wrong?\n- Which customer segment is affected and what is their dependency on this action?\n- Could this create regulatory, reputational, or liquidity risk?\n- What workaround can reduce harm in the next 30 minutes?",
  "example": "Imagine two incidents appear at the same time:\n\n- Incident 1: 2 enterprise payroll customers can’t initiate card-to-bank payouts.\n- Incident 2: 20 customers report an incorrect label on transaction analytics.\n\nA beginner mistake is picking Incident 2 because of volume. The better decision starts with business consequence.\n\nFor Incident 1, even with fewer users:\n\n- Payroll cash-out is blocked.\n- Employers miss payroll cycles.\n- Trust and legal exposure increase quickly.\n\nIncident 2 is still real and should be fixed, but it is usually lower priority because money action still works.\n\nUse a priority scorecard:\n\n```txt\n1) Money path broken? (Payouts, transfer, balance change, card present)\n2) User segment sensitivity (high-value, time-critical, regulated cohort)\n3) Compliance/risk implications (AML/KYC/charge concerns)\n4) Recovery window available (can be worked safely with workaround)\n5) External exposure (customer-facing trust impact)\n```\n\nWhen you score these, Incident 1 gets top response urgency even with lower ticket count.",
  "commonMistakes": "A common mistake is ranking incidents only by number of reports.\n\nAnother is treating all fintech money workflows the same way. “Payout stuck” and “analytics typo” require different urgency and communication.\n\nThe third mistake is deciding only after engineer deep-dive. Prioritization should be a quick business-risk judgment first, not a postmortem."
};
