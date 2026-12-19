# Feature Flags & Gradual Rollouts

> **Level:** Intermediate · Wrap new code behind a runtime boolean/percentage toggle so you can deploy dark code, roll out to 5% of users, and flip a kill switch in 1 second without redeploying.

## In one line

Wrap new code behind a runtime boolean/percentage toggle so you can deploy dark code, roll out to 5% of users, and flip a kill switch in 1 second without redeploying.

## Real-life analogy

Like installing a brand-new AC in a restaurant during morning prep with the circuit breaker OFF. You turn it on for Table 1 first (`5% canary`), and if it leaks, you flip the switch OFF in 1 second.

## Why it exists

- **Without it:** Turning off a buggy new coupon engine requires a 15-minute emergency code revert, rebuild, and redeploy while orders fail.
- **With it:** Product/SRE flips `new_coupon_engine = false` in Unleash/LaunchDarkly and traffic falls back to the old code in under 1 second.

## How it works

Each numbered step below matches one move in the animation above.

1. **Shoppers** → **Flag SDK** (`hash(userId)%100`): SDK evaluates locally in 0.01ms.
2. **Flag SDK** → **New Checkout** (`5% -> new`): New checkout shows elevated errors in Grafana.
3. **Flag SDK** → **Old Checkout** (`kill switch OFF`): 100% traffic returns to Old Checkout in <1s without redeploy!

## Small example

```java
// Evaluated locally in microseconds from cached flag rules (OpenFeature / Unleash)
if (flags.isEnabled("new-checkout-ui", userId)) {
  return newCheckoutService.process(order);
} else {
  return legacyCheckoutService.process(order);
}
```

**Expected output:** Users in the 5% bucket (deterministic hash of `userId`) see the new checkout; flipping the flag OFF reverts 100% instantly.

## Real project use

During trunk-based development, engineers merge incomplete features into `main` behind a flag every day, test in prod for internal staff (`email endsWith @company.com`), then ramp 5% → 25% → 100%.

## Common mistakes

- Leaving 200 expired feature flags in the codebase forever — schedule a cleanup ticket to delete every release flag 2 weeks after 100% rollout!
- Calling a remote flag API synchronously over HTTP on every request instead of evaluating rules locally in memory.
- Forgetting to test BOTH flag=true and flag=false paths in automated tests.

## Interview corner

<details><summary>What is the difference between deployment and release?</summary>
**Deployment** puts new code binaries onto production servers. **Release** exposes the feature to users (controlled by a feature flag). Decoupling them makes deploys boring and safe.
</details>

<details><summary>How does a 10% rollout keep the same user from flickering between old and new UI?</summary>
Flag SDKs compute a deterministic hash `hash(flagName + userId) % 100 < 10`, so the same user consistently stays in the same bucket.
</details>

<details><summary>What happens if the feature flag server goes down?</summary>
SDKs cache rules locally in memory and fall back to a safe default value (usually `false`) — never crash the request.
</details>

## Quick revision

- **Deploy ≠ Release:** Ship code dark, then turn features on gradually without redeploying.
- **Kill switch:** Revert a broken feature in <1 second without a full CI/CD rollback.
- **Sticky bucketing:** `hash(flag + userId) % 100` keeps each user's experience consistent.
- **Local evaluation:** SDKs sync rules in the background and evaluate in microseconds.
- **Clean up flags:** Delete temporary release flags after 100% rollout to avoid dead-code debt.
