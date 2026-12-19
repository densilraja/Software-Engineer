# Blue-Green Deployment

> **Level:** Advanced · Run two identical production environments: blue (live) and green (idle).

## In one line

Run two identical production environments: blue (live) and green (idle).

## Real-life analogy

Think of it like opening a brand-new flyover next to the old road. First you send 5% of cars across to check for potholes; once it looks safe, you move everyone over.

## Why it exists

- **Without it:** Without **Blue-Green Deployment**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Run two identical production environments: blue (live) and green (idle).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Switch**

1. **Users** → **Router / ALB** (`requests`): Blue serves everyone.
2. **Router / ALB** → **Blue env** (`100%`): Green is idle.
3. **Pipeline** → **Green env** (`deploy v2`): Production-identical environment, no user traffic yet.
4. **Pipeline** → **Green env** (`smoke tests on private URL`): Test the real thing before exposure.
5. **Router / ALB** → **Green env** (`switch 100% → green`): One config change; connections drain from blue.
6. **Green env** → **Shared database** (`same DB`): Both versions must work with the schema.

**Rollback**

7. **Green env** (`error rate spikes`): V2 has a bug in production.
8. **Router / ALB** → **Blue env** (`switch back → blue`): Blue is still running v1: rollback in seconds.
9. **Green env** (`debug offline`): Fix and redeploy to green later.

## Small example

```yaml
# Kubernetes: Service points to green
apiVersion: v1
kind: Service
metadata: { name: orders }
spec:
  selector: { app: orders, slot: green }
  ports: [ { port: 80, targetPort: 8080 } ]
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Flow

```text
1. Blue serves 100% (v1). Green is idle or has the previous release.
2. Deploy v2 to green; run smoke/integration tests against green's private URL.
3. Switch the router (LB listener, DNS, Kubernetes Service selector) → green.
4. Watch metrics. Problem? Switch back to blue in seconds.
5. Later, blue becomes the next "green" for v3.
```

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- Skipping the basics of **Blue-Green Deployment** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Blue-Green Deployment** locally.
- Copying a snippet from the internet without checking how **Blue-Green Deployment** behaves under real production load.

## Interview corner

<details><summary>How does blue-green give instant rollback?</summary>
The old version keeps running; reverting is just pointing the router back to it.
</details>

<details><summary>Blue-green vs canary?</summary>
Blue-green switches all traffic at once after testing; canary shifts a small percentage first and increases gradually based on metrics.
</details>

<details><summary>Biggest challenge of blue-green?</summary>
Data and schema compatibility, plus the cost of duplicate environments.
</details>

## Quick revision

- **What it is:** Run two identical production environments: blue (live) and green (idle).
- Two environments; deploy to idle one, switch traffic.
- Instant rollback; costs double capacity.
- Keep DB changes backward compatible.
- **Watch out:** Skipping the basics of Blue-Green Deployment and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Platform | Switch |
|---|---|
| AWS ALB | Change listener rule / weighted target groups (100/0 → 0/100) |
| AWS CodeDeploy (ECS/EC2) | Built-in blue/green with test listener and rollback |
| Kubernetes | Change Service selector `version: blue` → `green`, or Argo Rollouts blueGreen |
| DNS | Swap records (slow: TTL caching) |

</details>
