---
id: tpm-support-routing-matrix
track: TPM
category: Support Operations
level: Foundational
question: How do you design a support routing matrix for fintech AI and payment incidents?
sources:
  - label: Salesforce: Support triage playbooks
    url: https://www.salesforce.com/learning-centre/customer-support/customer-support-processes/
  - label: Zendesk: Defining support tiers
    url: https://www.zendesk.com/blog/support-ticket-priorities/
---

## Learn it

Support routing is the difference between a stable team and a collapsing queue.

Beginners often see support as “a channel after deployment.” In fintech, support routing should be built before launch because users discover issues fast.

Use this beginner lens:

```txt
user issue -> issue class -> team owner -> expected resolution path
```

A routing matrix avoids repeated reassignments.

## Walkthrough

Users report three issues:
- delayed transfer status,
- blocked card due to AI fraud rule,
- invoice mismatch in statements.

Without a matrix, all land in one queue and take longer.

With routing:
- transfer status delays go to payments + operations,
- AI fraud blocks go to risk + model governance,
- statement mismatch goes to billing reconciliation.

Every class also has escalation depth:
- L1 first response,
- L2 technical,
- L3 risk/legal when needed.

## Make it practical

I use a simple routing sheet:

```txt
Issue type | likely impact | correct queue | escalation owner | required response
transfer delay | money movement | payments | fintech-oncall | immediate triage
ai hold decision | compliance/risk | risk operations | risk lead | explain + verify
statement mismatch | trust/revenue | finance ops | finance lead | data investigation
```

Then support agents have scripts for each route and clear confidence tags like:
- “confirmed outage”
- “investigating”
- “requires manual review”

This keeps quality from relying on individual heroics.

## Common mistakes

Routing without impact classes causes repeated misrouting.

No escalation policy for high-risk categories.

Unclear ownership between AI and payments teams.

## Check yourself

- Why is routing not just about who gets the ticket?
- What are three fintech issue classes you’d map first?
- How should L1 and L2 ownership be different?
- What is the purpose of confidence tags in user updates?
- How does routing protect product quality under load?

## Interview version

I design support routing before launch with issue class, owning team, escalation levels, and user-facing confidence tags. In fintech, routing shortens response times because each issue lands directly in the team with the right risk context and authority.
