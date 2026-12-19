# Project 5: Multi Server with ALB and Auto Scaling

> **Level:** Intermediate · Run the app on several EC2 instances behind an Application Load Balancer that grows and shrinks with load.

## In one line

Bake an AMI with Tomcat and the app (or a startup script that pulls the latest), use it in a launch template, put an Auto Scaling Group in two AZs behind an ALB, and scale on CPU.

## Real-life analogy

A restaurant chain that opens more counters at lunch time and closes them at night, with one host at the door sending each guest to a free counter.

## Why it exists

One server is a single point of failure. An ASG replaces broken instances and adds capacity automatically.

## How it works

1. Configure one EC2 by hand (Tomcat + app, or Docker + container) and check it.
2. Create an AMI from it (Actions, Image and templates, Create image).
3. Launch template: the AMI, t3.small, key pair, security group allowing 8080 from the ALB security group only, optional user data.
4. Target group: HTTP 8080, health check path `/app/` or `/health`.
5. ALB: internet facing, two public subnets in different AZs, listener 80 (and 443 with an ACM cert) forwarding to the target group.
6. ASG: the launch template, the same two subnets (private if you have a NAT), attach the target group, desired 2, min 2, max 4, ELB health checks.
7. Scaling policy: target tracking, average CPU 50 percent.

## Small example

```bash
#!/bin/bash
# user data: pull the latest image at boot
docker run -d --restart=always -p 8080:8080 example/webapp:latest
```

## Hands-on: more code and commands

```bash
aws autoscaling describe-auto-scaling-groups --auto-scaling-group-names web-asg --query "AutoScalingGroups[0].Instances[].{id:InstanceId,health:HealthStatus}"
aws elbv2 describe-target-health --target-group-arn <arn>
# load test to watch it scale out
sudo apt install -y apache2-utils && ab -n 200000 -c 200 http://<alb-dns>/app/
aws autoscaling start-instance-refresh --auto-scaling-group-name web-asg   # roll a new AMI
```

## Real project use

New release: build a new AMI (Packer) or image tag, update the launch template, start an instance refresh. Old instances are replaced a few at a time.

## Common mistakes

- Health check path returns 302 or 404, so instances keep getting killed.
- Instance security group open to the world instead of only the ALB.
- Forgetting to delete the ALB and ASG after the lab (they cost money).

## Interview corner

<details><summary>What happens when an instance fails?</summary>

The target group health check marks it unhealthy and the ALB stops sending traffic. With ELB health checks on, the ASG terminates it and launches a replacement from the launch template.
</details>

## Quick revision

- AMI, launch template, target group, ALB, ASG, scaling policy.
- Two AZs, SG chain ALB to instances.
- Instance refresh to roll out a new version.
