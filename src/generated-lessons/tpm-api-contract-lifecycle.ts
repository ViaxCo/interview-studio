import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-api-contract-lifecycle",
  "track": "TPM",
  "category": "API & Partner Integration",
  "level": "Foundational",
  "question": "How should a TPM define the lifecycle of a partner API contract in a fintech product?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "An API contract is not a static document. It is a shared promise between teams.\n\nBeginners often treat contract updates as documentation tasks; TPMs must treat them as product changes with risk.\n\nUse this sequence:\n\n```txt\ndefine contract\npublish change\nallow transition\ndeprecate safely\nremove intentionally\n```\n\nEvery contract change should have a visible consumer impact plan."
    },
    {
      "title": "Walkthrough",
      "body": "Assume payout status payload is changing from `status_code` to `status_group` and `failure_reason`.\n\nIf the update goes directly live:\n- some partners break on parsing\n- troubleshooting becomes support-heavy\n- reconciliation metrics degrade.\n\nFoundation approach:\n1. announce migration window,\n2. keep old and new fields during transition,\n3. provide sample payloads for both,\n4. define sunset date,\n5. monitor partner error spikes.\n\nThis gives business and operations a controlled migration path."
    },
    {
      "title": "Make it practical",
      "body": "I track API contracts with a lifecycle sheet:\n\n- change owner\n- fields changing\n- compatibility type (additive vs breaking)\n- announcement date\n- migration date\n- partner readiness checks\n- rollback path\n\nFor breaking changes, require:\n- sandbox test window,\n- partner signoff,\n- and incident playbook update."
    },
    {
      "title": "Common mistakes",
      "body": "Assuming no one notices semantic field changes.\n\nSkipping backward compatibility for one release cycle.\n\nLacking deprecation communication and making support handle silent failures."
    }
  ],
  "answer": "An API contract is not a static document. It is a shared promise between teams.",
  "reasoning": "I track API contracts with a lifecycle sheet:\n\n- change owner\n- fields changing\n- compatibility type (additive vs breaking)\n- announcement date\n- migration date\n- partner readiness checks\n- rollback path\n\nFor breaking changes, require:\n- sandbox test window,\n- partner signoff,\n- and incident playbook update.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What is a breaking API change?",
    "How do you design transition for partner stability?",
    "What must be in an API migration plan?",
    "Why is partner signoff important?",
    "What should a deprecation path include?"
  ],
  "interviewAnswer": "I define API contract lifecycle as compatibility-aware release work: announce, migrate, monitor, and retire with controlled overlap periods. Breaking changes are treated as release risks with partner dependencies and support impact, not just schema edits.",
  "sourceLinks": [
    {
      "label": "OpenAPI Initiative",
      "url": "https://www.openapis.org/"
    },
    {
      "label": "Stripe: API lifecycle guidance",
      "url": "https://stripe.com/docs/webhooks"
    }
  ],
  "beginnerExplanation": "An API contract is not a static document. It is a shared promise between teams.\n\nBeginners often treat contract updates as documentation tasks; TPMs must treat them as product changes with risk.\n\nUse this sequence:\n\n```txt\ndefine contract\npublish change\nallow transition\ndeprecate safely\nremove intentionally\n```\n\nEvery contract change should have a visible consumer impact plan.",
  "example": "Assume payout status payload is changing from `status_code` to `status_group` and `failure_reason`.\n\nIf the update goes directly live:\n- some partners break on parsing\n- troubleshooting becomes support-heavy\n- reconciliation metrics degrade.\n\nFoundation approach:\n1. announce migration window,\n2. keep old and new fields during transition,\n3. provide sample payloads for both,\n4. define sunset date,\n5. monitor partner error spikes.\n\nThis gives business and operations a controlled migration path.",
  "commonMistakes": "Assuming no one notices semantic field changes.\n\nSkipping backward compatibility for one release cycle.\n\nLacking deprecation communication and making support handle silent failures."
};
