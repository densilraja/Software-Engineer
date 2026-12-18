# IAM

> **Level:** Beginner · IAM controls who (authentication) can do what on which resources (authorization) in your AWS account.

## In one line

IAM controls who (authentication) can do what on which resources (authorization) in your AWS account.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **IAM**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** IAM controls who (authentication) can do what on which resources (authorization) in your AWS account.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **App on EC2** → **Instance metadata** (`credentials?`): The SDK's default credential chain asks the instance metadata service.
2. **Instance metadata** → **IAM role** (`instance profile`): The instance has an instance profile pointing to the role orders-app.
3. **IAM role** → **STS** (`AssumeRole`): STS issues temporary credentials (key, secret, session token) that expire and are rotated automatically.
4. **STS** → **App on EC2** (`temp creds (1h)`): The SDK caches and refreshes them.
5. **App on EC2** → **S3 API** (`GetObject invoices/42.pdf`): Every AWS API call is signed with those credentials (SigV4).
6. **S3 API** → **IAM evaluation** (`authorize?`): IAM gathers every relevant policy: identity, resource, SCPs, boundaries.

## Small example

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::acme-orders-invoices/*"
  }]
}
```

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **IAM** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **IAM** locally.
- Copying a snippet from the internet without checking how **IAM** behaves under real production load.

## Interview corner

<details><summary>IAM user vs role?</summary>
A user has long-term credentials tied to one person or system. A role has no long-term credentials; it's assumed to get temporary credentials, by services, federated users or other accounts.
</details>

<details><summary>How should an EC2 application access S3?</summary>
Through an IAM role attached as an instance profile, granting only the needed S3 actions on the specific bucket. Never embed access keys.
</details>

<details><summary>Explicit deny vs allow?</summary>
An explicit deny always overrides any allow. Without any allow, the default is implicit deny.
</details>

<details><summary>Identity-based vs resource-based policy?</summary>
Identity-based is attached to a user/group/role and says what it can do. Resource-based is attached to a resource (S3 bucket, SQS queue, KMS key) and says who can access it, including other accounts.
</details>

<details><summary>What is an SCP?</summary>
A Service Control Policy in AWS Organizations that sets the maximum permissions for accounts; it grants nothing by itself.
</details>

## Quick revision

- **What it is:** IAM controls who (authentication) can do what on which resources (authorization) in your AWS account.
- **Least privilege:** start minimal, add as needed; use IAM Access Analyzer to generate policies from real usage.
- **MFA** for every human, especially root.
- **Roles over users**, temporary over long-lived credentials; rotate any access key that must exist.
- Separate environments into separate **accounts** (AWS Organizations) with SCP guardrails.

<details><summary>Quick comparison table (extra reference)</summary>

| Identity | What | Use for |
|---|---|---|
| **Root user** | The account owner email | Only for account-level tasks. Enable MFA, then lock it away |
| **IAM user** | Long-lived identity with password and/or access keys | Avoid for humans today; legacy/CI fallback |
| **IAM group** | Collection of users sharing policies | Assign permissions by job role |
| **IAM role** | Identity with **temporary credentials** that someone/something **assumes** | EC2/Lambda/ECS apps, cross-account access, SSO users, CI via OIDC |
| **IAM Identity Center (SSO)** | Central human login across accounts | How people should log in |

</details>
