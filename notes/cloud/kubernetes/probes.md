# Health Probes

> kubelet checks each container with up to three probes. **Liveness** failing → restart the container. **Readiness** failing → remove from Service endpoints (no traffic). **Startup** → hold off the other probes until a slow app has started.

## Example (Spring Boot)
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
Probe kinds: `httpGet` (2xx/3xx = success), `tcpSocket`, `exec` (exit 0), `grpc`.

## What each one does
| Probe | On failure | Question it answers |
|---|---|---|
| Startup | Kill & restart if never succeeds | Has the app finished booting? |
| Liveness | Restart container | Is the process stuck/deadlocked? |
| Readiness | Stop sending traffic (no restart) | Can it serve requests right now? |

## Good practice
- **Readiness** may check critical dependencies (DB pool), so a pod that can't serve drops out.
- **Liveness** should check only the process itself. If liveness checks the DB and the DB goes down, *every* pod restarts in a loop — a self-inflicted outage.
- Use a startup probe instead of a huge `initialDelaySeconds` on liveness.
- Readiness also gates rolling updates: a new version that never becomes ready doesn't replace the old one.
- During shutdown, readiness should fail fast so traffic drains (Spring Boot does this on SIGTERM).

## Interview questions
<details><summary>Liveness vs readiness?</summary>Liveness failure restarts the container; readiness failure only removes it from load balancing. Liveness = "am I broken?", readiness = "should I get traffic?".</details>
<details><summary>Why can a bad liveness probe cause an outage?</summary>If it checks a shared dependency or times out under load, all pods fail at once and get restarted together, removing all capacity.</details>

## Quick recap
Startup protects slow boots, liveness restarts stuck processes, readiness controls traffic. Keep liveness shallow.
