---
id: tpm-ai-fallback-strategy
track: TPM
category: AI Product Readiness
level: Foundational
question: How do you design a reliable fallback strategy when AI suggestions are wrong in fintech?
sources:
  - label: OpenAI: Responsible AI usage examples
    url: https://openai.com/responsible-ai
  - label: McKinsey: AI failure mode management
    url: https://www.mckinsey.com/capabilities/mckinsey-digital
---

## Learn it

AI systems make mistakes. In fintech, a bad suggestion can produce user pain, support burden, or worse, financial risk.

A beginner-friendly model is:

```txt
AI can suggest
system validates
human confirms where needed
customer sees clear outcome
```

Your fallback strategy answers: *what happens when the model is uncertain, incorrect, or unavailable?*

## Walkthrough

Suppose an AI risk model flags a transfer as high risk and recommends freezing it.

Possible cases:

- Confidence is low and the action is wrong.
- Downstream service is unavailable and model cannot return output.
- A legal rule changed and old recommendations are stale.

Without fallback:
- the user gets rejected without explanation,
- support receives unclear cases,
- leadership cannot tell if harm was controlled.

With fallback strategy:
- medium confidence auto-hold only for high-risk paths,
- uncertain outputs route to manual review,
- missing output defaults to conservative safe path,
- and every fallback is recorded with a reason.

## Make it practical

Use a layered fallback playbook:

```txt
Layer 1: Soft confidence failures → show alternative explanation and request human confirmation.
Layer 2: Policy conflicts → block recommendation and open case queue.
Layer 3: Service outage → disable AI action and use deterministic rule-based fallback.
Layer 4: Unknown state → escalate to on-call and communicate delay state to user.
```

Build the policy before launch:

- which AI recommendations can be automatically accepted,
- which must be reviewed,
- how long manual review can wait,
- and when to auto-disable the feature.

## Common mistakes

One mistake is treating fallback as only “retry.” Retry is not the same as safe behavior.

Another is building AI confidence thresholds after launch instead of before.

Third is sending users different outcomes with no consistent messaging. Fallback must have user-safe copy.

## Check yourself

- Why is fallback policy central to fintech AI safety?
- Which decisions should always require human review?
- How do you choose between conservative and permissive fallback modes?
- What should users see during fallback?
- What metric indicates your fallback path is being overused?

## Interview version

I design AI fallbacks as a first-class product behavior: uncertainty, error, and service degradation all have explicit paths. The safest design defines what is auto-approved, what is human-reviewed, and what is blocked or deferred, with consistent user messaging and full audit logs.

