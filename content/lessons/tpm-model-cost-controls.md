---
id: tpm-model-cost-controls
track: TPM
level: Foundational
category: AI Product Readiness
question: How do you control cost and latency tradeoffs in fintech AI features without hurting user trust?
sources:
  - label: AWS: Generative AI cost optimization
    url: https://aws.amazon.com/machine-learning/genai/cost-optimization/
  - label: OpenAI: Usage and controls
    url: https://platform.openai.com/docs/guides/rate-limits
---

## Learn it

AI can improve support and risk decisions, but unbounded AI usage can become expensive and slow.

Beginners often treat cost control as purely financial, forgetting user trust and latency.

Use this balance:

```txt
quality
latency
cost
trust
```

For fintech, if latency or cost pushes up support load, trust can be damaged even if model quality is strong.

## Walkthrough

You run a chat assistant for dispute triage.

If every message calls a large model, costs rise and responses slow at peak.

Start with practical controls:
- cache for repeated intent templates,
- lower-cost model for classification and routing,
- high-cost model only for complex escalations,
- hard limits by user/action type.

This keeps throughput stable and budgets predictable.

## Make it practical

Define AI cost guardrails:

1. **Model policy by request type**
2. **Per-feature usage ceiling**
3. **Latency SLA by request class**
4. **Fallback when budget exceeded**

Track weekly:
- average latency,
- failover rate to cheaper path,
- cost per user action,
- quality of outcomes.

If the failover rate climbs, tune prompts or routing rules.

## Common mistakes

Optimizing only for quality without setting cost ceilings.

Using one model for all requests.

No fallback path when budget or latency thresholds are exceeded.

## Check yourself

- Why is cost control also a user-experience concern?
- Which requests are suitable for lightweight routing?
- What happens without model fallback?
- How do you preserve trust while reducing cost?
- What would you report in a weekly AI cost review?

## Interview version

I set model-routing and cost guardrails before launch: lightweight models for routine classification, higher-cost models for edge decisions, hard limits, and fallback behavior when thresholds are hit. This balances quality, trust, and operating cost.

