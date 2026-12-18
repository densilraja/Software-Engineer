# Containers on AWS: ECR, ECS, Fargate, EKS

> AWS gives you a registry (**ECR**) and two orchestrators: **ECS** (AWS-native, simpler) and **EKS** (managed Kubernetes). Either can run on EC2 instances you manage or on **Fargate**, where AWS runs the servers.

## The pieces
| Service | Role |
|---|---|
| **ECR** | Private Docker image registry, image scanning, lifecycle rules |
| **ECS** | Orchestrator: task definitions, services, scheduling |
| **EKS** | Managed Kubernetes control plane |
| **Fargate** | Serverless compute for ECS/EKS: pay per vCPU/GB per second |
| App Runner | Simplest: source/image → HTTPS service |

## ECS vocabulary
| Term | Kubernetes equivalent |
|---|---|
| Task definition (image, CPU/mem, ports, env, IAM role) | Pod spec |
| Task | Pod |
| Service (desired count, ALB, rolling/blue-green deploy) | Deployment + Service |
| Cluster | Cluster |
| Capacity provider (Fargate / Fargate Spot / ASG) | Node group / Karpenter |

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

## Deploy flow
```text
git push → CI builds image → push to ECR (tag = git sha)
        → register new task definition revision
        → update service → rolling deploy behind ALB (min healthy 100%, max 200%)
        → circuit breaker rolls back if new tasks fail health checks
```

## ECS vs EKS, EC2 vs Fargate
| Choose | When |
|---|---|
| ECS | AWS-only, small team, want simplicity |
| EKS | Kubernetes skills/tools (Helm, operators), multi-cloud portability |
| Fargate | No node management, spiky or small workloads |
| EC2 launch type | GPUs, daemon-heavy workloads, cheapest at steady high utilisation |

## Real-world view
Spring Boot microservices on ECS Fargate in private subnets, one ALB with path rules, task IAM roles for S3/SQS access, images scanned in ECR, service auto scaling on CPU and request count.

## Hands-on: push an image to ECR and run it on ECS Fargate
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

## Interview questions
<details><summary>Task role vs execution role?</summary>The execution role lets ECS pull the image and fetch secrets/write logs; the task role is what your application code uses to call AWS APIs.</details>
<details><summary>Why use Fargate?</summary>No EC2 nodes to patch, scale or bin-pack; each task gets isolated compute and you pay only for requested CPU/memory.</details>
<details><summary>How does ECS do zero-downtime deploys?</summary>Rolling updates start new tasks, wait for ALB health checks, then drain and stop old ones; the deployment circuit breaker rolls back failures.</details>

## Quick recap
- ECR stores images; ECS or EKS schedules them; Fargate or EC2 runs them.
- Task definition = what, service = how many + load balancer.
- Prefer task IAM roles and secrets injection over baked credentials.
