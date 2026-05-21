import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-release-kickoff-health",
  "track": "TPM",
  "category": "Product Operations",
  "level": "Foundational",
  "question": "What should a TPM check before kickoff of a fintech release day?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Release day failures are often caused by missing pre-checks.\n\nFor a beginner TPM, release kickoff readiness means:\n\n```txt\nsignals healthy?\nowners available?\nfallback prepared?\nsupport informed?\n```\n\nIf all four are not true, release risk rises quickly."
    },
    {
      "title": "Walkthrough",
      "body": "Before a feature rollout in fintech:\n\n- check monitoring dashboards for baseline noise,\n- verify incident owner availability,\n- confirm rollback path and partner support contacts,\n- verify support scripts for new user-facing behavior.\n\nIf any key point is unknown, you can still decide to proceed if the risk is accepted and mitigations are in place."
    },
    {
      "title": "Make it practical",
      "body": "I run a kickoff health check list:\n\n1. Feature smoke complete\n2. Dependency status green\n3. Incident channel staffed\n4. Alert routing confirmed\n5. Support script synced\n6. Rollback command tested in dry-run\n7. Executive update wording prepared\n\nThen I define a “go/no-go” decision and the rationale in one line."
    },
    {
      "title": "Common mistakes",
      "body": "Assuming readiness is only code-related.\n\nStarting rollout while support and monitoring are not staffed for the impacted flow.\n\nNo explicit no-go criteria when risk indicators are red."
    }
  ],
  "answer": "Release day failures are often caused by missing pre-checks.",
  "reasoning": "I run a kickoff health check list:\n\n1. Feature smoke complete\n2. Dependency status green\n3. Incident channel staffed\n4. Alert routing confirmed\n5. Support script synced\n6. Rollback command tested in dry-run\n7. Executive update wording prepared\n\nThen I define a “go/no-go” decision and the rationale in one line.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What are the top five readiness checks for fintech release kickoff?",
    "Why is support readiness as critical as engineering readiness?",
    "What does a no-go decision protect?",
    "How does rollback dry-run reduce panic?",
    "What single document should contain the go/no-go rationale?"
  ],
  "interviewAnswer": "I validate a release day from product, engineering, operations, and support together. A release goes live only when baseline signals, ownership, monitoring, and rollback are confirmed, with a documented go/no-go decision.",
  "sourceLinks": [
    {
      "label": "Atlassian: Release readiness checklist",
      "url": "https://www.atlassian.com/software/jira/guides/workflows/releases"
    },
    {
      "label": "Google: SRE release practices",
      "url": "https://sre.google/sre-book/table-of-contents/"
    }
  ],
  "beginnerExplanation": "Release day failures are often caused by missing pre-checks.\n\nFor a beginner TPM, release kickoff readiness means:\n\n```txt\nsignals healthy?\nowners available?\nfallback prepared?\nsupport informed?\n```\n\nIf all four are not true, release risk rises quickly.",
  "example": "Before a feature rollout in fintech:\n\n- check monitoring dashboards for baseline noise,\n- verify incident owner availability,\n- confirm rollback path and partner support contacts,\n- verify support scripts for new user-facing behavior.\n\nIf any key point is unknown, you can still decide to proceed if the risk is accepted and mitigations are in place.",
  "commonMistakes": "Assuming readiness is only code-related.\n\nStarting rollout while support and monitoring are not staffed for the impacted flow.\n\nNo explicit no-go criteria when risk indicators are red."
};
