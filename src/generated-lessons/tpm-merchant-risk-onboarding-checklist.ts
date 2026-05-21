import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-merchant-risk-onboarding-checklist",
  "track": "TPM",
  "category": "Product Strategy",
  "level": "Foundational",
  "question": "What should be in a merchant risk onboarding checklist for fintech marketplace products?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Merchant onboarding in fintech is not just a setup flow; it is a risk gate.\n\nFor beginners, think like this:\n\n```txt\nidentity\nbusiness legitimacy\nactivity pattern\nongoing monitoring\n```\n\nWithout a checklist, risk checks become ad-hoc and support escalates faster."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose onboarding allows merchants from multiple jurisdictions and industry types.\n\nAn onboarding checklist should validate at least:\n- business registration,\n- beneficial owner clarity,\n- banking/settlement details,\n- transaction pattern expectations,\n- and abuse checks.\n\nThe checklist helps reduce bad actors while not slowing legitimate merchants more than needed."
    },
    {
      "title": "Make it practical",
      "body": "Create a staged checklist:\n\n1. static checks: identity and document completeness,\n2. dynamic checks: sanctions list and exposure signals,\n3. operational checks: settlement test transaction and dispute route,\n4. policy checks: accepted merchant types and exclusions,\n5. periodic reviews: recurring re-evaluation cadence.\n\nPair each item with owner and expected data source."
    },
    {
      "title": "Common mistakes",
      "body": "Only checking once and never rechecking risk profile.\n\nBlocking all merchants with one rigid rule instead of risk tiers.\n\nIgnoring operational readiness after onboarding (who handles disputes, who handles chargebacks)."
    }
  ],
  "answer": "Merchant onboarding in fintech is not just a setup flow; it is a risk gate.",
  "reasoning": "Create a staged checklist:\n\n1. static checks: identity and document completeness,\n2. dynamic checks: sanctions list and exposure signals,\n3. operational checks: settlement test transaction and dispute route,\n4. policy checks: accepted merchant types and exclusions,\n5. periodic reviews: recurring re-evaluation cadence.\n\nPair each item with owner and expected data source.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What are the core components of merchant risk onboarding?",
    "Why must merchant risk checks be periodic?",
    "How does a staged checklist improve speed and safety?",
    "What ownership is needed after onboarding completion?",
    "What does “re-check” prevent?"
  ],
  "interviewAnswer": "I set a practical merchant onboarding checklist across identity, activity, and operations, with explicit owners and periodic reviews. The checklist prevents both fraud exposure and unnecessary onboarding friction by replacing ad-hoc decisions with a structured risk framework.",
  "sourceLinks": [
    {
      "label": "Stripe: Marketplace risk best practices",
      "url": "https://stripe.com/docs/radar"
    },
    {
      "label": "Acquiring.com: Merchant due diligence",
      "url": "https://www.acquiring.com/"
    }
  ],
  "beginnerExplanation": "Merchant onboarding in fintech is not just a setup flow; it is a risk gate.\n\nFor beginners, think like this:\n\n```txt\nidentity\nbusiness legitimacy\nactivity pattern\nongoing monitoring\n```\n\nWithout a checklist, risk checks become ad-hoc and support escalates faster.",
  "example": "Suppose onboarding allows merchants from multiple jurisdictions and industry types.\n\nAn onboarding checklist should validate at least:\n- business registration,\n- beneficial owner clarity,\n- banking/settlement details,\n- transaction pattern expectations,\n- and abuse checks.\n\nThe checklist helps reduce bad actors while not slowing legitimate merchants more than needed.",
  "commonMistakes": "Only checking once and never rechecking risk profile.\n\nBlocking all merchants with one rigid rule instead of risk tiers.\n\nIgnoring operational readiness after onboarding (who handles disputes, who handles chargebacks)."
};
