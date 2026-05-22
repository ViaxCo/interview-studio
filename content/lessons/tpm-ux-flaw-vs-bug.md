---
id: tpm-ux-flaw-vs-bug
track: TPM
category: Product Strategy
level: Intermediate
question: How do you distinguish a UX flaw from a technical bug, and how does the classification affect the resolution path?
sources:
  - label: Nielsen Norman Group: UX vs usability
    url: https://www.nngroup.com/articles/usability-101-introduction-to-usability/
  - label: Atlassian: Bug vs. improvement
    url: https://www.atlassian.com/agile/software-development/bugs
  - label: Intercom: When a bug is actually a UX problem
    url: https://www.intercom.com/blog/product-management-bug-vs-feature-request/
---

## Learn it

A technical bug is when the software does not behave as specified. Code executes, but the result is wrong. The button calls the API, but the API returns the wrong data. The form validates, but the validation passes incorrect values. These are engineering failures — the implementation does not match the intended design.

A UX flaw is when the software behaves as specified, but the specification is hard for users to understand or use. The button works correctly once found, but users cannot find it. The form validates correctly, but users fill it out wrong because the labels are confusing. The flow works end-to-end, but users abandon it at the same step every time because they expect different behavior.

The distinction matters because the fix paths are completely different:

- **A bug is fixed by engineering**: Change the code so the implementation matches the specification.
- **A UX flaw is fixed by design or product**: Change the specification so it matches user expectations. This may require a wireframe, a usability test, a copy change, or a layout adjustment — not a code fix in the traditional sense.

Misclassifying a UX flaw as a bug leads to wasted engineering cycles — developers "fix" something that was never broken in the implementation, only in the design. Misclassifying a bug as a UX flaw delays a real code fix while designers debate the ideal flow.

The diagnostic question is: **"If the code does exactly what it was designed to do, would the user still have this problem?"** If yes, it is a UX flaw. If no, it is a bug.

## Walkthrough

A support ticket arrives: "The Save Settings button does not work. I click it and nothing happens."

**Investigation path 1 — Debugging the implementation**: You inspect the network tab. When the user clicks Save, no HTTP request is sent. You check the console — there is a JavaScript error: `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`. The button's click handler is trying to attach to a DOM element that does not exist because a feature flag hid it.

- Root cause: Code references a missing DOM node.
- The button is "broken" in the engineering sense.
- **Classification: Technical bug.** The implementation is wrong.

**Investigation path 2 — Observing user behavior**: The network tab shows the request fires correctly. The server returns 200. The data saves. But analytics show that 60% of users who open the Settings page never click Save — they navigate away. Session recordings show users scrolling past the Save button repeatedly because it is placed below the fold in a low-contrast gray-on-gray design.

- Root cause: The button works, but users do not see it.
- The button is "broken" in the user experience sense.
- **Classification: UX flaw.** The implementation matches the spec, but the spec is not usable.

**What happens next for Path 1 (bug)**: The ticket is assigned to engineering. The developer adds a null check, reattaches the event listener, ships a hotfix. The issue is resolved in two hours. The ticket is closed with a code change.

**What happens next for Path 2 (UX flaw)**: The ticket is triaged to product or design. The designer creates a mockup with higher contrast and moves the Save button above the fold. A developer implements the CSS changes and layout shift. This typically takes longer than a bug fix — it goes through the design review and sprint planning cycle — but the resulting improvement benefits all users, not just the reporter.

The skill is in the initial triage: investigating just enough to distinguish the two paths before routing. Start with the network tab and console; if the implementation looks clean, move to behavioral signals.

## Make it practical

Build a UX-vs-bug decision protocol:

1. **Check implementation first**: Load the page, open DevTools, reproduce the user's action. Is there a console error? Does the network request look correct? Does the response contain the expected data? If you find a technical failure, route to engineering as a bug.

2. **Check user behavior second**: If the implementation works, ask: "How many users experience this?" Look at analytics, session recordings, and heatmaps. Is there a drop-off at a specific step? Are users clicking the wrong element? Behavioral data reveals UX flaws.

3. **Use the "specification test"**: Ask the designer or product manager: "What was the intended behavior for this element?" If the current implementation matches the spec but users still struggle, it is a UX flaw. If the implementation does not match the spec, it is a bug.

4. **Document the decision rationale**: When you close a ticket as "Not a bug — UX flaw," explain your reasoning in terms the reporter understands. "The Save button fires the correct API call and saves your data. We are tracking low discoverability as a UX improvement in our design backlog. Here is the ticket link."

5. **Create a shared "this is a UX flaw" category in your tracker**: Many support teams only have "bug" and "feature request." Add a third category for UX improvements. This prevents UX fixes from being misrouted or lost.

6. **Close the loop with the reporter**: Whether it is a bug or UX flaw, the user reported a real problem with your product. Acknowledge their effort, explain the finding, and set expectations for the resolution timeline.

## Common mistakes

- **Routing everything as a bug**: The path of least resistance is to forward every report to engineering. This floods the bug tracker, frustrates engineers who cannot reproduce the behavior, and delays real bug fixes.

- **Dismissing UX flaws as "user error"**: "The user just did not see the button" is a UX flaw, not a user error. If a significant percentage of users fail at the same step, the design has failed.

- **Fixing UX flaws with code patches**: Adding an alert() or a banner to "make the user notice" the poorly placed button is a band-aid. The right fix is moving the button or improving its visual hierarchy.

- **Not communicating the distinction to the reporter**: A user who reports a UX flaw as a bug will feel dismissed if the ticket is closed without explanation. Explain the finding and what is happening next.

## Check yourself

- What is the defining diagnostic question that separates a UX flaw from a technical bug?
- Why does the distinction affect the resolution timeline?
- What data would you look at first when deciding whether a report is a bug or a UX flaw?
- How should a UX-improvement ticket be tracked differently from a bug ticket?
- What is the risk of classifying a UX flaw as a bug and assigning it to engineering?

## Interview version

I distinguish a UX flaw from a bug with the specification test: "If the code does exactly what the spec says, would the user still have this problem?" If no, it is a bug — the implementation is wrong. If yes, it is a UX flaw — the design needs to change. I check network and console first, then behavioral data and analytics. Bugs go to engineering for a code fix; UX flaws go to product or design for a spec change.
