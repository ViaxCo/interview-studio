import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-release-readiness-checklist",
  "track": "TPM",
  "category": "Release & Rollout",
  "level": "Foundational",
  "question": "What should be on a technical product release readiness checklist for fintech?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "A release checklist turns “we are done” into “we are ready.”\n\nBeginners often think readiness is only QA sign-off. In fintech, release readiness also includes operations, support, finance, security, and customer communication readiness.\n\nThink of readiness as five lanes:\n\n```txt\nfunctional correctness\n\nobservability and rollback\n\noperational runbooks\n\nsupport visibility\n\ncommunication and success criteria\n```\n\nIf one lane is missing, launch risk rises quickly."
    },
    {
      "title": "Walkthrough",
      "body": "Imagine adding a new scheduled-transfer guardrail.\n\nA weak checklist checks only unit tests and basic staging flow.\n\nA strong checklist asks:\n\n- What happens to balances on timeout?\n- Are retry and idempotency behaviors tested in staging and prod-like data?\n- Can support identify failing transfers by id?\n- Can an engineer pause the feature in minutes?\n- What metrics will trigger an immediate rollback?\n- How do we notify affected users and support for first failed transfers?\n\nA fintech release often needs explicit preconditions around reconciliation and legal review, especially when payout behavior changes."
    },
    {
      "title": "Make it practical",
      "body": "My checklist has owners and pass/fail criteria per lane:\n\n```txt\n1) Product behavior\n- acceptance criteria executed\n- edge cases tested\n- migration and backward compatibility considered\n\n2) Engineering behavior\n- idempotent behavior verified\n- feature flags configured\n- rollback path tested\n\n3) Data and reconciliation\n- ledger and status consistency checked\n- monitoring query templates prepared\n- reconciliation reconciliation tasks run successfully in staging\n\n4) Support and operations\n- internal runbook exists\n- on-call notified\n- escalation channels tested\n\n5) Commercial and compliance\n- legal/compliance check if claim language changed\n- user-facing wording reviewed\n- partner dependencies verified\n```\n\nThis prevents late discovery that the team can not support its own launch."
    },
    {
      "title": "Common mistakes",
      "body": "A common mistake is checking only engineering tasks and leaving support blind.\n\nAnother is postponing reconciliation checks to post-launch, hoping anomalies are minimal. In fintech, reconciliation mismatches are often the first sign of a hidden release gap.\n\nA third mistake is skipping rollback drills. If rollback requires ad-hoc instructions during incident, it is often too late."
    }
  ],
  "answer": "A release checklist turns “we are done” into “we are ready.”",
  "reasoning": "My checklist has owners and pass/fail criteria per lane:\n\n```txt\n1) Product behavior\n- acceptance criteria executed\n- edge cases tested\n- migration and backward compatibility considered\n\n2) Engineering behavior\n- idempotent behavior verified\n- feature flags configured\n- rollback path tested\n\n3) Data and reconciliation\n- ledger and status consistency checked\n- monitoring query templates prepared\n- reconciliation reconciliation tasks run successfully in staging\n\n4) Support and operations\n- internal runbook exists\n- on-call notified\n- escalation channels tested\n\n5) Commercial and compliance\n- legal/compliance check if claim language changed\n- user-facing wording reviewed\n- partner dependencies verified\n```\n\nThis prevents late discovery that the team can not support its own launch.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What lanes should a fintech release checklist include?",
    "Why is rollback tested before launch?",
    "Why does readiness require support and operations sign-off?",
    "What reconciliation checks are needed before payments changes?",
    "How would you stop a launch if readiness fails?"
  ],
  "interviewAnswer": "I would use a release readiness checklist with explicit owners across product, engineering, data, support, and compliance. It should include behavior validation, idempotency and retry checks, reconciliation sanity checks, operational runbooks, alert thresholds, and rollback readiness. If any gate is unsafe, we pause and do not launch.",
  "sourceLinks": [
    {
      "label": "Google SRE: Release engineering",
      "url": "https://sre.google/sre-book/table-of-contents/#chapter-6-release-engineering"
    },
    {
      "label": "Atlassian: Release checklist",
      "url": "https://www.atlassian.com/software/jira/features/release-management"
    }
  ],
  "beginnerExplanation": "A release checklist turns “we are done” into “we are ready.”\n\nBeginners often think readiness is only QA sign-off. In fintech, release readiness also includes operations, support, finance, security, and customer communication readiness.\n\nThink of readiness as five lanes:\n\n```txt\nfunctional correctness\n\nobservability and rollback\n\noperational runbooks\n\nsupport visibility\n\ncommunication and success criteria\n```\n\nIf one lane is missing, launch risk rises quickly.",
  "example": "Imagine adding a new scheduled-transfer guardrail.\n\nA weak checklist checks only unit tests and basic staging flow.\n\nA strong checklist asks:\n\n- What happens to balances on timeout?\n- Are retry and idempotency behaviors tested in staging and prod-like data?\n- Can support identify failing transfers by id?\n- Can an engineer pause the feature in minutes?\n- What metrics will trigger an immediate rollback?\n- How do we notify affected users and support for first failed transfers?\n\nA fintech release often needs explicit preconditions around reconciliation and legal review, especially when payout behavior changes.",
  "commonMistakes": "A common mistake is checking only engineering tasks and leaving support blind.\n\nAnother is postponing reconciliation checks to post-launch, hoping anomalies are minimal. In fintech, reconciliation mismatches are often the first sign of a hidden release gap.\n\nA third mistake is skipping rollback drills. If rollback requires ad-hoc instructions during incident, it is often too late."
};
