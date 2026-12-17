# StatefulSets, DaemonSets & Jobs

> Deployments suit stateless, interchangeable pods. Other workload controllers cover other shapes: **StatefulSet** (stable identity + own disk), **DaemonSet** (one pod per node), **Job / CronJob** (run to completion).

## StatefulSet
```yaml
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
Guarantees:
- **Stable names**: `kafka-0`, `kafka-1`, `kafka-2`; DNS `kafka-0.kafka-headless`.
- **Stable storage**: each gets its own PVC (`data-kafka-0`), re-attached when the pod is rescheduled.
- **Ordered** create (0→1→2) and reverse-ordered delete/update (by default).
Used for databases, Kafka, ZooKeeper, Elasticsearch — though managed services or operators are often better.

## DaemonSet
Runs one pod on every (matching) node, and automatically on new nodes: log agents (Fluent Bit), node-exporter, CNI, kube-proxy, CSI drivers.

## Job & CronJob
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

## Choosing
| Need | Use |
|---|---|
| Stateless web/API | Deployment |
| Stable identity + per-replica disk | StatefulSet |
| One per node | DaemonSet |
| Batch / migration / one-off | Job |
| Scheduled | CronJob |

## Interview questions
<details><summary>Why not run a database as a Deployment?</summary>Replicas would share or lose disks and have random names; databases need stable identities and their own persistent volume, which StatefulSet provides.</details>
<details><summary>What happens to the PVC when a StatefulSet scales down?</summary>By default it is kept, so scaling back up re-attaches the same data (configurable with persistentVolumeClaimRetentionPolicy).</details>

## Quick recap
StatefulSet = sticky name + own disk + order; DaemonSet = per node; Job/CronJob = finish the work, optionally on schedule.
