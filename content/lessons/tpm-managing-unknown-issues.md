---
id: tpm-managing-unknown-issues
track: TPM
category: Technical Troubleshooting
level: Intermediate
question: How do you handle a user inquiry when you do not know the answer and cannot immediately reproduce the issue?
sources:
  - label: Atlassian: Incident triage
    url: https://www.atlassian.com/incident-management/on-call/triage
  - label: Google SRE: Emergency response
    url: https://sre.google/sre-book/table-of-contents/#chapter-4-emergency-response
  - label: PagerDuty: Incident response
    url: https://www.pagerduty.com/resources/learn/incident-response/
---

## Learn it

Not knowing the answer is a normal state in support. Every experienced support specialist encounters unfamiliar issues — the difference between a novice and a veteran is not knowledge breadth but response structure. Veterans have a repeatable process for turning an unknown into a known.

The framework for handling unknown issues has three phases:

**Phase 1 — Stabilize the user (immediate response)**: Before investigating, acknowledge the issue, take ownership, and set expectations. The user does not need to know that you have never seen this before. They need to know you are on it.

- "I have not encountered this specific error before, but I have the tools to investigate it. Let me start looking and I will update you within [timeframe]."
- Transparency about not knowing is acceptable — and even builds trust — as long as it is paired with confidence in the process.

**Phase 2 — Investigate systematically (triage process)**: Do not guess. Follow a repeatable investigation protocol:

1. **Gather the full context**: What were they doing when it happened? What did they expect to happen? What actually happened? Has it happened before? What has changed recently in their setup or your system? Timestamps, error messages, screenshots, and logs are the gold standard.

2. **Attempt reproduction**: Can you trigger the issue in a staging environment, or with the user's specific configuration? If you can reproduce, you can debug. If not, you rely on logs, traces, and telemetry.

3. **Search internal knowledge**: Check the KB, past tickets, internal documentation, and chat history. Someone may have encountered this before. Search by error message, feature, and symptom, not by verbatim phrasing.

4. **Check recent changes**: Look at release notes, feature flags, dependency updates, and infrastructure changes. Many unknown issues are regressions from a recent deploy. A Git log or deployment dashboard is your friend.

5. **Escalate with context**: If you reach the limit of your investigation, escalate to engineering with a structured handoff. Include: what the user was doing, what happened, what you have already ruled out, reproduction steps or logs, and the user's urgency level.

**Phase 3 — Close the loop (post-resolution)**: After the issue is resolved, update the ticket, add to the KB if appropriate, and inform the user. The final message should include: what the root cause was, what was done to fix it, and what is changing to prevent recurrence.

## Walkthrough

A user messages: "I was editing a document and the page suddenly went blank. I refreshed and my changes are gone. This is the third time this week."

**Step 1 — Stabilize**: "I am sorry that happened. Losing work is frustrating. I have not seen this exact pattern before, but let me investigate. Do you have the exact timestamps of when this happened? I will start looking and update you within 30 minutes."

**Step 2 — Gather context**: The user provides three timestamps. You pull the session logs and find that in all three cases, the user's auto-save requests show a 503 status code around the time of the blank page.

**Step 3 — Attempt reproduction**: You open the editor in staging, wait 15 minutes, and try to trigger the auto-save failure. You cannot reproduce it. The staging server is not under the same load as production.

**Step 4 — Search internal knowledge**: You search past tickets for "auto-save 503" and find a ticket from two months ago. It was caused by a database connection pool exhaustion under high write load. It was marked as resolved, but the fix may have regressed.

**Step 5 — Check recent changes**: You check the deployment log. A new feature was shipped three days ago that increased auto-save frequency from every 60 seconds to every 15 seconds. Combined with a concurrent campaign driving higher traffic, the database connection pool is being exhausted.

**Step 6 — Escalate**: You write a handoff message to engineering: "User A is experiencing auto-save failures under load. Timestamps: [three timestamps]. Logs show 503 on auto-save write endpoint. Recent change: auto-save frequency increased from 60s to 15s in release v2.4. Related past issue: DB connection pool exhaustion (ticket #182). Suggest: investigate whether the higher auto-save frequency combined with current traffic is exhausting the pool. User is a high-value customer — P2 urgency."

**Step 7 — Close the loop**: Engineering confirms the root cause and deploys a fix (pool size increase and rate limiting). You update the user: "We identified that an update to auto-save combined with high traffic was causing the issue. We have deployed a fix, and your auto-saves should now be reliable. We are also monitoring pool usage to catch this earlier in the future. I have restored the lost content from session 2; sessions 1 and 3 could not be recovered, and I apologize for that."

The unknown issue is now known. You add a monitoring alert for pool exhaustion and write an internal runbook.

## Make it practical

Build your personal "I do not know" playbook:

1. **Keep a research log**: As you investigate, write down what you have checked and ruled out. This prevents retracing steps and makes the handoff to engineering cleaner.

2. **Develop a template for the user's first message**: Include fields for: steps to reproduce, expected vs. actual behavior, frequency, last good state, and recent changes on the user's side. Ask for all of it at once to avoid back-and-forth.

3. **Know your system's observability tools**: Before you need them, learn how to query logs, traces, and metrics. Know the time window to look back. Know how to filter by user ID, session ID, and error code. In an emergency, you should not be reading documentation.

4. **Create a "recent changes" cheat sheet**: Every week, note the releases, feature flags, and dependency changes. Keep it in a shared doc. This transforms "what changed?" from a 30-minute Slack hunt into a 2-minute lookup.

5. **Build a personal escalation map**: Know which teams own which services. Know the on-call engineer for each. When you need to escalate, you should not be guessing who to tag.

6. **Write the postmortem before the fix**: As you discover the root cause, document the timeline and the investigation steps. This makes the postmortem write-up almost instant and captures details you will forget by tomorrow.

## Common mistakes

- **Faking an answer**: Guessing creates more work for everyone. If you are uncertain, say so — but pair it with a process. "I am not sure yet, but here is how I am going to find out."

- **Going silent while investigating**: The user is waiting. A 5-minute update that says "Still investigating, no findings yet" is better than an hour of silence. Silence amplifies anxiety.

- **Single-threading the investigation**: If you can parallelize — check logs while waiting for the user's response, search the KB while the staging environment spins up — do it. Correlation is not causation.

- **Escalating without context**: "User X has a bug, can you look?" forces the engineer to start from zero. A good escalation includes symptom, affected users, steps tried, and logs. Engineers will trust your future escalations more.

- **Forgetting to close the loop**: After the fix, tell the user what happened. They contributed their time and frustration; they deserve to know the outcome. A closing message turns a support interaction into a relationship.

## Check yourself

- What are the three phases of handling an unknown issue?
- What information should you gather before starting technical investigation?
- How do you set user expectations when you do not know the answer?
- What should a structured escalation handoff include?
- Why is "checking recent changes" a critical early step?
- How do you decide when to stop investigating and escalate to engineering?

## Interview version

When I encounter an unknown issue, I stabilize the user by acknowledging the problem and setting an expectation, then investigate systematically: gather full context, attempt reproduction, search internal knowledge, check recent changes, and escalate with a structured handoff if needed. After resolution, I close the loop with the user and add to the KB if appropriate. The key is not knowing the answer immediately — it is having a repeatable process for finding it.
