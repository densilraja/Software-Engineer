# AWS CLI v2

> **Level:** Beginner · Install the official v2 bundle and give it credentials the safe way.

## In one line

Download AWS's installer zip, run `sudo ./aws/install`, then use an instance role on EC2 or `aws configure` / SSO profiles on your laptop.

## Real-life analogy

The CLI is a remote control for AWS; credentials are its batteries. On EC2 the role puts batteries in for you.

## Why it exists

Scripts, Jenkins jobs and Terraform all rely on the CLI or the same credential chain.

## How it works

```bash
sudo apt install -y unzip
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o awscliv2.zip
unzip -q awscliv2.zip
sudo ./aws/install            # add --update to upgrade
aws --version
```

Credential order the CLI checks: command line options, environment variables (`AWS_ACCESS_KEY_ID`...), `~/.aws/credentials` and `~/.aws/config` profiles, then container or instance role.

```bash
aws configure                  # access key, secret, region, output
aws configure --profile prod
aws configure sso              # IAM Identity Center login
aws sts get-caller-identity    # who am I?
```

## Small example

```bash
aws s3 ls
aws ec2 describe-instances --query "Reservations[].Instances[].[InstanceId,State.Name]" --output table
```

## Hands-on: more code and commands

```bash
export AWS_PROFILE=prod
aws configure list
aws configure set region ap-south-1
cat ~/.aws/config
```

## Real project use

On EC2 and in Jenkins agents on EC2, attach an IAM role and never run `aws configure`. On laptops use SSO profiles.

## Common mistakes

- Installing the old v1 from apt (`awscli`) by mistake.
- Long lived access keys of an admin user on a server.

## Interview corner

<details><summary>How does the CLI pick credentials?</summary>

It walks a chain: explicit flags, environment variables, the shared credentials and config files (profiles), then container credentials, then the EC2 instance role. The first one found wins.
</details>

## Quick revision

- Download zip, unzip, sudo ./aws/install.
- sts get-caller-identity to check.
- Role on EC2, SSO on laptops.
