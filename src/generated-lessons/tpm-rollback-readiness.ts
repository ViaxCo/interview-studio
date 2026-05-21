import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-rollback-readiness",
  "track": "TPM",
  "category": "Product Operations",
  "level": "Foundational",
  "question": "What does rollback readiness look like for a fintech feature rollout?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Rollback readiness is not “if something goes wrong, we’ll figure it out.” It means decisions were pre-made so action is immediate.\n\nIn fintech, rollback matters because some mistakes become customer trust incidents within minutes.\n\nTeach yourself this split:\n\n```txt\ndetect\ndecide\ndisable\nstabilize\nreconcile\n```\n\nIf rollback takes too long, you lose both users and confidence."
    },
    {
      "title": "Walkthrough",
      "body": "Suppose a new payout risk setting goes out to 25% of users and support complaints triple.\n\nIf no rollback plan exists:\n- you debate ownership,\n- you inspect logs for 20 minutes,\n- money movement impact continues rising.\n\nWith readiness plan:\n\n- feature flag exists for instant disable,\n- decision owner is known,\n- success/failure thresholds are pre-defined,\n- downstream reconciliation and support messaging are prepared.\n\nThe team can stop exposure first, then investigate deeply."
    },
    {
      "title": "Make it practical",
      "body": "A rollback readiness checklist:\n\n- **What changed:** API, model, workflow, or config.\n- **What is the kill switch:** feature flag or config rollback command.\n- **Who approves disable:** product lead + engineering + on-call.\n- **What data is preserved:** event logs, audit entries, and user impact snapshot.\n- **How users are informed:** status and support updates.\n\nAlso set rollback conditions:\n- conversion drop beyond threshold,\n- support ticket jump > defined limit,\n- unexpected financial error spike."
    },
    {
      "title": "Common mistakes",
      "body": "Rolling back only UI and leaving backend logic active.\n\nNo pre-agreed conditions, causing debate during crisis.\n\nForgetting data reconciliation after rollback and losing traceability."
    }
  ],
  "answer": "Rollback readiness is not “if something goes wrong, we’ll figure it out.” It means decisions were pre-made so action is immediate.",
  "reasoning": "A rollback readiness checklist:\n\n- **What changed:** API, model, workflow, or config.\n- **What is the kill switch:** feature flag or config rollback command.\n- **Who approves disable:** product lead + engineering + on-call.\n- **What data is preserved:** event logs, audit entries, and user impact snapshot.\n- **How users are informed:** status and support updates.\n\nAlso set rollback conditions:\n- conversion drop beyond threshold,\n- support ticket jump > defined limit,\n- unexpected financial error spike.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What two parts must exist before any large fintech rollout?",
    "Why is a kill switch insufficient without owner mapping?",
    "What are the financial risks of delayed rollback?",
    "What rollback evidence should be preserved?",
    "What is the difference between rollback and temporary mitigation?"
  ],
  "interviewAnswer": "I treat rollback readiness as part of release design: predefined trigger thresholds, approved owners, immediate disable methods, and a reconciliation path. That lets us minimize user impact and restore trust quickly while still allowing investigation to continue.",
  "sourceLinks": [
    {
      "label": "Atlassian: Incident rollback practices",
      "url": "https://www.atlassian.com/learn/atlassian-team-playbook/rollback-plan"
    },
    {
      "label": "Microsoft: Feature flag best practices",
      "url": "https://learn.microsoft.com/azure/devops/pipelines/release/what-is-a-release?wt.mc_id=DX-MVP-5003861"
    }
  ],
  "beginnerExplanation": "Rollback readiness is not “if something goes wrong, we’ll figure it out.” It means decisions were pre-made so action is immediate.\n\nIn fintech, rollback matters because some mistakes become customer trust incidents within minutes.\n\nTeach yourself this split:\n\n```txt\ndetect\ndecide\ndisable\nstabilize\nreconcile\n```\n\nIf rollback takes too long, you lose both users and confidence.",
  "example": "Suppose a new payout risk setting goes out to 25% of users and support complaints triple.\n\nIf no rollback plan exists:\n- you debate ownership,\n- you inspect logs for 20 minutes,\n- money movement impact continues rising.\n\nWith readiness plan:\n\n- feature flag exists for instant disable,\n- decision owner is known,\n- success/failure thresholds are pre-defined,\n- downstream reconciliation and support messaging are prepared.\n\nThe team can stop exposure first, then investigate deeply.",
  "commonMistakes": "Rolling back only UI and leaving backend logic active.\n\nNo pre-agreed conditions, causing debate during crisis.\n\nForgetting data reconciliation after rollback and losing traceability."
};
