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

## Interview questions
<details><summary>Task role vs execution role?</summary>The execution role lets ECS pull the image and fetch secrets/write logs; the task role is what your application code uses to call AWS APIs.</details>
<details><summary>Why use Fargate?</summary>No EC2 nodes to patch, scale or bin-pack; each task gets isolated compute and you pay only for requested CPU/memory.</details>
<details><summary>How does ECS do zero-downtime deploys?</summary>Rolling updates start new tasks, wait for ALB health checks, then drain and stop old ones; the deployment circuit breaker rolls back failures.</details>

## Quick recap
- ECR stores images; ECS or EKS schedules them; Fargate or EC2 runs them.
- Task definition = what, service = how many + load balancer.
- Prefer task IAM roles and secrets injection over baked credentials.
