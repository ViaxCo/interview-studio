import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-support-ticket-correlations",
  "track": "TPM",
  "category": "Support Operations",
  "level": "Foundational",
  "question": "How do you use support ticket correlations to find real fintech platform issues faster?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "One ticket can be a user issue. Many similar tickets can be an incident.\n\nBeginners often fix symptoms before identifying patterns. Correlation analysis is the bridge.\n\nUse three fields from support intake:\n\n```txt\ntime\nfeature\nerror signature\nuser segment\n```\n\nWhen these align together, teams should investigate as one underlying issue."
    },
    {
      "title": "Walkthrough",
      "body": "A surge appears:\n- “Could not upload bank statement”\n- “Upload fails with same error”\n- “Statements not visible in status page”\n\nAt first these seem separate support tickets. Correlated with time and feature, they may be one API timeout issue.\n\nRun correlation with a quick pass:\n1. group by feature and error text,\n2. compare timestamps around spikes,\n3. check release/version or partner changes at same time,\n4. verify whether external dependency had anomalies.\n\nIf correlation confirms, route as incident before manual ticket cleanup."
    },
    {
      "title": "Make it practical",
      "body": "I keep a correlation playbook:\n\n1. pull top rising keywords by 15-minute windows,\n2. compare against release and dependency timeline,\n3. map to impacted cohorts,\n4. create one parent ticket for root-cause tracking,\n5. map duplicate tickets to the parent.\n\nThis protects teams from repeating fixes across duplicates and gives leadership one truth."
    },
    {
      "title": "Common mistakes",
      "body": "Treating support tickets as unrelated noise.\n\nIgnoring timing and segment context.\n\nAssigning fixes before confirming if one systemic cause exists."
    }
  ],
  "answer": "One ticket can be a user issue. Many similar tickets can be an incident.",
  "reasoning": "I keep a correlation playbook:\n\n1. pull top rising keywords by 15-minute windows,\n2. compare against release and dependency timeline,\n3. map to impacted cohorts,\n4. create one parent ticket for root-cause tracking,\n5. map duplicate tickets to the parent.\n\nThis protects teams from repeating fixes across duplicates and gives leadership one truth.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Which three dimensions reveal ticket correlation strongest?",
    "When should duplicate tickets become one incident ticket?",
    "How do cohort tags improve correlation quality?",
    "Why is a parent incident ticket useful?",
    "What happens if you skip this step in a fintech incident?"
  ],
  "interviewAnswer": "I correlate support tickets by feature, error, time window, and user segment before deciding on individual fixes. If correlation is strong, we create one incident parent and drive one root-cause flow so recovery is coherent and not fragmented.",
  "sourceLinks": [
    {
      "label": "Gainsight: Product support analytics",
      "url": "https://www.gainsight.com/blog/customer-support-metrics/"
    },
    {
      "label": "Atlassian: Ticket tagging and triage best practices",
      "url": "https://www.atlassian.com/software/jira/guides/getting-started/articles/tips-for-using-jira-workflows"
    }
  ],
  "beginnerExplanation": "One ticket can be a user issue. Many similar tickets can be an incident.\n\nBeginners often fix symptoms before identifying patterns. Correlation analysis is the bridge.\n\nUse three fields from support intake:\n\n```txt\ntime\nfeature\nerror signature\nuser segment\n```\n\nWhen these align together, teams should investigate as one underlying issue.",
  "example": "A surge appears:\n- “Could not upload bank statement”\n- “Upload fails with same error”\n- “Statements not visible in status page”\n\nAt first these seem separate support tickets. Correlated with time and feature, they may be one API timeout issue.\n\nRun correlation with a quick pass:\n1. group by feature and error text,\n2. compare timestamps around spikes,\n3. check release/version or partner changes at same time,\n4. verify whether external dependency had anomalies.\n\nIf correlation confirms, route as incident before manual ticket cleanup.",
  "commonMistakes": "Treating support tickets as unrelated noise.\n\nIgnoring timing and segment context.\n\nAssigning fixes before confirming if one systemic cause exists."
};
