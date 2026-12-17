# Blue-Green Deployment

> Run two identical production environments: **blue** (live) and **green** (idle). Deploy the new version to green, test it, then **switch traffic** at once. Rollback is switching back.

## Flow
```text
1. Blue serves 100% (v1). Green is idle or has the previous release.
2. Deploy v2 to green; run smoke/integration tests against green's private URL.
3. Switch the router (LB listener, DNS, Kubernetes Service selector) → green.
4. Watch metrics. Problem? Switch back to blue in seconds.
5. Later, blue becomes the next "green" for v3.
```

## How the switch is done
| Platform | Switch |
|---|---|
| AWS ALB | Change listener rule / weighted target groups (100/0 → 0/100) |
| AWS CodeDeploy (ECS/EC2) | Built-in blue/green with test listener and rollback |
| Kubernetes | Change Service selector `version: blue` → `green`, or Argo Rollouts blueGreen |
| DNS | Swap records (slow: TTL caching) |

```yaml
# Kubernetes: Service points to green
apiVersion: v1
kind: Service
metadata: { name: orders }
spec:
  selector: { app: orders, slot: green }
  ports: [ { port: 80, targetPort: 8080 } ]
```

## Pros and cons
| Pros | Cons |
|---|---|
| Near-instant switch and rollback | Double infrastructure (at least during release) |
| Test the exact production environment before go-live | Shared database must work for both versions |
| No mixed versions serving users | Long-lived connections/sessions need draining |
| Simple mental model | Big-bang exposure: all users switch at once |

## Database considerations
Both colours usually share one database → migrations must be **backward compatible** (expand/contract). Rolling back code doesn't roll back data written by v2.

## Interview questions
<details><summary>How does blue-green give instant rollback?</summary>The old version keeps running; reverting is just pointing the router back to it.</details>
<details><summary>Blue-green vs canary?</summary>Blue-green switches all traffic at once after testing; canary shifts a small percentage first and increases gradually based on metrics.</details>
<details><summary>Biggest challenge of blue-green?</summary>Data and schema compatibility, plus the cost of duplicate environments.</details>

## Quick recap
- Two environments; deploy to idle one, switch traffic.
- Instant rollback; costs double capacity.
- Keep DB changes backward compatible.
