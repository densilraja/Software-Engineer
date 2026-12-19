# Canary Releases & Feature Flags

> **Level:** Advanced · A canary release sends a small percentage of real traffic to the new version, compares its health with the old one, and increases the share step by step, rolling back…

## In one line

A canary release sends a small percentage of real traffic to the new version, compares its health with the old one, and increases the share step by step, rolling back…

## Real-life analogy

Think of it like opening a brand-new flyover next to the old road. First you send 5% of cars across to check for potholes; once it looks safe, you move everyone over.

## Why it exists

- **Without it:** Without **Canary Releases & Feature Flags**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A canary release sends a small percentage of real traffic to the new version, compares its health with the old one, and increases the share step by step, rolling back…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Promote**

1. **Rollout controller** → **Traffic router** (`setWeight 10`): Only 10% of requests reach v2.
2. **Traffic router** → **Stable v1** (`90%`): Most users stay on v1.
3. **Traffic router** → **Canary v2** (`10%`): A small, real sample.
4. **Rollout controller** → **Prometheus** (`query: canary errors vs stable`): Analysis runs during the pause.
5. **Prometheus** → **Rollout controller** (`0.2% vs 0.2% ✓`): No difference: proceed.
6. **Rollout controller** → **Traffic router** (`50% → 100%`): Weights step up until v2 is stable.

**Abort**

7. **Traffic router** → **Canary v2** (`10%`): Another release.
8. **Prometheus** → **Rollout controller** (`canary errors 4.8%`): Above the threshold.
9. **Rollout controller** → **Traffic router** (`abort: weight 0`): Traffic goes back to v1 automatically.
10. **Stable v1** (`only 10% saw errors, briefly`): Blast radius limited.

## Small example

```yaml
# Argo Rollouts
strategy:
  canary:
    steps:
      - setWeight: 10
      - pause: { duration: 10m }
      - analysis: { templates: [ { templateName: error-rate } ] }
      - setWeight: 50
      - pause: { duration: 10m }
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Canary steps

```text
v2 gets  1% → analyse 10 min → 10% → 25% → 50% → 100%
analysis: error rate, p99 latency, saturation, business KPIs (checkout success) vs baseline v1
fail → route 100% back to v1 automatically
```

### Feature flags

```java
if (flags.isEnabled("new-checkout", user)) {
  return newCheckout.process(cart);
}
return legacyCheckout.process(cart);
```
| Flag type | Use |
|---|---|
| Release toggle | Hide unfinished work (trunk-based dev) |
| Experiment | A/B test variants |
| Ops / kill switch | Turn off an expensive feature under load |
| Permission | Beta users, premium tiers |
Tools: LaunchDarkly, Unleash, Flagsmith, OpenFeature SDKs, AWS AppConfig. Remove stale flags to avoid debt.

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- Feature flags: release per feature/user without redeploy.
- Skipping the basics of **Canary Releases & Feature Flags** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Canary Releases & Feature Flags** locally.

## Interview corner

<details><summary>What metrics decide a canary's fate?</summary>
Error rate, latency percentiles, resource saturation and business KPIs, compared statistically with the baseline version over the same period.
</details>

<details><summary>How do feature flags decouple deploy from release?</summary>
Code is deployed with the feature off; enabling it is a runtime configuration change that can target users gradually and be reverted instantly.
</details>

<details><summary>Explain Canary Releases & Feature Flags in simple words.</summary>
A canary release sends a small percentage of real traffic to the new version, compares its health with the old one, and increases the share step by step, rolling back… Think of it like this: Think of it like opening a brand-new flyover next to the old road.
</details>

## Quick revision

- **What it is:** A canary release sends a small percentage of real traffic to the new version, compares its health with the old one, and increases the share step by step, rolling back…
- Canary: small % first, automated analysis, step up or roll back.
- Feature flags: release per feature/user without redeploy.
- Combine both for safe, frequent releases.
- **Watch out:** Feature flags: release per feature/user without redeploy.

<details><summary>Quick comparison table (extra reference)</summary>

| Platform | Canary support |
|---|---|
| Argo Rollouts / Flagger (Kubernetes) | Steps, weights, automated analysis with Prometheus queries |
| Istio / Linkerd | Weighted routing |
| AWS ALB weighted target groups, CodeDeploy, Lambda aliases | Percentages |
| Spinnaker Kayenta | Statistical canary analysis |

</details>
