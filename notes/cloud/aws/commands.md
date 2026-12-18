# AWS CLI Cheat Sheet

> **Level:** Beginner · The AWS CLI (v2) controls every service from the terminal.

## In one line

The AWS CLI (v2) controls every service from the terminal.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **AWS CLI Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The AWS CLI (v2) controls every service from the terminal.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **aws CLI v2** → **IAM Identity Center** (`aws sso login --profile lab`): Browser sign-in, no long-lived keys.
2. **IAM Identity Center** → **Temporary credentials** (`short-lived creds`): Short-lived creds
3. **aws CLI v2** → **AWS API** (`aws ec2 describe-instances --filters …`): Signed request with those credentials.
4. **AWS API** → **JSON response** (`full JSON`): Full JSON
5. **JSON response** → **Table / text** (`--query "Reservations[].Instances[].[InstanceId,State.Name]" --output table`): JMESPath picks just the fields you need.

## Small example

```bash
aws ec2 describe-instances --output table
aws ec2 describe-instances --query "Reservations[].Instances[].[InstanceId,State.Name,Tags[?Key=='Name']|[0].Value]" --output text
aws ec2 describe-instances --filters Name=instance-state-name,Values=running Name=tag:Env,Values=prod
aws s3api list-objects-v2 --bucket b --max-items 100 --page-size 100
aws ec2 run-instances … --dry-run          # permission check without creating
aws <service> <command> help                 # built-in docs
aws <command> --cli-input-yaml file://in.yaml   # long inputs from a file
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Setup & identity

```bash
aws --version
aws configure sso                       # recommended (IAM Identity Center)
aws configure --profile lab             # access keys for a lab user
export AWS_PROFILE=lab AWS_REGION=ap-south-1
aws sts get-caller-identity
aws configure list
```

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **AWS CLI Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **AWS CLI Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **AWS CLI Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>How do you avoid long-lived access keys on a laptop?</summary>
Use IAM Identity Center (aws configure sso) for short-lived credentials, or assume roles; on AWS compute, use instance/task roles.
</details>

<details><summary>What does --query do?</summary>
It filters and reshapes the JSON response client-side with JMESPath, e.g. picking a few fields or the newest item.
</details>

<details><summary>Explain AWS CLI Cheat Sheet in simple words.</summary>
The AWS CLI (v2) controls every service from the terminal. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** The AWS CLI (v2) controls every service from the terminal.
- **Watch out:** Skipping the basics of AWS CLI Cheat Sheet and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `aws sso login --profile lab` and finishes at `--query "Reservations[].Instances[].[InstanceId,State.Name]" --output table`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **AWS CLI Cheat Sheet** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
aws ec2 describe-instances --output table
aws ec2 describe-instances --query "Reservations[].Instances[].[InstanceId,State.Name,Tags[?Key=='Name']|[0].Value]" --output text
aws ec2 describe-instances --filters Name=instance-state-name,Values=running Name=tag:Env,Values=prod
aws s3api list-objects-v2 --bucket b --max-items 100 --page-size 100
aws ec2 run-instances … --dry-run          # permission check without creating
aws <service> <command> help                 # built-in docs
aws <command> --cli-input-yaml file://in.yaml   # long inputs from a file
```

```bash
aws ec2 describe-instances --instance-ids i-0abc
aws ec2 start-instances|stop-instances|reboot-instances|terminate-instances --instance-ids i-0abc
aws ec2 describe-vpcs --query "Vpcs[].[VpcId,CidrBlock]" --output table
aws ec2 describe-subnets --filters Name=vpc-id,Values=vpc-0abc --query "Subnets[].[SubnetId,AvailabilityZone,CidrBlock]"
aws ec2 describe-security-groups --group-ids sg-0abc
aws ec2 describe-images --owners amazon --filters "Name=name,Values=al2023-ami-*-x86_64" --query "sort_by(Images,&CreationDate)[-1].ImageId"
```

```bash
aws s3 ls
aws s3 ls s3://bucket/prefix/ --recursive --human-readable --summarize
aws s3 cp file.txt s3://bucket/path/
aws s3 cp s3://bucket/path/file.txt -
aws s3 sync ./site s3://bucket/ --delete
aws s3 mv s3://bucket/a s3://bucket/b
aws s3 rm s3://bucket/prefix/ --recursive
aws s3 presign s3://bucket/file.pdf --expires-in 900
aws s3api head-object --bucket bucket --key file.pdf
```

```bash
aws iam list-users --query "Users[].UserName"
aws iam list-attached-role-policies --role-name orders-ec2-role
aws iam get-role --role-name orders-ec2-role
aws sts assume-role --role-arn arn:aws:iam::123456789012:role/Admin --role-session-name densil
aws iam simulate-principal-policy --policy-source-arn <arn> --action-names s3:GetObject --resource-arns <arn>
```

```bash
aws rds describe-db-instances --query "DBInstances[].[DBInstanceIdentifier,DBInstanceStatus,Endpoint.Address]" --output table
aws rds create-db-snapshot --db-instance-identifier orders-db --db-snapshot-identifier pre-release
aws ecs list-services --cluster shop
aws ecs describe-services --cluster shop --services orders --query "services[0].deployments"
aws ecs update-service --cluster shop --service orders --force-new-deployment
aws lambda list-functions --query "Functions[].FunctionName"
aws lambda invoke --function-name fn --payload '{"x":1}' --cli-binary-format raw-in-base64-out out.json
```

```bash
aws logs tail /aws/ecs/orders --since 30m --follow
aws logs start-query --log-group-name /aws/ecs/orders --start-time $(date -d '-1h' +%s) --end-time $(date +%s) \
  --query-string 'fields @timestamp, @message | filter @message like /ERROR/ | limit 20'
aws cloudwatch get-metric-statistics --namespace AWS/EC2 --metric-name CPUUtilization \
  --dimensions Name=InstanceId,Value=i-0abc --start-time $(date -u -d '-1h' +%FT%TZ) --end-time $(date -u +%FT%TZ) \
  --period 300 --statistics Average
aws ssm start-session --target i-0abc
aws ssm get-parameter --name /shop/prod/db-url --with-decryption
aws secretsmanager get-secret-value --secret-id prod/orders/db --query SecretString --output text
```

```bash
aws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-18 --granularity MONTHLY --metrics UnblendedCost \
  --group-by Type=DIMENSION,Key=SERVICE
aws resourcegroupstaggingapi get-resources --tag-filters Key=Env,Values=lab --query "ResourceTagMappingList[].ResourceARN"
```
