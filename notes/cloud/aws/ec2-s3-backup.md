# EC2 to S3 Backups with an IAM Role

> **Level:** Intermediate · A nightly script that zips logs or a DB dump and ships it to S3, using an instance role instead of access keys.

## In one line

Attach an IAM role to the EC2 instance so the AWS CLI on it gets short lived credentials automatically, then a cron job copies backups to an S3 bucket.

## Real-life analogy

Instead of giving the night guard a copy of the master key (access keys), you give them a badge that only opens the archive room and expires every few hours (instance role).

## Why it exists

- Disks fail and instances get terminated. Backups must live somewhere else.
- Putting `aws configure` keys on a server is risky: anyone who reads the file has them forever.
- An instance profile gives temporary credentials through the metadata service and rotates them for you.

## How it works

1. Create a bucket, block public access, turn on versioning and a lifecycle rule (move to Glacier after 30 days, delete after 365).
2. Create an IAM role with trusted entity "EC2" and a policy allowing only `s3:PutObject` (and `s3:ListBucket`) on that bucket.
3. Attach the role to the instance (Actions, Security, Modify IAM role).
4. On the instance, `aws sts get-caller-identity` now shows the role. No keys needed.
5. Write a backup script and schedule it with cron.

Least privilege policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    { "Effect": "Allow", "Action": ["s3:PutObject"], "Resource": "arn:aws:s3:::demo-backups-123/*" },
    { "Effect": "Allow", "Action": ["s3:ListBucket"], "Resource": "arn:aws:s3:::demo-backups-123" }
  ]
}
```

## Small example

```bash
#!/usr/bin/env bash
# /opt/scripts/backup.sh
set -euo pipefail
BUCKET=demo-backups-123
HOST=$(hostname)
STAMP=$(date +%F-%H%M)
TMP=/tmp/backup-$STAMP
mkdir -p "$TMP"
tar czf "$TMP/logs.tar.gz" /var/log/nginx
mysqldump --single-transaction appdb | gzip > "$TMP/appdb.sql.gz"
aws s3 cp "$TMP" "s3://$BUCKET/$HOST/$STAMP/" --recursive --sse AES256
rm -rf "$TMP"
echo "backup ok $STAMP"
```

## Hands-on: more code and commands

```bash
aws s3 mb s3://demo-backups-123 --region ap-south-1
aws s3api put-bucket-versioning --bucket demo-backups-123 --versioning-configuration Status=Enabled
aws iam create-role --role-name ec2-backup --assume-role-policy-document file://trust-ec2.json
aws iam put-role-policy --role-name ec2-backup --policy-name s3-put --policy-document file://s3-put.json
aws iam create-instance-profile --instance-profile-name ec2-backup
aws iam add-role-to-instance-profile --instance-profile-name ec2-backup --role-name ec2-backup
aws ec2 associate-iam-instance-profile --instance-id i-0abc --iam-instance-profile Name=ec2-backup
# on the instance
aws sts get-caller-identity
chmod +x /opt/scripts/backup.sh
crontab -e     # 0 2 * * * /opt/scripts/backup.sh >> /var/log/backup.log 2>&1
aws s3 sync /var/www s3://demo-backups-123/www/ --delete   # mirror a folder
```

## Real project use

- Nightly DB dumps plus app config to S3, with versioning so a bad backup does not overwrite a good one.
- `aws s3 sync` for static folders, `cp` for timestamped archives.
- For whole disks prefer EBS snapshots with AWS Backup or Data Lifecycle Manager; use S3 scripts for files and dumps.
- Alert if the script fails (CloudWatch agent on the log, or a curl to a heartbeat URL).

## Common mistakes

- Running `aws configure` with root user keys on the server.
- Giving the role `s3:*` on `*`.
- Never testing a restore. A backup you have not restored is a guess.
- IMDSv2 required but an old CLI: update the AWS CLI.

## Interview corner

<details><summary>How does the CLI on EC2 get credentials without keys?</summary>

The instance profile role is exposed through the metadata service at 169.254.169.254. The SDK and CLI fetch temporary credentials from there and refresh them before they expire.
</details>

<details><summary>How would you make backups cheap and safe?</summary>

Versioning for safety, lifecycle rules to Glacier for cost, server side encryption, block public access, and a least privilege role that can only put objects.
</details>

## Quick revision

- Role on the instance, not keys in files.
- Script: tar or dump, `aws s3 cp`, clean up, log.
- Cron for schedule, versioning plus lifecycle on the bucket, test restores.
