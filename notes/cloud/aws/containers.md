# ECS, EKS, Fargate & ECR

> **Level:** Intermediate · AWS gives you a registry (ECR) and two orchestrators: ECS (AWS-native, simpler) and EKS (managed Kubernetes).

## In one line

AWS gives you a registry (ECR) and two orchestrators: ECS (AWS-native, simpler) and EKS (managed Kubernetes).

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **ECS, EKS, Fargate & ECR**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** AWS gives you a registry (ECR) and two orchestrators: ECS (AWS-native, simpler) and EKS (managed Kubernetes).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Rolling deploy**

1. **CI pipeline** → **ECR** (`docker push :1.4.2`): CI builds the image, tags it with the version/git sha and pushes it.
2. **CI pipeline** → **ECS service** (`new task def rev 12`): A new task definition revision points at the new image.
3. **ECS service** → **task v1.4.2**, **task v1.4.2** (`start tasks`): With max 200%, new tasks start alongside old ones.
4. **ECR** → **task v1.4.2** (`pull image`): The execution role pulls from ECR and fetches secrets.
5. **ALB** → **task v1.4.2**, **task v1.4.2** (`health checks pass`): New tasks register and start getting traffic.
6. **ALB** → **task v1.4.1**, **task v1.4.1** (`drain`): Old tasks are deregistered; in-flight requests finish.
7. **ECS service** → **task v1.4.1**, **task v1.4.1** (`stop v1.4.1`): Deploy complete with zero downtime.

**Circuit breaker**

8. **ECS service** → **task v1.4.2** (`start v1.4.3`): A bad release is deployed.
9. **task v1.4.2** (`crash on startup`): Missing config: the container exits.
10. **ECS service** → **task v1.4.2** (`retry …fails`): Repeated failures trip the deployment circuit breaker.
11. **ECS service** → **task v1.4.1**, **task v1.4.1** (`roll back to rev 12`): The service returns to the last working revision; old tasks kept serving throughout.

## Small example

```json
{
  "family": "orders",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512", "memory": "1024",
  "taskRoleArn": "arn:aws:iam::123:role/orders-task",
  "containerDefinitions": [{
    "name": "orders",
    "image": "123.dkr.ecr.ap-south-1.amazonaws.com/orders:1.4.2",
    "portMappings": [{ "containerPort": 8080 }],
    "secrets": [{ "name": "DB_PASSWORD", "valueFrom": "arn:aws:secretsmanager:...:orders-db" }],
    "logConfiguration": { "logDriver": "awslogs", "options": { "awslogs-group": "/ecs/orders" } }
  }]
}
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Deploy flow

```text
git push → CI builds image → push to ECR (tag = git sha)
        → register new task definition revision
        → update service → rolling deploy behind ALB (min healthy 100%, max 200%)
        → circuit breaker rolls back if new tasks fail health checks
```

### push an image to ECR and run it on ECS Fargate

**Console steps**
1. ECR → **Create repository** `orders` → enable *scan on push*.
2. Click **View push commands** and run them locally (login, build, tag, push).
3. ECS → **Clusters** → Create `shop` → infrastructure **AWS Fargate**.
4. ECS → **Task definitions** → Create → Fargate, 0.5 vCPU / 1 GB → container `orders`, image URI from ECR, port 8080, env vars and secrets (from Secrets Manager), log driver awslogs.
5. Cluster → **Services** → Create → task definition `orders` → desired tasks 2 → VPC `shop`, **private subnets**, security group `app-sg`.
6. Load balancing → *Application Load Balancer* → existing `shop-alb` → new target group (target type **IP**), health check `/actuator/health`.
7. Service auto scaling → target tracking CPU 60%, min 2, max 10.
8. Deploy a new version: push a new tag, then Service → *Update* → *Force new deployment* (or register a new task definition revision).

**Commands**
```bash
ACCOUNT=123456789012; REGION=ap-south-1; REPO=$ACCOUNT.dkr.ecr.$REGION.amazonaws.com/orders
aws ecr create-repository --repository-name orders --image-scanning-configuration scanOnPush=true
aws ecr get-login-password --region $REGION | docker login --username AWS --password-stdin $ACCOUNT.dkr.ecr.$REGION.amazonaws.com
docker build -t orders:1.5.0 .
docker tag orders:1.5.0 $REPO:1.5.0
docker push $REPO:1.5.0

aws ecs create-cluster --cluster-name shop
aws ecs register-task-definition --cli-input-json file://taskdef.json
aws ecs create-service --cluster shop --service-name orders --task-definition orders:7 \
  --desired-count 2 --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[subnet-priv-a,subnet-priv-b],securityGroups=[$APP_SG],assignPublicIp=DISABLED}" \
  --load-balancers "targetGroupArn=$TG,containerName=orders,containerPort=8080"
aws ecs update-service --cluster shop --service orders --force-new-deployment
aws ecs execute-command --cluster shop --task <task-id> --container orders --interactive --command "/bin/sh"
```
EKS equivalent: `eksctl create cluster --name shop --region ap-south-1 --nodegroup-name ng --node-type t3.medium --nodes 2`, then `kubectl apply -f k8s/`.

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **ECS, EKS, Fargate & ECR** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **ECS, EKS, Fargate & ECR** locally.
- Copying a snippet from the internet without checking how **ECS, EKS, Fargate & ECR** behaves under real production load.

## Interview corner

<details><summary>Task role vs execution role?</summary>
The execution role lets ECS pull the image and fetch secrets/write logs; the task role is what your application code uses to call AWS APIs.
</details>

<details><summary>Why use Fargate?</summary>
No EC2 nodes to patch, scale or bin-pack; each task gets isolated compute and you pay only for requested CPU/memory.
</details>

<details><summary>How does ECS do zero-downtime deploys?</summary>
Rolling updates start new tasks, wait for ALB health checks, then drain and stop old ones; the deployment circuit breaker rolls back failures.
</details>

## Quick revision

- **What it is:** AWS gives you a registry (ECR) and two orchestrators: ECS (AWS-native, simpler) and EKS (managed Kubernetes).
- ECR stores images; ECS or EKS schedules them; Fargate or EC2 runs them.
- Task definition = what, service = how many + load balancer.
- Prefer task IAM roles and secrets injection over baked credentials.
- **Watch out:** Skipping the basics of ECS, EKS, Fargate & ECR and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Service | Role |
|---|---|
| **ECR** | Private Docker image registry, image scanning, lifecycle rules |
| **ECS** | Orchestrator: task definitions, services, scheduling |
| **EKS** | Managed Kubernetes control plane |
| **Fargate** | Serverless compute for ECS/EKS: pay per vCPU/GB per second |
| App Runner | Simplest: source/image → HTTPS service |

</details>
