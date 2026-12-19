# AWS vs Azure Service Map

> **Level:** Beginner · If you know AWS, this table gets you productive on Azure in an afternoon.

## In one line

Most AWS services have a close Azure match; the concepts transfer, the names, CLI and some limits change.

## Real-life analogy

Driving in another country: same car, steering wheel on the other side and different road signs.

## Why it exists

Interviewers ask "have you used Azure?" Explaining the mapping shows you understand the concepts, not just one console.

## How it works

| Need | AWS | Azure |
| --- | --- | --- |
| Account structure | Organization, account | Tenant, management group, subscription, resource group |
| Identity | IAM users, roles | Entra ID, RBAC, managed identity |
| VM | EC2 | Virtual Machines |
| Auto scaling | Auto Scaling Group | VM Scale Sets |
| Object storage | S3 | Blob Storage |
| Block disk | EBS | Managed Disks |
| File share | EFS | Azure Files |
| Network | VPC, subnet | VNet, subnet |
| Firewall | Security group, NACL | NSG |
| L7 load balancer | ALB | Application Gateway |
| L4 load balancer | NLB | Azure Load Balancer |
| CDN, global entry | CloudFront | Front Door, Azure CDN |
| DNS | Route 53 | Azure DNS |
| PaaS web | Elastic Beanstalk | App Service |
| Functions | Lambda | Azure Functions |
| Kubernetes | EKS | AKS |
| Registry | ECR | ACR |
| SQL DB | RDS, Aurora | Azure SQL, Azure Database for MySQL / PostgreSQL |
| NoSQL | DynamoDB | Cosmos DB |
| Queue, topics | SQS, SNS | Queue Storage, Service Bus, Event Grid |
| Streaming | Kinesis, MSK | Event Hubs |
| Secrets | Secrets Manager, KMS | Key Vault |
| Monitoring | CloudWatch | Azure Monitor, Log Analytics, App Insights |
| IaC | CloudFormation | ARM templates, Bicep |
| CI/CD | CodePipeline | Azure DevOps Pipelines |
| CLI | aws | az |

## Small example

"Create an S3 bucket" becomes "create a storage account and a blob container".

## Hands-on: more code and commands

```bash
aws s3 mb s3://demo-bucket        ;  az storage container create --account-name stdemo -n demo --auth-mode login
aws ec2 describe-instances        ;  az vm list -o table
aws eks update-kubeconfig -n c1   ;  az aks get-credentials -g rg -n c1
```

## Real project use

Terraform works on both: only the provider and resource names change.

## Common mistakes

Assuming identical limits and pricing. Check each service's docs.

## Interview corner

<details><summary>What is the biggest structural difference?</summary>

Azure groups everything in resource groups inside subscriptions, and identity comes from Entra ID. AWS uses separate accounts as the main boundary and IAM inside each account.
</details>

## Quick revision

- EC2 = VM, S3 = Blob, VPC = VNet, SG = NSG, EKS = AKS, ECR = ACR, IAM = Entra + RBAC, CloudWatch = Monitor.
