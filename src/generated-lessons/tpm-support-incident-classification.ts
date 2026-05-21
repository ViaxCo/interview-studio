import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-support-incident-classification",
  "track": "TPM",
  "category": "Incident Management",
  "level": "Foundational",
  "question": "How would you classify and prioritize support incidents in a fintech team?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "Support incidents are not all the same level of urgency. A payment outage and a cosmetic bug can both be annoying, but one can directly affect money movement and trust while the other may not.\n\nFor beginners, the first trap is treating every report as either “urgent” or “not urgent.”\n\nA better model is:\n\n```txt\ncustomer impact\n\nwhat breaks for users and who is affected\n\n\nseverity\n\nwhat is the business risk if this continues\n\n\nurgency\n\nhow quickly support, revenue, or reputation is damaged\n```\n\nIn fintech, we usually classify with both impact and urgency together. If high-value users cannot move funds, severity is high even if the ticket count is low."
    },
    {
      "title": "Walkthrough",
      "body": "Imagine these two alerts arrive at 10:15 PM:\n\n- Alert A: 2 enterprise users report failed card top-ups after a model update.\n- Alert B: 900 users report that a non-critical dashboard chart uses one wrong label.\n\nA weak triage reads “Alert B has more users, so it is more critical.”\n\nA stronger triage asks:\n\n- Who is blocked? If users cannot move money, impact is high.\n- Is there a compliance or fraud risk? If yes, urgency increases.\n- Are users getting wrong financial outcomes? Then this is often an immediate fix class.\n- Can support reduce harm quickly? If yes, escalation speed can be adjusted.\n\nUse a simple class like:\n\n```txt\nP0: Money movement, transfer block, account access lockout, security breach risk.\nP1: Major feature unavailable for a major segment, elevated support volume.\nP2: Degraded UX without financial risk.\nP3: Low impact, low urgency, mostly cosmetic.\n```\n\nFor fintech, severity should include reputation and finance consequences, not just page load times."
    },
    {
      "title": "Make it practical",
      "body": "A practical incident intake sheet usually includes:\n\n- incident id\n- channel\n- affected feature\n- affected users (count + segment)\n- symptom\n- money-risk flag\n- security/risk flag\n- workaround availability\n- owner/team\n- first action\n- update frequency\n\nThen classify in one pass:\n\n1. Customer impact: is customer value creation blocked?\n2. Financial risk: is money at risk now?\n3. Trust risk: is brand trust likely to dip?\n4. Regulatory risk: could this create compliance exposure?\n5. Escalation requirement: do operations, legal, and leadership need immediate visibility?\n\nThis keeps the team from over-optimizing the wrong queue."
    },
    {
      "title": "Common mistakes",
      "body": "One common mistake is classifying by ticket volume alone. Twenty low-risk UI tickets can be lower priority than two blocked payments.\n\nAnother mistake is delaying owner assignment. If no owner is clear, response time will stall regardless of the right urgency label.\n\nA third mistake is not including a workaround in the triage. Even before root-cause, a workable workaround can reduce user harm."
    }
  ],
  "answer": "Support incidents are not all the same level of urgency. A payment outage and a cosmetic bug can both be annoying, but one can directly affect money movement and trust while the other may not.",
  "reasoning": "A practical incident intake sheet usually includes:\n\n- incident id\n- channel\n- affected feature\n- affected users (count + segment)\n- symptom\n- money-risk flag\n- security/risk flag\n- workaround availability\n- owner/team\n- first action\n- update frequency\n\nThen classify in one pass:\n\n1. Customer impact: is customer value creation blocked?\n2. Financial risk: is money at risk now?\n3. Trust risk: is brand trust likely to dip?\n4. Regulatory risk: could this create compliance exposure?\n5. Escalation requirement: do operations, legal, and leadership need immediate visibility?\n\nThis keeps the team from over-optimizing the wrong queue.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "What are the two axes that define severity in fintech incidents?",
    "Why is money-risk separate from user-count risk?",
    "How would you classify a feature with low volume but legal compliance implications?",
    "Why is owner assignment critical in the first 10 minutes?",
    "What is a practical triage output by the end of initial assessment?"
  ],
  "interviewAnswer": "I would classify fintech incidents by customer impact and financial/compliance risk, then assign urgency based on harm likelihood. I would separate true money or trust blockers from cosmetic issues, assign ownership immediately, and include a workaround path. A good process uses a standard rubric, explicit severity labels, and a fast handoff path to operations, support, and leadership if money movement is at stake.",
  "sourceLinks": [
    {
      "label": "Atlassian: Incident management",
      "url": "https://www.atlassian.com/incident-management/what-is-it"
    },
    {
      "label": "Google SRE: Service Level Objectives",
      "url": "https://sre.google/sre-book/table-of-contents/#chapter-4-emergency-response"
    }
  ],
  "beginnerExplanation": "Support incidents are not all the same level of urgency. A payment outage and a cosmetic bug can both be annoying, but one can directly affect money movement and trust while the other may not.\n\nFor beginners, the first trap is treating every report as either “urgent” or “not urgent.”\n\nA better model is:\n\n```txt\ncustomer impact\n\nwhat breaks for users and who is affected\n\n\nseverity\n\nwhat is the business risk if this continues\n\n\nurgency\n\nhow quickly support, revenue, or reputation is damaged\n```\n\nIn fintech, we usually classify with both impact and urgency together. If high-value users cannot move funds, severity is high even if the ticket count is low.",
  "example": "Imagine these two alerts arrive at 10:15 PM:\n\n- Alert A: 2 enterprise users report failed card top-ups after a model update.\n- Alert B: 900 users report that a non-critical dashboard chart uses one wrong label.\n\nA weak triage reads “Alert B has more users, so it is more critical.”\n\nA stronger triage asks:\n\n- Who is blocked? If users cannot move money, impact is high.\n- Is there a compliance or fraud risk? If yes, urgency increases.\n- Are users getting wrong financial outcomes? Then this is often an immediate fix class.\n- Can support reduce harm quickly? If yes, escalation speed can be adjusted.\n\nUse a simple class like:\n\n```txt\nP0: Money movement, transfer block, account access lockout, security breach risk.\nP1: Major feature unavailable for a major segment, elevated support volume.\nP2: Degraded UX without financial risk.\nP3: Low impact, low urgency, mostly cosmetic.\n```\n\nFor fintech, severity should include reputation and finance consequences, not just page load times.",
  "commonMistakes": "One common mistake is classifying by ticket volume alone. Twenty low-risk UI tickets can be lower priority than two blocked payments.\n\nAnother mistake is delaying owner assignment. If no owner is clear, response time will stall regardless of the right urgency label.\n\nA third mistake is not including a workaround in the triage. Even before root-cause, a workable workaround can reduce user harm."
};
