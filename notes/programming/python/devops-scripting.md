# DevOps Scripting: subprocess, requests, boto3

> **Level:** Advanced · Run commands, call APIs and manage AWS from Python.

## In one line

`subprocess.run` calls shell tools safely, `requests` talks to HTTP APIs, and `boto3` is the AWS SDK for Python.

## Real-life analogy

subprocess is asking a colleague to run a command, requests is phoning another office, boto3 is a direct line to AWS.

## Why it exists

These three cover most automation: glue existing CLIs, check services, and change cloud resources.

## How it works

```python
import subprocess, requests, boto3

out = subprocess.run(["df", "-h", "/"], capture_output=True, text=True, check=True)
print(out.stdout)

r = requests.get("https://example.com/health", timeout=5)
r.raise_for_status()

ec2 = boto3.client("ec2", region_name="ap-south-1")
res = ec2.describe_instances(Filters=[{"Name": "instance-state-name", "Values": ["running"]}])
for rsv in res["Reservations"]:
    for i in rsv["Instances"]:
        print(i["InstanceId"], i["InstanceType"])
```

- Pass a list to subprocess, not a string with `shell=True`, to avoid injection.
- Always set `timeout` on requests.
- boto3 finds credentials like the AWS CLI: env vars, ~/.aws, or the instance role.
- Use paginators for big lists: `ec2.get_paginator("describe_snapshots")`.

## Small example

Stop dev instances every evening:

```python
import boto3
ec2 = boto3.client("ec2")
res = ec2.describe_instances(Filters=[
    {"Name": "tag:env", "Values": ["dev"]},
    {"Name": "instance-state-name", "Values": ["running"]},
])
ids = [i["InstanceId"] for r in res["Reservations"] for i in r["Instances"]]
if ids:
    ec2.stop_instances(InstanceIds=ids)
    print("stopped", ids)
```

## Hands-on: more code and commands

```python
# website check with Slack alert
import requests, os
url = "https://shop.example.com/health"
try:
    ok = requests.get(url, timeout=5).status_code == 200
except requests.RequestException:
    ok = False
if not ok:
    requests.post(os.environ["SLACK_WEBHOOK"], json={"text": f"{url} is DOWN"}, timeout=5)

# S3 upload
s3 = boto3.client("s3")
s3.upload_file("backup.tar.gz", "demo-backups-123", "web1/backup.tar.gz")
```

## Real project use

- Lambda in Python that cleans snapshots older than 30 days.
- A pre deploy script that checks all target hosts answer on 22 and 8080.
- Rotate logs and ship them to S3.

## Common mistakes

- `shell=True` with user input.
- No timeout, so a script hangs forever in cron.
- Hard coded access keys in the script.

## Interview corner

<details><summary>Write a script to delete EBS snapshots older than 30 days.</summary>

Use boto3 describe_snapshots with OwnerIds=["self"] and a paginator, compare StartTime with now minus 30 days (timezone aware), skip ones tagged keep, call delete_snapshot, and run with a dry run flag first.
</details>

## Quick revision

- subprocess.run([...], check=True, capture_output=True, text=True).
- requests with timeout and raise_for_status.
- boto3 client, filters, paginators, credentials from the role.
