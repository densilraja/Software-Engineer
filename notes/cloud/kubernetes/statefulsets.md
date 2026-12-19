# StatefulSets, DaemonSets & Jobs

> **Level:** Advanced · Deployments suit stateless, interchangeable pods.

## In one line

Deployments suit stateless, interchangeable pods.

## Real-life analogy

Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power cut never wipes it out.

## Why it exists

- **Without it:** Without **StatefulSets, DaemonSets & Jobs**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Deployments suit stateless, interchangeable pods.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Ordered start**

1. **StatefulSet kafka** → **kafka-0** (`create kafka-0`): Pods are created one at a time, in order.
2. **kafka-0** → **data-kafka-0** (`own PVC`): VolumeClaimTemplates gives each pod its own claim.
3. **StatefulSet kafka** → **kafka-1** (`kafka-0 Ready → create kafka-1`): The next pod starts only when the previous is Ready.
4. **kafka-1** → **data-kafka-1** (`own PVC`): Own PVC
5. **StatefulSet kafka** → **kafka-2** (`create kafka-2`): Create kafka-2
6. **kafka-2** → **data-kafka-2** (`own PVC`): Each broker has a stable DNS name for peers and clients.

**Pod replaced**

7. **kafka-1** (`node fails`): Kafka-1 is lost.
8. **StatefulSet kafka** → **kafka-1** (`recreate kafka-1 (same name)`): Unlike a Deployment, it comes back with the same identity…
9. **kafka-1** → **data-kafka-1** (`re-attach data-kafka-1`): …and the same disk, so it rejoins with its data.

## Small example

```yaml
# Minimal example: StatefulSets, DaemonSets & Jobs
apiVersion: apps/v1
kind: StatefulSet
metadata: { name: kafka }
spec:
  serviceName: kafka-headless
  replicas: 3
  selector: { matchLabels: { app: kafka } }
  template: { metadata: { labels: { app: kafka } }, spec: { containers: [{ name: kafka, image: apache/kafka:3.8.0 }] } }
  volumeClaimTemplates:
    - metadata: { name: data }
      spec: { accessModes: [ReadWriteOnce], resources: { requests: { storage: 100Gi } } }
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Job & CronJob

```yaml
apiVersion: batch/v1
kind: CronJob
metadata: { name: nightly-report }
spec:
  schedule: "30 1 * * *"
  concurrencyPolicy: Forbid
  jobTemplate:
    spec:
      backoffLimit: 3
      template:
        spec:
          restartPolicy: OnFailure
          containers: [{ name: report, image: ghcr.io/acme/report:2.0 }]
```
Job: run pods until `completions` succeed (with `parallelism`), retry up to `backoffLimit`. CronJob: create a Job on a schedule.

## Real project use

When running **dozens of microservices** across many cloud servers, Kubernetes uses this to keep them healthy and scaled.

## Common mistakes

- Skipping the basics of **StatefulSets, DaemonSets & Jobs** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **StatefulSets, DaemonSets & Jobs** locally.
- Copying a snippet from the internet without checking how **StatefulSets, DaemonSets & Jobs** behaves under real production load.

## Interview corner

<details><summary>Why not run a database as a Deployment?</summary>
Replicas would share or lose disks and have random names; databases need stable identities and their own persistent volume, which StatefulSet provides.
</details>

<details><summary>What happens to the PVC when a StatefulSet scales down?</summary>
By default it is kept, so scaling back up re-attaches the same data (configurable with persistentVolumeClaimRetentionPolicy).
</details>

<details><summary>Explain StatefulSets, DaemonSets & Jobs in simple words.</summary>
Deployments suit stateless, interchangeable pods. Think of it like this: Think of it like writing your shop's daily sales in a physical ledger (disk) instead of only keeping the total in your head (RAM): so a nap or power…
</details>

## Quick revision

- **What it is:** Deployments suit stateless, interchangeable pods.
- **Stable names**: `kafka-0`, `kafka-1`, `kafka-2`; DNS `kafka-0.kafka-headless`.
- **Stable storage**: each gets its own PVC (`data-kafka-0`), re-attached when the pod is rescheduled.
- **Ordered** create (0→1→2) and reverse-ordered delete/update (by default).
- **Watch out:** Skipping the basics of StatefulSets, DaemonSets & Jobs and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Need | Use |
|---|---|
| Stateless web/API | Deployment |
| Stable identity + per-replica disk | StatefulSet |
| One per node | DaemonSet |
| Batch / migration / one-off | Job |
| Scheduled | CronJob |

</details>
