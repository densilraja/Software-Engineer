# Deploying to AWS (EC2 Guide)

> A practical deployment plan for the Zepto clone on AWS: start with one EC2 instance running Docker Compose, then move pieces to managed services as traffic grows.

## In one line

Launch an EC2 instance, install Docker, copy `docker-compose.yml` and `.env`, pull images from GHCR, put HTTPS in front, and back up MySQL; later swap MySQL for RDS, Redis for ElastiCache, local uploads for S3 and the box for ECS behind an ALB.

## Stage 1: one EC2 instance

```bash
# 1. Launch: Ubuntu 24.04, t3.medium (2 vCPU, 4 GB), 30 GB gp3
#    Security group: 22 from your IP only, 80 and 443 from anywhere. Nothing else.

# 2. Install Docker
sudo apt-get update && sudo apt-get install -y ca-certificates curl
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker ubuntu && newgrp docker

# 3. Get the compose file and secrets onto the box
git clone https://github.com/<you>/Zepto-Clone-Enterprise-E-Commerce-Platform.git zepto
cd zepto && cp .env.example .env && nano .env      # real secrets, PUBLIC_URL=https://shop.example.com

# 4. Run
docker compose up -d --build        # or pull release images from GHCR
docker compose ps
docker compose logs -f backend
```

## HTTPS in front

Option A, simplest: Caddy on the host gets Let's Encrypt certificates automatically.

```text
shop.example.com {
    reverse_proxy localhost:3000
}
```

Option B: an Application Load Balancer with an ACM certificate forwarding to port 3000 on the instance. Needed anyway once you have more than one instance.

## Production checklist

| Item | How |
| --- | --- |
| Secrets | `.env` with `chmod 600`, or AWS Secrets Manager / SSM Parameter Store |
| Rotate leaked keys | the keys listed in `SECURITY.md` |
| Razorpay webhook | point it at `https://shop.example.com/api/v1/payments/webhook` |
| Real SMTP | SES or another provider via `MAIL_HOST`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_SMTP_AUTH=true`, `MAIL_STARTTLS=true` |
| Images | `STORAGE_TYPE=S3`, `S3_BUCKET`, instance role with `s3:PutObject` and `GetObject` |
| Backups | nightly `mysqldump` to S3, or EBS snapshots |
| Monitoring | `--profile monitoring`, CloudWatch agent for disk and memory |
| Updates | `docker compose pull && docker compose up -d` after each release tag |

```bash
# nightly backup (cron)
docker compose exec -T mysql mysqldump -u root -p"$MYSQL_ROOT_PASSWORD" zepto \
  | gzip > /backups/zepto-$(date +%F).sql.gz && aws s3 cp /backups/ s3://zepto-backups/ --recursive
```

## Stage 2: managed services

```text
Route 53 -> ALB (ACM TLS) -> ECS Fargate service (2+ backend tasks, frontend tasks)
                                   |            |              |
                              RDS MySQL   ElastiCache Redis   S3 (images)
                              (Multi-AZ)                       SES (email)
```

| Swap | Change in the app |
| --- | --- |
| MySQL to RDS | `DB_URL` only |
| Redis to ElastiCache | `REDIS_HOST` only |
| Disk to S3 | `STORAGE_TYPE=S3` (already supported by `S3FileStorageService`) |
| One box to ECS | same images; health checks already defined; JWT is stateless |

Things to fix before running several backend instances: Redis pub/sub for SSE fan-out, ShedLock (or SKIP LOCKED) for the expiry and outbox jobs.

## Interview corner

<details><summary>Why start with one EC2 and Compose instead of Kubernetes?</summary>

Cost and simplicity. One t3.medium handles a demo or a small shop, and the same images move to ECS or EKS unchanged. Kubernetes adds a control plane and lots of YAML that a small project does not need yet.
</details>

<details><summary>What would you put in a security group?</summary>

Inbound: 443 (and 80 for redirects) from anywhere, 22 only from my IP or not at all (use SSM Session Manager). MySQL, Redis and 8080/8081 never open to the internet; they stay on the Docker network or in private subnets.
</details>

## Quick revision

- Stage 1: EC2 + Docker Compose + Caddy/ALB for TLS + backups to S3.
- Only 80/443 public; secrets in `.env` (600) or Secrets Manager.
- Stage 2: ALB + ECS Fargate + RDS + ElastiCache + S3 + SES; config-only changes.
- Before scaling out: SSE fan-out via Redis, single-runner scheduled jobs.
