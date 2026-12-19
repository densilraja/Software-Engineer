# Health Probes

> **Level:** Intermediate · kubelet checks each container with up to three probes.

## In one line

kubelet checks each container with up to three probes.

## Real-life analogy

Think of a pilot's pre-flight check: or a quick 'Are you awake?' tap on a friend's shoulder before handing them an urgent call.

## Why it exists

- **Without it:** Without **Health Probes**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** kubelet checks each container with up to three probes.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Healthy boot**

1. **kubelet** → **startupProbe** (`every 5s, up to 30×`): Until startup succeeds, liveness/readiness are paused, so a slow JVM isn't killed.
2. **startupProbe** → **orders container** (`200 OK at 40s`): Startup succeeded.
3. **kubelet** → **readinessProbe** (`now check readiness`): Now check readiness
4. **readinessProbe** → **Service endpoints** (`add pod to endpoints`): Only now does the pod receive traffic.

**DB down (readiness)**

5. **readinessProbe** → **orders container** (`/readiness → 503`): The orders database has a 2 minute failover. The DB pool fails, so readiness returns 503.
6. **readinessProbe** → **Service endpoints** (`remove from endpoints`): Traffic stops going to this pod.
7. **livenessProbe** → **orders container** (`/liveness → 200`): Liveness doesn't check the DB, so the pod isn't restarted pointlessly.

**Deadlock (liveness)**

8. **livenessProbe** → **orders container** (`timeout ×3`): The process is stuck: liveness fails 3 times.
9. **kubelet** → **Restart container** (`kill & restart`): Kubelet restarts the container; startup probe runs again.
10. **Restart container** → **orders container** (`fresh process`): Self-healed.

## Small example

```yaml
containers:
  - name: app
    startupProbe:
      httpGet: { path: /actuator/health/liveness, port: 8080 }
      periodSeconds: 5
      failureThreshold: 30          # up to 150s to start
    livenessProbe:
      httpGet: { path: /actuator/health/liveness, port: 8080 }
      periodSeconds: 10
      failureThreshold: 3
    readinessProbe:
      httpGet: { path: /actuator/health/readiness, port: 8080 }
      periodSeconds: 5
      failureThreshold: 2
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Use a startup probe instead of a huge `initialDelaySeconds` on liveness.
- Readiness also gates rolling updates: a new version that never becomes ready doesn't replace the old one.
- During shutdown, readiness should fail fast so traffic drains (Spring Boot does this on SIGTERM).

## Interview corner

<details><summary>Liveness vs readiness?</summary>
Liveness failure restarts the container; readiness failure only removes it from load balancing. Liveness = "am I broken?", readiness = "should I get traffic?".
</details>

<details><summary>Why can a bad liveness probe cause an outage?</summary>
If it checks a shared dependency or times out under load, all pods fail at once and get restarted together, removing all capacity.
</details>

<details><summary>Explain Health Probes in simple words.</summary>
kubelet checks each container with up to three probes. Think of it like this: Think of a pilot's pre-flight check, or a quick 'Are you awake?' tap on a friend's shoulder before handing them an urgent call.
</details>

## Quick revision

- **What it is:** kubelet checks each container with up to three probes.
- **Readiness** may check critical dependencies (DB pool), so a pod that can't serve drops out.
- **Liveness** should check only the process itself. If liveness checks the DB and the DB goes down, *every* pod restarts in a loop: a self-inflicted outage.
- Use a startup probe instead of a huge `initialDelaySeconds` on liveness.
- Readiness also gates rolling updates: a new version that never becomes ready doesn't replace the old one.

<details><summary>Quick comparison table (extra reference)</summary>

| Probe | On failure | Question it answers |
|---|---|---|
| Startup | Kill & restart if never succeeds | Has the app finished booting? |
| Liveness | Restart container | Is the process stuck/deadlocked? |
| Readiness | Stop sending traffic (no restart) | Can it serve requests right now? |

</details>
