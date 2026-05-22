---
id: tpm-bug-severity-classification
track: TPM
category: Incident Management
level: Foundational
question: How do you classify bug severity and determine when a bug qualifies as a "Blocker"?
sources:
  - label: Atlassian: Incident management
    url: https://www.atlassian.com/incident-management
  - label: Google SRE: Emergency response
    url: https://sre.google/sre-book/table-of-contents/#chapter-4-emergency-response
  - label: PagerDuty: Severity levels
    url: https://www.pagerduty.com/resources/learn/incident-severity-levels/
---

## Learn it

Bug severity classification is the practice of assigning an impact label to a software defect so that teams can triage, prioritize, and respond proportionally. It is distinct from priority — severity describes the technical and customer impact of the bug itself, while priority considers business context like deadlines, executive visibility, and strategic goals.

Severity is typically assessed along three axes:

- **Customer impact**: How many users are affected, and how badly is their workflow broken? A bug that prevents a user from completing a core task (e.g., submitting a payment) is higher severity than a cosmetic glitch.
- **Business impact**: Does the bug create financial exposure, regulatory risk, or reputational harm? A bug that miscalculates interest accrual on savings accounts is severe even if only five users encounter it.
- **Workaround availability**: Can users achieve their goal through an alternative path? If a workaround exists and is reasonable, severity is reduced.

A "Blocker" is the highest severity classification. It means the bug stops all forward progress — no workaround exists, a critical path is completely broken, and the business is actively losing money, failing compliance, or unable to serve customers. Blocker bugs typically trigger immediate escalation, cross-team war rooms, and out-of-band hotfix processes.

Common severity frameworks use a P0–P3 or Sev0–Sev3 scale:

- **P0 / Blocker**: Complete loss of service, data corruption, security breach, money movement broken, regulatory filing missed. No workaround. Immediate response required.
- **P1 / Critical**: Major feature unavailable for a significant user segment. Workaround is painful or nonexistent. High support volume. Requires same-day fix.
- **P2 / Major**: Feature partially broken. A workaround exists but degrades the experience. Moderate support volume. Scheduled for next release.
- **P3 / Minor**: Cosmetic issue, edge case, or low-impact nuisance. Workaround is trivial or the feature is rarely used. Addressed when resources allow.

The key insight is that Blocker is not just about how many users hit the bug. A bug affecting two enterprise clients on a million-dollar contract can be a Blocker, while a visual bug affecting thousands of free-tier users might be a P3.

## Walkthrough

Imagine you are a support specialist at a SaaS company. Three bugs arrive within the same hour:

**Bug A**: A database migration introduced a foreign-key constraint violation on the `invoices` table. Any user who tries to generate an invoice receives a blank 500 error page. No alternative export path exists. The finance team cannot bill clients. Every customer in your 10,000-user base sends invoices.

- Customer impact: Total. All users are unable to perform a core function.
- Business impact: Revenue collection stops entirely. Cash flow implications within days.
- Workaround: None. Invoices cannot be generated through any other channel.
- **Classification: P0 Blocker.** You escalate immediately, tag engineering leads, and open a war-room Slack channel.

**Bug B**: The dashboard's "Export to CSV" button throws a 500 error, but only on the "Transactions by Region" report. Users can still export other reports, and the data is visible on-screen. The workaround is taking a screenshot or exporting a different report.

- Customer impact: Partial. One specific report is affected.
- Business impact: Low. No money movement or compliance issue.
- Workaround: Yes — export a different report or screenshot the data.
- **Classification: P3 Minor.** File a ticket, tag the team, and move on. No escalation needed.

**Bug C**: The onboarding flow crashes at Step 4 for new users on Safari. Users on Chrome, Firefox, and Edge complete onboarding normally. Safari accounts for roughly 8% of traffic, but new Safari users are completely unable to sign up.

- Customer impact: Moderate. A meaningful segment is blocked from onboarding, which directly impacts activation metrics and revenue conversion.
- Business impact: Medium. Lost conversion from 8% of new traffic. Potential reputational damage if Safari users complain publicly.
- Workaround: Switch to Chrome or Edge. This is a reasonable ask but degrades first impression.
- **Classification: P2 Major.** File a high-priority ticket, notify the web team, and provide Safari users with a manual workaround while the fix is scheduled for the next sprint.

The distinguishing skill is resisting the urge to label everything a Blocker when only Bug A truly is. Over-escalation burns engineering goodwill and dilutes the meaning of the Blocker tag.

## Make it practical

In practice, build a severity classification rubric that your entire support team uses consistently:

1. **Define your axes clearly**: Write a one-pager mapping customer impact, business impact, and workaround availability to each severity level. Use concrete fintech examples — "payment failure" vs. "dashboard color mismatch."

2. **Create a decision tree**: Start with two questions — "Is money movement or sensitive data affected?" and "Is there a reasonable workaround?" The answers narrow severity quickly.

3. **Use a standard template for every bug report**: Require fields for affected users (count and segment), feature affected, symptom, workaround status, money/security flag. This forces the reporter to triage before escalating.

4. **Hold regular severity calibration sessions**: Once a month, review recent classifications as a team. Discuss borderline cases — "Was this really a P1 or could it have been P2?" Calibration prevents drift over time.

5. **Document your Blocker definition explicitly**: Write down exactly what qualifies. Example: "A Blocker is any bug that breaks a core money-movement or compliance-critical flow for any user segment with no available workaround, or any security breach that exposes production user data."

The goal is not perfection on the first attempt — it's consistency. A consistent framework lets engineers trust your triage and lets leadership understand the severity signal without second-guessing.

## Common mistakes

- **Classifying by ticket volume alone**: A bug with 100 reports might be a noisy P2, while a bug with 2 reports from VIP clients might be a P0. Volume is one signal, not the verdict.

- **Conflating severity with priority**: Severity describes the bug's objective impact. Priority is the business decision about when to fix it. A P2 bug can be high priority if it aligns with a current strategic initiative.

- **Downplaying bugs with workarounds**: A workaround reduces severity but does not eliminate it. If the workaround is painful, fragile, or manual, the severity may still be P1 or P2.

- **Using a single severity label for everything**: When every bug is "urgent," none are. A flat classification system erodes trust and makes escalation meaningless.

- **Failing to escalate a true Blocker out of politeness**: Not wanting to "bother" engineers at 2 AM can cost the company real money. A clear rubric removes the guesswork — if it meets the definition, escalate.

## Check yourself

- What are the three axes of bug severity, and how do they interact?
- Why is workaround availability a separate axis from customer count?
- Describe a bug that affects few users but qualifies as a Blocker.
- What is the difference between severity and priority?
- How would you convince an engineer that a P2 bug affecting 10,000 users is not a Blocker?
- What fields should a bug intake template include to support accurate triage?

## Interview version

I classify bugs along three axes: customer impact (how badly is the workflow broken), business impact (financial, compliance, or reputational risk), and workaround availability. A Blocker means no workaround exists, a critical path is completely broken, and the business is actively losing money or failing compliance. I use a P0–P3 scale and resist the urge to over-escalate — a clear rubric and regular team calibration keep classifications consistent and trusted by engineering.
