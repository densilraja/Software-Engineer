# AWS CLI Cheat Sheet

> The AWS CLI (v2) controls every service from the terminal. These are the commands and options you'll use most.

## Setup & identity
```bash
aws --version
aws configure sso                       # recommended (IAM Identity Center)
aws configure --profile lab             # access keys for a lab user
export AWS_PROFILE=lab AWS_REGION=ap-south-1
aws sts get-caller-identity
aws configure list
```

## Output, filtering, paging
```bash
aws ec2 describe-instances --output table
aws ec2 describe-instances --query "Reservations[].Instances[].[InstanceId,State.Name,Tags[?Key=='Name']|[0].Value]" --output text
aws ec2 describe-instances --filters Name=instance-state-name,Values=running Name=tag:Env,Values=prod
aws s3api list-objects-v2 --bucket b --max-items 100 --page-size 100
aws ec2 run-instances … --dry-run          # permission check without creating
aws <service> <command> help                 # built-in docs
aws <command> --cli-input-yaml file://in.yaml   # long inputs from a file
```

## EC2 & networking
```bash
aws ec2 describe-instances --instance-ids i-0abc
aws ec2 start-instances|stop-instances|reboot-instances|terminate-instances --instance-ids i-0abc
aws ec2 describe-vpcs --query "Vpcs[].[VpcId,CidrBlock]" --output table
aws ec2 describe-subnets --filters Name=vpc-id,Values=vpc-0abc --query "Subnets[].[SubnetId,AvailabilityZone,CidrBlock]"
aws ec2 describe-security-groups --group-ids sg-0abc
aws ec2 describe-images --owners amazon --filters "Name=name,Values=al2023-ami-*-x86_64" --query "sort_by(Images,&CreationDate)[-1].ImageId"
```

## S3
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

## IAM & STS
```bash
aws iam list-users --query "Users[].UserName"
aws iam list-attached-role-policies --role-name orders-ec2-role
aws iam get-role --role-name orders-ec2-role
aws sts assume-role --role-arn arn:aws:iam::123456789012:role/Admin --role-session-name densil
aws iam simulate-principal-policy --policy-source-arn <arn> --action-names s3:GetObject --resource-arns <arn>
```

## RDS, ECS, Lambda
```bash
aws rds describe-db-instances --query "DBInstances[].[DBInstanceIdentifier,DBInstanceStatus,Endpoint.Address]" --output table
aws rds create-db-snapshot --db-instance-identifier orders-db --db-snapshot-identifier pre-release
aws ecs list-services --cluster shop
aws ecs describe-services --cluster shop --services orders --query "services[0].deployments"
aws ecs update-service --cluster shop --service orders --force-new-deployment
aws lambda list-functions --query "Functions[].FunctionName"
aws lambda invoke --function-name fn --payload '{"x":1}' --cli-binary-format raw-in-base64-out out.json
```

## Logs, metrics, SSM, secrets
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

## Cost & cleanup
```bash
aws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-18 --granularity MONTHLY --metrics UnblendedCost \
  --group-by Type=DIMENSION,Key=SERVICE
aws resourcegroupstaggingapi get-resources --tag-filters Key=Env,Values=lab --query "ResourceTagMappingList[].ResourceARN"
```

## Interview questions
<details><summary>How do you avoid long-lived access keys on a laptop?</summary>Use IAM Identity Center (aws configure sso) for short-lived credentials, or assume roles; on AWS compute, use instance/task roles.</details>
<details><summary>What does --query do?</summary>It filters and reshapes the JSON response client-side with JMESPath, e.g. picking a few fields or the newest item.</details>

## Quick recap
configure sso + profiles, --query/--filters/--output to shape results, then service commands: ec2, s3, iam/sts, rds, ecs, lambda, logs, cloudwatch, ssm, secretsmanager, ce.
