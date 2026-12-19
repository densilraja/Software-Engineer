# EC2

> **Level:** Beginner · EC2 gives you virtual servers (instances) in minutes.

## In one line

EC2 gives you virtual servers (instances) in minutes.

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **EC2**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** EC2 gives you virtual servers (instances) in minutes.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Launch & boot**

1. **You / ASG** → **Launch template** (`launch from template`): A launch template captures everything: AMI, instance type, subnet, security group, IAM role, user data.
2. **Launch template** → **Physical host** (`place on host`): EC2 picks a physical host in the chosen AZ.
3. **AMI** → **EBS root volume** (`copy image to root volume`): The AMI's snapshot becomes the instance's root EBS volume.
4. **EBS root volume** → **EC2 instance** (`attach & boot`): State: pending.
5. **User data** → **EC2 instance** (`cloud-init runs script`): On first boot, user data installs Java, pulls the jar from S3 (using the instance role) and starts the service.
6. **EC2 instance** (`running`): State: running.
7. **Security group** → **EC2 instance** (`allow 8080 from ALB SG`): The security group only lets the load balancer in.
8. **ALB** → **EC2 instance** (`GET /health → 200`): Once health checks pass, the ALB starts sending real traffic.

**Stop vs terminate**

9. **You / ASG** → **EC2 instance** (`StopInstances`): Stop: the VM shuts down, compute billing stops.
10. **EBS root volume** (`EBS kept (still billed)`): The root EBS volume and data survive.
11. **You / ASG** → **EC2 instance** (`TerminateInstances`): Terminate: the instance is gone for good…
12. **EBS root volume** (`root volume deleted`): …and by default the root volume is deleted too.

## Small example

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

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### launch an EC2 instance and run a Spring Boot app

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

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **EC2** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **EC2** locally.
- Copying a snippet from the internet without checking how **EC2** behaves under real production load.

## Interview corner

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

## Quick revision

- **What it is:** EC2 gives you virtual servers (instances) in minutes.
- **Stop:** EBS root kept, instance store lost, no compute charge, may move to new hardware, public IP changes (use an **Elastic IP** or a load balancer).
- **Hibernate:** RAM saved to EBS for fast resume.
- **Terminate:** gone; root volume deleted by default.
- Private IP always; public IP optional (changes on stop/start).

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
