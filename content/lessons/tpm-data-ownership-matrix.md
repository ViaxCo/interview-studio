---
id: tpm-data-ownership-matrix
track: TPM
category: Governance
level: Foundational
question: How do you define data ownership for fintech and AI product teams?
sources:
  - label: Open Banking UK: API and data ownership principles
    url: https://www.openbanking.org.uk/
  - label: OECD: Principles on data governance
    url: https://www.oecd.org/going-beyond/financial-regulation-and-data/
---

## Learn it

Data in fintech is shared across product, engineering, model, and support. If you do not define ownership, incidents become blame games.

A practical ownership model answers:

```txt
who creates the data
who can change it
who approves usage
who is accountable when data is wrong
```

This prevents delays like “support says product owns it” vs “product says engineering owns it” while customers wait.

## Walkthrough

Imagine a failed payout due to bad beneficiary details.

The data touched:
- customer profile from onboarding
- beneficiary bank details from KYC flow
- risk score from scoring service
- payout status in ledger database

If no ownership is set, teams debate whether the bug is:
form validation, bank partner formatting, risk override, or ledger sync.

With ownership matrix, each data element has one accountable owner:

- onboarding data: product + KYC operations
- risk features: model governance
- payout status transitions: payments platform
- reconciliation reports: analytics platform

Then incident handling is faster because ownership maps to resolution.

## Make it practical

I usually maintain a simple matrix:

```txt
Data domain | Source system | Steward | Consumer teams | Change control | Error escalation contact
```

For each row include:

- refresh frequency,
- who can edit,
- approval level for schema changes,
- retention policy,
- retention and deletion triggers,
- legal/compliance constraints.

This matrix is not just documentation; it is an operational contract.

## Common mistakes

A common mistake is sharing ownership for too many domains. “Cross-functional” works, “no accountable owner” fails.

Second is ignoring data change events. Ownership should cover who owns schema changes and migration risk.

Third is treating model features as purely technical. In fintech, features can carry legal and fairness implications too.

## Check yourself

- What two questions define data accountability?
- Why do many fintech incidents stall without a single owner?
- Which column in a data ownership matrix speeds up incident response?
- How do you enforce ownership when adding new model features?
- What happens if data ownership is not linked to escalation contact?

## Interview version

I define a clear ownership matrix for every critical data domain: owner, consumers, change rights, retention policy, and escalation path. This avoids cross-team ambiguity during incidents and creates a reliable path from data issue to fix owner, especially when AI features depend on the same data.

