# DevOps Projects

> **Level:** Beginner · Eleven hands-on projects, each one adding a tool to the one before. Do them in order and you will have touched every common DevOps tool.

## In one line

Each project is a full pipeline from a git push to a running app, with the servers you need, the exact steps, how to check it works, the problems you will probably hit, and how to explain it in an interview.

## Real-life analogy

Like learning to cook a full meal one dish at a time: first rice, then rice with curry, then a full thali.

## Why it exists

Reading about tools is not the same as wiring them together. Interviewers ask "walk me through a pipeline you built", and these give you real answers.

## How it works

| # | Project | New tools | Servers |
| --- | --- | --- | --- |
| 1 | GitHub to Maven to Jenkins to Tomcat | Jenkins, Tomcat | 2 |
| 2 | Same, deployed by Ansible | Ansible | 3 |
| 3 | Ansible builds a Tomcat Docker image and runs it | Docker | 3 |
| 4 | Push images to Docker Hub, Ansible pulls and runs | Docker Hub | 3 |
| 5 | Many servers behind an ALB with Auto Scaling | ALB, ASG, AMI | 2 + ASG |
| 6 | Spring Boot app with Amazon RDS | RDS | 1 + RDS |
| 7 | Spring Boot + MySQL with Docker Compose | Compose | 1 |
| 8 | Spring Boot on a kubeadm cluster | Kubernetes | 3 |
| 9 | Store WARs in Nexus, deploy from Nexus to Tomcat | Nexus | 3 |
| 10 | Code quality gate with SonarQube | SonarQube | 2 |
| 11 | Full DevSecOps: Sonar, Trivy, Nexus, Docker, K8s | everything | 4 to 5 |

Before you start:

- An AWS account with a budget alert, a key pair, and a security group per role.
- A sample Java web app in your own GitHub repo (a Maven WAR app for 1 to 5 and 9, a Spring Boot jar app for 6 to 8, 10 and 11).
- The install pages under "Tool Install Guides (Ubuntu)".

## Small example

```bash
# the same smoke test ends every project
curl -s -o /dev/null -w '%{http_code}\n' http://<app-host>:<port>/<path>
```

## Hands-on: more code and commands

```bash
aws budgets create-budget --account-id <id> --budget file://budget.json --notifications-with-subscribers file://notify.json
aws ec2 stop-instances --instance-ids i-aaa i-bbb      # end of every session
```

## Real project use

Pick two or three of these, write a short README with a diagram for each in your GitHub, and keep screenshots of the running pipeline.

## Common mistakes

- Leaving instances, NAT gateways, RDS or ALBs running overnight.
- Using one giant security group open to everything.

## Interview corner

<details><summary>Walk me through a CI/CD pipeline you built.</summary>

Pick one project and say: the trigger (webhook on push), the build (Maven with tests), the quality step (SonarQube gate), the artifact (Nexus or an image tag), the deploy (Ansible or Kubernetes), and how you verified and rolled back.
</details>

## Quick revision

- 1 to 4: Jenkins, Tomcat, Ansible, Docker.
- 5 to 8: AWS scaling, RDS, Compose, Kubernetes.
- 9 to 11: Nexus, SonarQube, full DevSecOps.
