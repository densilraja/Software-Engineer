# Compute Engine, Cloud Run & GKE

> **Level:** Beginner · Pick Compute Engine for VMs (EC2), Cloud Run for stateless HTTP containers with scale-to-zero, and GKE for full Kubernetes clusters (EKS).

## In one line

Pick Compute Engine for VMs (EC2), Cloud Run for stateless HTTP containers with scale-to-zero, and GKE for full Kubernetes clusters (EKS).

## Real-life analogy

**Compute Engine** is renting an empty truck you drive yourself. **GKE** is a managed shipping port. **Cloud Run** is calling an Uber — you only pay for the exact seconds it moves.

## Why it exists

- **Without it:** Teams spin up a full 3-node Kubernetes cluster just to host one tiny webhook receiver that gets 10 requests a day.
- **With it:** Small stateless APIs run on Cloud Run for pennies; complex microservice fleets run on GKE Autopilot.

## How it works

Each numbered step below matches one move in the animation above.

1. **Workload** → **Cloud Run** (`stateless HTTP`): Fastest ops-free option for REST APIs.
2. **Workload** → **GKE** (`microservices`): Full K8s control for complex fleets.
3. **Workload** → **Compute Engine** (`legacy VM`): Full OS control when containers don't fit.

## Small example

```bash
# Create a GKE Autopilot cluster (Google manages nodes & scaling)
gcloud container clusters create-auto prod-cluster --region asia-south1
# Fetch kubeconfig credentials
gcloud container clusters get-credentials prod-cluster --region asia-south1
```

**Expected output:** Updates `~/.kube/config` so `kubectl get pods` talks directly to your GKE cluster.

## Real project use

Our webhook receiver and PDF invoice generator run on Cloud Run (scaling to 0 at night), while our core Kafka-driven order services run on GKE.

## Common mistakes

- Leaving `min-instances = 0` on a latency-sensitive Java API in Cloud Run — cold starts take 2–4 seconds! Set `--min-instances=1` in prod.
- Running stateful databases inside ephemeral Cloud Run containers instead of Cloud SQL / Firestore.
- Forgetting to pick GKE Autopilot vs Standard (Autopilot charges per pod vCPU/RAM and removes node patching).

## Interview corner

<details><summary>What is the difference between GKE Standard and GKE Autopilot?</summary>
In Standard you manage node pools and pay per VM. In Autopilot Google manages nodes, upgrades, and security hardening automatically and you pay only for running pod CPU/RAM requests.
</details>

<details><summary>How do you avoid Java cold starts on Cloud Run?</summary>
Set `--min-instances=1` for production services (and optionally use GraalVM native image or CRaC).
</details>

<details><summary>When should you use GKE instead of Cloud Run?</summary>
When you need long-running Kafka consumers, custom networking/service meshes, DaemonSets, StatefulSets, or multi-container pods.
</details>

## Quick revision

- **Compute Engine:** GCP's virtual machines (AWS EC2 equivalent).
- **Cloud Run:** Serverless containers; auto-HTTPS; set `--min-instances=1` to avoid cold starts.
- **GKE Autopilot:** Managed K8s where Google handles nodes and you pay per pod.
- **Artifact Registry:** GCP's Docker, Maven, and npm private registry (replaces legacy GCR).
- **Rule of thumb:** Stateless HTTP API → Cloud Run; full microservices/Kafka → GKE.
