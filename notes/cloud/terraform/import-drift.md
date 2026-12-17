# Import, Drift & Refactoring

> Real life: some resources were created by hand, someone changes things in the console, and you rename code. Terraform handles these with **import**, **drift detection** in plan, and **moved / removed** blocks.

## Import existing resources
```hcl
import {
  to = aws_s3_bucket.logs
  id = "acme-legacy-logs"
}
```
```bash
terraform plan -generate-config-out=generated.tf   # writes HCL for you
terraform apply                                     # adds it to state, no changes in cloud
```
Old way: `terraform import aws_s3_bucket.logs acme-legacy-logs` (you write the resource block yourself).

## Drift
Someone opens port 22 on the security group in the console.
```
~ resource "aws_security_group" "web" {
    ~ ingress = [
        - { from_port = 22, cidr_blocks = ["0.0.0.0/0"] },   # will be removed
      ]
```
`plan` refreshes state and shows the difference; `apply` puts it back to the code. Use `terraform plan -refresh-only` to just see/accept drift. Run a scheduled plan in CI to detect drift early.

If a value is intentionally managed elsewhere (e.g. autoscaling changes desired count):
```hcl
lifecycle { ignore_changes = [desired_count] }
```

## Refactoring without destroy
```hcl
moved {
  from = aws_instance.web
  to   = aws_instance.app
}
removed {
  from = aws_s3_bucket.old
  lifecycle { destroy = false }   # stop managing, keep the bucket
}
```

## Protecting critical resources
```hcl
lifecycle { prevent_destroy = true }
```
plus deletion protection on RDS and S3 versioning.

## Interview questions
<details><summary>What is drift and how do you handle it?</summary>Differences between real infrastructure and code/state, usually from manual changes. Detect with plan (scheduled), then either apply to revert or update the code to match; lock down console access.</details>
<details><summary>How do you rename a resource without recreating it?</summary>Add a moved block (or terraform state mv) so the state address changes and plan shows no destroy.</details>

## Quick recap
import blocks adopt existing infra, plan shows drift, moved/removed refactor safely, prevent_destroy guards the crown jewels.
