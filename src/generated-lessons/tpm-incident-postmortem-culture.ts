import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-incident-postmortem-culture",
  "track": "TPM",
  "category": "Incident Management",
  "level": "Foundational",
  "question": "How do you run a postmortem that teaches the team instead of assigning blame?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "A postmortem is not a punishment session. It is learning infrastructure.\n\nBeginners often confuse explanation with blame. In strong teams, learning beats blame.\n\nThink of a postmortem as:\n\n```txt\nwhat happened\nwhat worked\nwhat failed\nwhat changes now\n```\n\nThe goal is to prevent recurrence with clear action ownership."
    },
    {
      "title": "Walkthrough",
      "body": "A recurring incident: card top-up failures happen around month-end.\n\nA blame-only review may focus on “who broke it.” A teaching review asks:\n\n- what sequence led to failure,\n- what signal was missed,\n- what decision delayed mitigation,\n- what process can catch this earlier.\n\nA concise template:\n\n```txt\ntimeline\nimpact\nroot causes (technical + process + people)\ncorrective actions\nowners\ntarget date\n```\n\nThis creates repeatable learning, not one-off memory."
    },
    {
      "title": "Make it practical",
      "body": "For foundational discipline, run a short postmortem format:\n\n1. 24-hour factual timeline.\n2. 48-hour action list with owners.\n3. 2-week follow-up check on each action.\n4. One prevention control added to runbook or SLA matrix.\n\nAlso include:\n- one “customer communication” lesson,\n- one “engineering telemetry” lesson,\n- one “decision threshold” lesson."
    },
    {
      "title": "Common mistakes",
      "body": "No timeline, only opinions.\n\nIgnoring human process causes and only focusing on code.\n\nNo closure check after action items, causing repeated failures."
    }
  ],
  "answer": "A postmortem is not a punishment session. It is learning infrastructure.",
  "reasoning": "For foundational discipline, run a short postmortem format:\n\n1. 24-hour factual timeline.\n2. 48-hour action list with owners.\n3. 2-week follow-up check on each action.\n4. One prevention control added to runbook or SLA matrix.\n\nAlso include:\n- one “customer communication” lesson,\n- one “engineering telemetry” lesson,\n- one “decision threshold” lesson.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What does a blameless review enable?",
    "Why is a timeline necessary before opinion?",
    "What action should happen within 48 hours?",
    "What is the value of separating technical and process causes?",
    "How do you verify follow-through?"
  ],
  "interviewAnswer": "I run postmortems in a blameless format with timeline, impact, causes, and owner-driven actions. I include a 48-hour action check and close the loop later, so the team learns and prevents similar incidents without blame games.",
  "sourceLinks": [
    {
      "label": "PagerDuty: Incident retrospectives",
      "url": "https://www.pagerduty.com/blog/incident-review-retrospectives/"
    },
    {
      "label": "Atlassian: Blameless postmortems",
      "url": "https://www.atlassian.com/incident-management/blameless-postmortems"
    }
  ],
  "beginnerExplanation": "A postmortem is not a punishment session. It is learning infrastructure.\n\nBeginners often confuse explanation with blame. In strong teams, learning beats blame.\n\nThink of a postmortem as:\n\n```txt\nwhat happened\nwhat worked\nwhat failed\nwhat changes now\n```\n\nThe goal is to prevent recurrence with clear action ownership.",
  "example": "A recurring incident: card top-up failures happen around month-end.\n\nA blame-only review may focus on “who broke it.” A teaching review asks:\n\n- what sequence led to failure,\n- what signal was missed,\n- what decision delayed mitigation,\n- what process can catch this earlier.\n\nA concise template:\n\n```txt\ntimeline\nimpact\nroot causes (technical + process + people)\ncorrective actions\nowners\ntarget date\n```\n\nThis creates repeatable learning, not one-off memory.",
  "commonMistakes": "No timeline, only opinions.\n\nIgnoring human process causes and only focusing on code.\n\nNo closure check after action items, causing repeated failures."
};
