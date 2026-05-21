import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-third-party-risk-onboarding",
  "track": "TPM",
  "category": "Vendor Governance",
  "level": "Foundational",
  "question": "How do you onboard a fintech partner API risk in a way a founder and operations team can trust?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "When a fintech depends on card providers, KYC providers, or verification engines, onboarding risk is not just a technical step. It is a governance and operational step.\n\nBeginners often think partner onboarding is “connect and monitor logs.” Better is this:\n\n```txt\neligibility\nrisk assessment\ncontrol checks\noperational readiness\nexit criteria\n```\n\nThis structure avoids expensive surprises in production."
    },
    {
      "title": "Walkthrough",
      "body": "Your product team wants to replace a verification provider.\n\nA weak approach might skip pre-flight checks and discover outages only after launch.\n\nA practical onboarding sequence:\n\n1. Define failure modes (API downtime, schema drift, latency spikes).\n2. Define legal/compliance requirements (data residency, deletion, audit).\n3. Define runbook paths when partner misbehaves.\n4. Define testing across production-like volume.\n5. Define fallback if provider fails.\n\nThis is why onboarding has a scorecard, not just a demo."
    },
    {
      "title": "Make it practical",
      "body": "Use a partner onboarding scorecard with yes/no checks:\n\n- security posture reviewed\n- service-level commitment signed\n- monitoring and alert hooks available\n- support escalation contacts confirmed\n- test environment parity\n- rollback/failover contract\n\nI also require:\n- a sample incident simulation before go-live,\n- and a 30-day observation window after launch."
    },
    {
      "title": "Common mistakes",
      "body": "Onboarding only on optimistic assumptions and not on historical behavior.\n\nNo explicit exit plan if the partner fails repeatedly.\n\nSkipping support contract details and creating silent failure windows."
    }
  ],
  "answer": "When a fintech depends on card providers, KYC providers, or verification engines, onboarding risk is not just a technical step. It is a governance and operational step.",
  "reasoning": "Use a partner onboarding scorecard with yes/no checks:\n\n- security posture reviewed\n- service-level commitment signed\n- monitoring and alert hooks available\n- support escalation contacts confirmed\n- test environment parity\n- rollback/failover contract\n\nI also require:\n- a sample incident simulation before go-live,\n- and a 30-day observation window after launch.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is partner risk governance critical for fintech trust?",
    "Which onboarding checklist items reduce production surprises the most?",
    "What is the value of a failover contract?",
    "What should happen in the first 24 hours of partner migration?",
    "How do you avoid “silent partner drift” after go-live?"
  ],
  "interviewAnswer": "I onboard fintech partners with a risk-first scorecard: compliance, security, operational readiness, and rollback options before go-live. The onboarding isn’t done at the technical connection; it is done when monitoring and escalation pathways are proven under stress.",
  "sourceLinks": [
    {
      "label": "PCI DSS: Third-party service provider requirements",
      "url": "https://www.pcisecuritystandards.org/documents/"
    },
    {
      "label": "FCA: Outsourcing and third-party risk",
      "url": "https://www.fca.org.uk/"
    }
  ],
  "beginnerExplanation": "When a fintech depends on card providers, KYC providers, or verification engines, onboarding risk is not just a technical step. It is a governance and operational step.\n\nBeginners often think partner onboarding is “connect and monitor logs.” Better is this:\n\n```txt\neligibility\nrisk assessment\ncontrol checks\noperational readiness\nexit criteria\n```\n\nThis structure avoids expensive surprises in production.",
  "example": "Your product team wants to replace a verification provider.\n\nA weak approach might skip pre-flight checks and discover outages only after launch.\n\nA practical onboarding sequence:\n\n1. Define failure modes (API downtime, schema drift, latency spikes).\n2. Define legal/compliance requirements (data residency, deletion, audit).\n3. Define runbook paths when partner misbehaves.\n4. Define testing across production-like volume.\n5. Define fallback if provider fails.\n\nThis is why onboarding has a scorecard, not just a demo.",
  "commonMistakes": "Onboarding only on optimistic assumptions and not on historical behavior.\n\nNo explicit exit plan if the partner fails repeatedly.\n\nSkipping support contract details and creating silent failure windows."
};
