---
id: tpm-knowledge-management
track: TPM
category: Support Operations
level: Intermediate
question: How do you decide when to write a Knowledge Base article versus continuing to answer ad-hoc questions?
sources:
  - label: Zendesk: Knowledge base best practices
    url: https://www.zendesk.com/blog/knowledge-base-best-practices/
  - label: Intercom: When to write a help article
    url: https://www.intercom.com/blog/when-to-write-a-help-article/
  - label: Atlassian: Knowledge management for support teams
    url: https://www.atlassian.com/itsm/knowledge-management
---

## Learn it

Knowledge management in support is the discipline of capturing, organizing, and reusing solutions so that every user interaction makes the next one easier. The core tension is between writing a KB article (high upfront cost, high long-term leverage) and copy-pasting individual answers (low upfront cost, zero leverage).

The decision of whether to write a KB article depends on four factors:

**1. Frequency**: How often does this question appear? A question that comes once a month may not justify a KB article. A question that comes three times a week almost certainly does. Track your ticket tagging — if the same label keeps appearing, you have a signal.

**2. Complexity**: Can the answer be delivered in a few sentences, or does it require a multi-step walkthrough with screenshots? Simple answers can stay in your personal snippet library. Complex answers with multiple paths, edge cases, and troubleshooting steps are ideal for KB articles because copy-pasting them is error-prone and time-consuming.

**3. Stability**: Is the answer likely to change next week? KB articles carry a maintenance cost. If the feature is being redesigned, wait for the new design to ship before documenting. If the answer is about a stable, mature feature, write the article now.

**4. Self-service potential**: Can the user actually solve the problem by reading instructions, or does the issue require a back-end change only you can make? If the user needs to contact support anyway (e.g., to have their account re-provisioned), a KB article has limited value. If they can resolve it independently, a KB article reduces ticket volume.

The framework is: **A question earning a "yes" on at least two of these factors is a candidate for a KB article.**

Once an article exists, the goal is not just to share the link — it is to track whether the article reduces related ticket volume. If volume does not decrease, the article may be hard to find, poorly written, or answering the wrong question.

## Walkthrough

You are a support specialist at a B2B SaaS company. Over the past two weeks, you have answered seven tickets about "Why is my integration not syncing?" The answer is always the same: the user's API key was rotated but they did not update it in the integration settings.

**Before the KB article**: Each ticket costs 10 minutes of your time. You reply with the same steps: go to Settings > Integrations > paste new API key > click Save > wait 5 minutes for sync to resume. Seven tickets = 70 minutes of repetitive work.

**Decision analysis**:
- Frequency: Seven times in two weeks — high.
- Complexity: Three-step process with clear instructions — moderate.
- Stability: This UI and flow have not changed in two years — high.
- Self-service potential: The user can absolutely fix this without contacting support — high.

**Result**: Write the KB article. You draft a 300-word article titled "How to Update Your Integration API Key" with a screenshot of the settings page, step-by-step instructions, and a troubleshooting note. You link the article in every future reply.

Over the next month, integration-API-key tickets drop from 14 to 3. The three remaining tickets are from users who did not check the KB — and you simply redirect them. Net time saved: ~110 minutes per month.

But the real leverage is that the KB article helps users outside your time zone, reduces your average handle time, and makes onboarding new support team members faster. The same article can be linked in in-app tooltips, onboarding emails, and error messages — compounding its value.

## Make it practical

Build a lightweight knowledge management workflow:

1. **Track question frequency**: Use your ticketing system's tagging or reporting to identify the top 10 most-common questions each month. If a question appears in the top 10 for two consecutive months, write a KB article.

2. **Maintain personal snippets for quick answers**: For questions that are frequent but do not qualify for a KB article (too simple, too unstable, no self-service potential), use a text expander or snippet tool (e.g., Espanso, TextExpander, or your ticketing system's saved replies). This captures the efficiency gain without the maintenance burden.

3. **Write for scanning, not reading**: KB articles should include a clear title, a one-sentence summary at the top, numbered steps, screenshots for each step, and a troubleshooting section. Users arrive at KB articles when they are already frustrated — make the answer easy to find.

4. **Establish a review cadence**: Flag KB articles for review every quarter or whenever a related feature ships. Stale KB content is worse than no KB content, because it sends users down dead ends and erodes trust.

5. **Measure effectiveness**: Track the number of views and the "this solved my problem" feedback rate for each article. If an article has high views but low helpfulness ratings, it needs rewriting.

6. **Make KB part of your workflow, not an afterthought**: When you answer the same question three times, set a personal trigger: write the article before you answer the fourth. Treat KB creation as an investment in your future self.

## Common mistakes

- **Writing KB articles for every question**: Documentation takes time to write and maintain. If the question is rare, the answer is obvious, or the feature is about to change, skip the article.

- **Writing for the wrong audience**: KB articles written in internal jargon ("the API returns a 403 when the JWT expires") confuse end users. Write for the person who is frustrated and not technical.

- **Letting KB articles go stale**: A screenshot from the old UI or a reference to a deprecated feature turns a helpful article into a misleading one. Set quarterly review reminders.

- **Treating KB as a link-drop**: Sending a KB link without context ("Per our docs: [link]") feels dismissive. Lead with empathy, summarize the fix, and then link for detail.

- **Failing to tell the product team**: If the same question keeps appearing despite a KB article, the real fix is not better documentation — it is a product change. Escalate the pattern to product management.

## Check yourself

- What four factors determine whether a question warrants a KB article?
- Why can a KB article be a bad investment for some types of questions?
- What is the main risk of an out-of-date KB article?
- How do you measure whether a KB article is effective?
- When should a pattern of repeated questions be escalated to product instead of documented?

## Interview version

I decide whether to write a KB article based on frequency, complexity, stability, and self-service potential. If the question appears multiple times a week and the user can resolve it independently, I write an article. I track view-to-helpfulness ratios to measure effectiveness and set quarterly review reminders to prevent staleness. I escalate to product if the question persists despite good documentation — that signals a UX or workflow problem.
