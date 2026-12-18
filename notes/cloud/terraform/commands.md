# Terraform Commands Cheat Sheet

> **Level:** Beginner · All the Terraform CLI commands you need, from first init to fixing state.

## In one line

All the Terraform CLI commands you need, from first init to fixing state.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Terraform Commands Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** All the Terraform CLI commands you need, from first init to fixing state.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **terraform** → ***.tf code** (`fmt -recursive, validate`): Only reads/writes your files; no API calls.
2. **terraform** → **tfplan** (`plan -out=tfplan`): Reads state, refreshes from the cloud, writes a plan.
3. **tfplan** → **AWS** (`apply tfplan`): Changes real infrastructure…
4. **AWS** → **State (S3)** (`state updated`): …and records the result.
5. **terraform** → **State (S3)** (`state mv / rm / import`): State surgery changes what Terraform manages, not the cloud.
6. **terraform** → **AWS** (`destroy`): Deletes everything in this state.

## Small example

```bash
terraform show                         # current state, human readable
terraform show -json tfplan | jq       # plan as JSON (policy checks)
terraform output                       # all outputs
terraform output -raw alb_dns_name     # one value, scripting-friendly
terraform console                      # evaluate expressions: > cidrsubnet("10.0.0.0/16", 8, 1)
terraform graph | dot -Tpng > graph.png
terraform providers                    # provider tree
terraform version
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Core workflow

```bash
terraform init                         # providers, modules, backend
terraform init -upgrade                # newer allowed provider/module versions
terraform init -reconfigure            # backend config changed
terraform fmt -recursive               # format
terraform validate                     # static checks
terraform plan                         # preview
terraform plan -out=tfplan             # save plan
terraform plan -var-file=prod.tfvars -var="instance_count=3"
terraform plan -target=module.vpc      # limit scope (emergencies only)
terraform plan -destroy                # preview destroy
terraform apply tfplan                 # apply exactly the saved plan
terraform apply -auto-approve          # no prompt (CI)
terraform apply -replace=aws_instance.web   # force recreate one resource
terraform destroy                      # delete everything in this state
```

## Real project use

When spinning up identical **dev, staging, and prod** AWS environments, teams store this in Git instead of clicking in the console.

## Common mistakes

- Skipping the basics of **Terraform Commands Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Terraform Commands Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **Terraform Commands Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>How do you rename a resource without destroying it?</summary>
Add a moved block (from/to) or run terraform state mv, then plan shows no changes.
</details>

<details><summary>What does -refresh-only do?</summary>
It updates state to match real infrastructure without changing any resources, so you can review and accept drift.
</details>

<details><summary>Explain Terraform Commands Cheat Sheet in simple words.</summary>
All the Terraform CLI commands you need, from first init to fixing state. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** All the Terraform CLI commands you need, from first init to fixing state.
- **Watch out:** Skipping the basics of Terraform Commands Cheat Sheet and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `fmt -recursive, validate` and finishes at `destroy`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Terraform Commands Cheat Sheet** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
terraform show                         # current state, human readable
terraform show -json tfplan | jq       # plan as JSON (policy checks)
terraform output                       # all outputs
terraform output -raw alb_dns_name     # one value, scripting-friendly
terraform console                      # evaluate expressions: > cidrsubnet("10.0.0.0/16", 8, 1)
terraform graph | dot -Tpng > graph.png
terraform providers                    # provider tree
terraform version
```

```bash
terraform state list
terraform state show aws_instance.web
terraform state mv aws_instance.web aws_instance.app     # rename (prefer moved {} blocks)
terraform state rm aws_s3_bucket.legacy                  # stop managing, keep resource
terraform state pull > backup.tfstate
terraform force-unlock <LOCK_ID>                         # only if the other run is dead
terraform plan -refresh-only                             # see drift
terraform apply -refresh-only                            # accept drift into state
```

```bash
terraform import aws_s3_bucket.logs acme-legacy-logs    # classic
# or config-driven:  import { to = aws_s3_bucket.logs  id = "acme-legacy-logs" }
terraform plan -generate-config-out=generated.tf
```

```bash
terraform workspace list
terraform workspace new dev
terraform workspace select prod
terraform workspace show
```

```bash
TF_LOG=DEBUG terraform plan 2> debug.log
TF_VAR_db_password=… terraform apply          # variables from env
tflint                                         # linter
checkov -d .   |   trivy config .              # security scan
infracost breakdown --path .                   # cost estimate
terraform-docs markdown table . > README.md    # module docs
```
