# Canary Releases & Feature Flags

> A **canary release** sends a small percentage of real traffic to the new version, compares its health with the old one, and increases the share step by step, rolling back automatically if metrics degrade. **Feature flags** do the same at the code level, decoupling **deploy** from **release**.

## Canary steps
```text
v2 gets  1% → analyse 10 min → 10% → 25% → 50% → 100%
analysis: error rate, p99 latency, saturation, business KPIs (checkout success) vs baseline v1
fail → route 100% back to v1 automatically
```

## Tools
| Platform | Canary support |
|---|---|
| Argo Rollouts / Flagger (Kubernetes) | Steps, weights, automated analysis with Prometheus queries |
| Istio / Linkerd | Weighted routing |
| AWS ALB weighted target groups, CodeDeploy, Lambda aliases | Percentages |
| Spinnaker Kayenta | Statistical canary analysis |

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

## Feature flags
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

## Canary vs blue-green vs flags
| | Canary | Blue-green | Feature flag |
|---|---|---|---|
| Granularity | % of traffic to a version | All at once | Per feature, per user segment |
| Needs | Traffic splitting + metrics | 2 environments | Flag service, code branches |
| Rollback | Shift weight back | Switch router | Toggle flag |

## Interview questions
<details><summary>What metrics decide a canary's fate?</summary>Error rate, latency percentiles, resource saturation and business KPIs, compared statistically with the baseline version over the same period.</details>
<details><summary>How do feature flags decouple deploy from release?</summary>Code is deployed with the feature off; enabling it is a runtime configuration change that can target users gradually and be reverted instantly.</details>

## Quick recap
- Canary: small % first, automated analysis, step up or roll back.
- Feature flags: release per feature/user without redeploy.
- Combine both for safe, frequent releases.
