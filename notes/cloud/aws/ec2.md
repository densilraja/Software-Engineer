# EC2 (Elastic Compute Cloud)

> EC2 gives you **virtual servers (instances)** in minutes. You choose the image (AMI), size (instance type), network (VPC/subnet/security group), storage (EBS) and pay per second.

## Launching an instance: the pieces
| Piece | What you choose |
|---|---|
| **AMI** (Amazon Machine Image) | OS + pre-installed software (Amazon Linux 2023, Ubuntu, your golden image) |
| **Instance type** | CPU/memory/network: `t3.micro`, `m7g.large`, `c7i.xlarge`… |
| **Key pair** | SSH key (or use **SSM Session Manager**, no open port 22) |
| **Network** | VPC, subnet (→ AZ), public IP or not |
| **Security group** | Instance firewall rules |
| **Storage** | Root EBS volume size/type + extra volumes |
| **IAM role** (instance profile) | Permissions for the app |
| **User data** | Script that runs on first boot |
| **Launch template** | Saves all of the above for reuse (Auto Scaling) |

```bash
#!/bin/bash
# user data: bootstrap a Spring Boot app on first boot
dnf install -y java-21-amazon-corretto
aws s3 cp s3://acme-artifacts/orders-1.4.2.jar /opt/app.jar
cat >/etc/systemd/system/orders.service <<EOF
[Service]
ExecStart=/usr/bin/java -jar /opt/app.jar
Restart=always
EOF
systemctl enable --now orders
```

## Instance types
Name format: `m7g.xlarge` → family **m** (general purpose), generation **7**, **g** = Graviton (ARM), size **xlarge**.
| Family | Optimised for | Example use |
|---|---|---|
| **t** (burstable) | Baseline CPU with credits | Dev, small sites |
| **m** | Balanced | Most app servers |
| **c** | Compute | CPU-heavy APIs, batch, encoding |
| **r / x** | Memory | Caches, in-memory DBs |
| **i / d** | Storage I/O | Databases, Kafka |
| **g / p / inf / trn** | GPU / ML accelerators | ML training and inference |
Graviton (ARM) instances usually give ~20–40% better price-performance for Java apps.

## Pricing models
| Model | Discount | Use for |
|---|---|---|
| **On-Demand** | – | Unpredictable, short-term |
| **Savings Plans / Reserved Instances** | up to ~72% | Steady baseline (1–3 year commitment) |
| **Spot** | up to ~90% | Interruptible: CI runners, batch, stateless workers (2-minute warning) |
| **Dedicated Hosts / Instances** | – | Licensing, compliance |

## Instance life cycle
`pending → running → stopping → stopped → (start) → running` · `shutting-down → terminated`.
- **Stop:** EBS root kept, instance store lost, no compute charge, may move to new hardware, public IP changes (use an **Elastic IP** or a load balancer).
- **Hibernate:** RAM saved to EBS for fast resume.
- **Terminate:** gone; root volume deleted by default.

## Networking facts
- Private IP always; public IP optional (changes on stop/start).
- Placement groups: **cluster** (low latency, same rack), **spread** (separate hardware), **partition** (Kafka/HDFS).
- Enhanced networking (ENA) for high bandwidth.

## Access and operations
- Prefer **SSM Session Manager** over SSH: no inbound ports, IAM-controlled, logged.
- **IMDSv2** (token-based metadata) to block SSRF credential theft.
- Monitoring via CloudWatch (CPU, network, status checks); memory/disk need the CloudWatch agent.
- Patch with SSM Patch Manager or bake new AMIs (immutable infrastructure).

## Should you use EC2?
| EC2 | Alternatives |
|---|---|
| Full OS control, special software, long-running servers, lift-and-shift | Containers (ECS/EKS on Fargate), Lambda, Elastic Beanstalk / App Runner when you'd rather not manage servers |

## Hands-on: launch an EC2 instance and run a Spring Boot app
**Console steps**
1. EC2 → **Launch instance** → Name `orders-app`.
2. AMI: **Amazon Linux 2023**. Instance type: `t3.micro` (free tier eligible in many accounts).
3. Key pair: create `orders-key` (download the .pem), or skip it and use **Session Manager**.
4. Network settings → Edit → VPC `shop`, a **public subnet** for a lab, auto-assign public IP **Enable**, security group allowing 8080 (and 22 only from *My IP*).
5. Advanced → IAM instance profile `orders-ec2-role`. **User data**: paste the script below.
6. Launch → open `http://<public-ip>:8080/actuator/health`.

**User data script**
```bash
#!/bin/bash
dnf install -y java-21-amazon-corretto-headless
aws s3 cp s3://acme-artifacts/orders-1.4.2.jar /opt/orders.jar
cat > /etc/systemd/system/orders.service <<'UNIT'
[Unit]
Description=Orders service
After=network.target
[Service]
ExecStart=/usr/bin/java -Xmx512m -jar /opt/orders.jar
Restart=always
User=ec2-user
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload && systemctl enable --now orders
```

**AWS CLI**
```bash
AMI=$(aws ssm get-parameter --name /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64 \
      --query Parameter.Value --output text)
aws ec2 run-instances --image-id $AMI --instance-type t3.micro \
  --subnet-id $PUB --security-group-ids $APP_SG \
  --iam-instance-profile Name=orders-ec2-role \
  --user-data file://userdata.sh \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=orders-app}]'

aws ec2 describe-instances --filters Name=tag:Name,Values=orders-app \
  --query "Reservations[].Instances[].[InstanceId,State.Name,PublicIpAddress]" --output table
aws ssm start-session --target i-0abc123def4567890      # shell without SSH keys
aws ec2 stop-instances --instance-ids i-0abc123def4567890
aws ec2 terminate-instances --instance-ids i-0abc123def4567890
```

## Interview questions
<details><summary>Stop vs terminate vs hibernate?</summary>
Stop shuts down but keeps EBS volumes (no compute cost). Terminate deletes the instance (and root volume by default). Hibernate saves RAM to EBS for a fast resume.
</details>
<details><summary>How do you give an EC2 app access to other AWS services?</summary>
Attach an IAM role through an instance profile; the SDK picks up temporary credentials from instance metadata.
</details>
<details><summary>When would you use Spot instances?</summary>
For fault-tolerant, interruptible work: batch jobs, CI builds, stateless workers in an Auto Scaling group with mixed instances.
</details>
<details><summary>What is user data?</summary>
A script passed at launch that runs on first boot (via cloud-init) to install and configure software.
</details>
<details><summary>Why does an instance's public IP change after stop/start?</summary>
Auto-assigned public IPs are released on stop. Use an Elastic IP or, better, put the instance behind a load balancer or DNS.
</details>

## Quick recap
AMI + type + network + SG + storage + role + user data → instance · families m/c/r/t/g · On-Demand, Savings Plans, Spot · stop keeps EBS, terminate deletes · SSM instead of SSH · use launch templates for Auto Scaling.
