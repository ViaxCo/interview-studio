import type { Question } from "../questionTypes";

export const lesson: Question = {
  "id": "tpm-data-drift-monitoring",
  "track": "TPM",
  "category": "AI Product Readiness",
  "level": "Foundational",
  "question": "How do you set up beginner-friendly data drift monitoring for fintech AI features?",
  "lessonSections": [
    {
      "title": "Learn it",
      "body": "In fintech, model behavior can drift when user mix changes: new countries, new channels, new fraud patterns.\n\nA beginner should see drift this way:\n\n```txt\ntraining assumptions\nlive reality\ndecision changes\ncustomer impact\n```\n\nMonitoring drift means you detect behavior changes before they become escalations."
    },
    {
      "title": "Walkthrough",
      "body": "Your lending model performs well in QA but suddenly rejects more users on mobile in one region.\n\nPotential drifts:\n- data schema changed,\n- new campaign increased a certain user group,\n- upstream scoring provider changed.\n\nMonitoring should detect early:\n- feature distribution shifts,\n- confidence distribution change,\n- unusual false-positive growth,\n- segment-level approval shifts.\n\nWith these signals, you decide whether to retrain, re-tune, or pause auto-decisions."
    },
    {
      "title": "Make it practical",
      "body": "Use a simple weekly drift board:\n\n```txt\ninput feature change\nsegment approval ratio\nfalse-positive trend\nmanual override ratio\n```\n\nSet alerts for:\n\n- sharp segment deviation,\n- unexplained drop in approval confidence,\n- increase in override or escalation time.\n\nThen add review steps:\n- confirm data pipeline integrity,\n- validate new campaign effects,\n- test a small pilot retraining before broad rollout."
    },
    {
      "title": "Common mistakes",
      "body": "Monitoring only top-level accuracy and ignoring segment shifts.\n\nTriggering retraining automatically without understanding business impact.\n\nNo manual reviewer involvement for high-stakes decisions."
    }
  ],
  "answer": "In fintech, model behavior can drift when user mix changes: new countries, new channels, new fraud patterns.",
  "reasoning": "Use a simple weekly drift board:\n\n```txt\ninput feature change\nsegment approval ratio\nfalse-positive trend\nmanual override ratio\n```\n\nSet alerts for:\n\n- sharp segment deviation,\n- unexplained drop in approval confidence,\n- increase in override or escalation time.\n\nThen add review steps:\n- confirm data pipeline integrity,\n- validate new campaign effects,\n- test a small pilot retraining before broad rollout.",
  "tests": "Use the prompts to check whether the idea is clear enough to explain without memorizing.",
  "followUps": [
    "Why is segment-level drift more important than global drift in fintech?",
    "What are three drift indicators to watch on every release?",
    "How does an AI feature owner use drift data to decide action?",
    "Why is pilot verification essential before broad model updates?",
    "What operational control is missing if you never monitor overrides?"
  ],
  "interviewAnswer": "I set drift monitoring on key inputs, confidence, and segment outcomes. In fintech, drift can hide in one cohort and still cause major support or regulatory issues. I use alerts and a pilot-first correction process before broad model change.",
  "sourceLinks": [
    {
      "label": "AWS: Detecting data drift",
      "url": "https://aws.amazon.com/blogs/machine-learning/"
    },
    {
      "label": "Azure: ML model monitoring",
      "url": "https://learn.microsoft.com/azure/machine-learning/concept-model-monitoring"
    }
  ],
  "beginnerExplanation": "In fintech, model behavior can drift when user mix changes: new countries, new channels, new fraud patterns.\n\nA beginner should see drift this way:\n\n```txt\ntraining assumptions\nlive reality\ndecision changes\ncustomer impact\n```\n\nMonitoring drift means you detect behavior changes before they become escalations.",
  "example": "Your lending model performs well in QA but suddenly rejects more users on mobile in one region.\n\nPotential drifts:\n- data schema changed,\n- new campaign increased a certain user group,\n- upstream scoring provider changed.\n\nMonitoring should detect early:\n- feature distribution shifts,\n- confidence distribution change,\n- unusual false-positive growth,\n- segment-level approval shifts.\n\nWith these signals, you decide whether to retrain, re-tune, or pause auto-decisions.",
  "commonMistakes": "Monitoring only top-level accuracy and ignoring segment shifts.\n\nTriggering retraining automatically without understanding business impact.\n\nNo manual reviewer involvement for high-stakes decisions."
};
