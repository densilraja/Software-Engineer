# IAM (Identity and Access Management)

> IAM controls **who** (authentication) can do **what** on **which resources** (authorization) in your AWS account. It's global and free. Every AWS API call is checked against IAM policies.

## Identities
| Identity | What | Use for |
|---|---|---|
| **Root user** | The account owner email | Only for account-level tasks. Enable MFA, then lock it away |
| **IAM user** | Long-lived identity with password and/or access keys | Avoid for humans today; legacy/CI fallback |
| **IAM group** | Collection of users sharing policies | Assign permissions by job role |
| **IAM role** | Identity with **temporary credentials** that someone/something **assumes** | EC2/Lambda/ECS apps, cross-account access, SSO users, CI via OIDC |
| **IAM Identity Center (SSO)** | Central human login across accounts | How people should log in |

## Policies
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

## How a request is evaluated
1. Start with **implicit deny**.
2. An **explicit Deny** anywhere → **denied** (always wins).
3. Organization **SCPs**, **permission boundaries** and session policies must allow it (they cap the maximum).
4. An identity-based or resource-based **Allow** → allowed.
5. Otherwise → denied.

## Roles in practice
```text
EC2 instance profile → role "orders-app" → policy: read secrets, write to SQS
                                          ↑
               trust policy: "Principal": {"Service": "ec2.amazonaws.com"}
```
The app uses the AWS SDK's default credential chain, which fetches **short-lived credentials** from the instance metadata service (IMDSv2) and rotates them automatically. **No access keys in code or config files.**

Same idea: Lambda execution role, ECS task role, EKS IRSA / Pod Identity, GitHub Actions via **OIDC** (`sts:AssumeRoleWithWebIdentity`), cross-account roles (`sts:AssumeRole`).

## Best practices
- **Least privilege:** start minimal, add as needed; use IAM Access Analyzer to generate policies from real usage.
- **MFA** for every human, especially root.
- **Roles over users**, temporary over long-lived credentials; rotate any access key that must exist.
- Separate environments into separate **accounts** (AWS Organizations) with SCP guardrails.
- Use **tags / ABAC** conditions for scalable permissions.
- Monitor with **CloudTrail**, alert on root login and policy changes.

## Common errors
`AccessDenied` / `UnauthorizedOperation`: check the identity (`aws sts get-caller-identity`), the policy's actions and resource ARNs, explicit denies (SCP, bucket policy), and KMS key policies for encrypted resources.

## Interview questions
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

## Quick recap
Root locked with MFA · humans via SSO, apps via roles · policies = Effect/Action/Resource/Condition · explicit deny wins, default deny · least privilege · temporary credentials everywhere.
