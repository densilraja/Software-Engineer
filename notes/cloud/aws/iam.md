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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Allowed call**

1. **App on EC2** → **Instance metadata** (`credentials?`): The SDK's default credential chain asks the instance metadata service.
2. **Instance metadata** → **IAM role** (`instance profile`): The instance has an instance profile pointing to the role orders-app.
3. **IAM role** → **STS** (`AssumeRole`): STS issues temporary credentials (key, secret, session token) that expire and are rotated automatically.
4. **STS** → **App on EC2** (`temp creds (1h)`): The SDK caches and refreshes them.
5. **App on EC2** → **S3 API** (`GetObject invoices/42.pdf`): Every AWS API call is signed with those credentials (SigV4).
6. **S3 API** → **IAM evaluation** (`authorize?`): IAM gathers every relevant policy: identity, resource, SCPs, boundaries.
7. **IAM evaluation** → **Bucket policy** (`explicit deny?`): Any explicit Deny?
8. **IAM evaluation** → **Role policy** (`any allow?`): Is there an Allow?
9. **S3 API** → **invoice-42.pdf** (`200 OK`): Allowed: the object is returned.

**Denied call**

10. **App on EC2** → **S3 API** (`DeleteObject invoices/42.pdf`): A bug tries to delete an invoice.
11. **S3 API** → **IAM evaluation** (`authorize?`): Evaluation again.
12. **IAM evaluation** → **Role policy** (`s3:DeleteObject?`): The role policy only allows GetObject.
13. **IAM evaluation** → **App on EC2** (`403 AccessDenied`): Least privilege limited the blast radius of the bug.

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Policies

JSON documents attached to identities (identity-based) or resources (resource-based, e.g. S3 bucket policy, SQS queue policy).
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadInvoices",
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": ["arn:aws:s3:::acme-invoices", "arn:aws:s3:::acme-invoices/*"],
      "Condition": { "Bool": { "aws:SecureTransport": "true" } }
    }
  ]
}
```
Elements: **Effect** (Allow/Deny), **Action** (`service:Operation`), **Resource** (ARN), **Condition** (IP, tags, MFA, time, TLS), **Principal** (only in resource-based and trust policies).

Types: AWS-managed (`ReadOnlyAccess`), customer-managed (reusable, versioned), inline (embedded in one identity).

### Roles in practice

```text
EC2 instance profile → role "orders-app" → policy: read secrets, write to SQS
                                          ↑
               trust policy: "Principal": {"Service": "ec2.amazonaws.com"}
```
The app uses the AWS SDK's default credential chain, which fetches **short-lived credentials** from the instance metadata service (IMDSv2) and rotates them automatically. **No access keys in code or config files.**

Same idea: Lambda execution role, ECS task role, EKS IRSA / Pod Identity, GitHub Actions via **OIDC** (`sts:AssumeRoleWithWebIdentity`), cross-account roles (`sts:AssumeRole`).

### create a user, group, role and policy

**Console steps**
1. IAM → **User groups** → Create group `developers` → attach policy `ReadOnlyAccess`.
2. IAM → **Users** → Create user `asha` → add to `developers` → enable console access → require MFA.
3. IAM → **Policies** → Create policy → JSON → paste a least-privilege policy (below) → name `orders-s3-rw`.
4. IAM → **Roles** → Create role → Trusted entity: *AWS service* → *EC2* → attach `orders-s3-rw` → name `orders-ec2-role`.
5. Attach the role to an instance: EC2 → Instance → Actions → Security → **Modify IAM role**.

**Least-privilege policy**

**AWS CLI**
```bash
aws iam create-group --group-name developers
aws iam attach-group-policy --group-name developers --policy-arn arn:aws:iam::aws:policy/ReadOnlyAccess
aws iam create-user --user-name asha
aws iam add-user-to-group --user-name asha --group-name developers

aws iam create-policy --policy-name orders-s3-rw --policy-document file://orders-s3-rw.json

cat > ec2-trust.json <<'JSON'
{"Version":"2012-10-17","Statement":[{"Effect":"Allow",
 "Principal":{"Service":"ec2.amazonaws.com"},"Action":"sts:AssumeRole"}]}
JSON
aws iam create-role --role-name orders-ec2-role --assume-role-policy-document file://ec2-trust.json
aws iam attach-role-policy --role-name orders-ec2-role \
  --policy-arn arn:aws:iam::123456789012:policy/orders-s3-rw
aws iam create-instance-profile --instance-profile-name orders-ec2-role
aws iam add-role-to-instance-profile --instance-profile-name orders-ec2-role --role-name orders-ec2-role

aws iam simulate-principal-policy --policy-source-arn arn:aws:iam::123456789012:role/orders-ec2-role \
  --action-names s3:DeleteObject --resource-arns arn:aws:s3:::acme-orders-invoices/x   # → implicitDeny
```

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
