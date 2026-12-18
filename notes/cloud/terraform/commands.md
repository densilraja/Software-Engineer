# Terraform Commands Cheat Sheet

> All the Terraform CLI commands you need, from first `init` to fixing state.

## Core workflow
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

## Inspect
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

## State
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

## Import
```bash
terraform import aws_s3_bucket.logs acme-legacy-logs    # classic
# or config-driven:  import { to = aws_s3_bucket.logs  id = "acme-legacy-logs" }
terraform plan -generate-config-out=generated.tf
```

## Workspaces
```bash
terraform workspace list
terraform workspace new dev
terraform workspace select prod
terraform workspace show
```

## Debugging & tooling
```bash
TF_LOG=DEBUG terraform plan 2> debug.log
TF_VAR_db_password=… terraform apply          # variables from env
tflint                                         # linter
checkov -d .   |   trivy config .              # security scan
infracost breakdown --path .                   # cost estimate
terraform-docs markdown table . > README.md    # module docs
```

## Interview questions
<details><summary>How do you rename a resource without destroying it?</summary>Add a moved block (from/to) or run terraform state mv, then plan shows no changes.</details>
<details><summary>What does -refresh-only do?</summary>It updates state to match real infrastructure without changing any resources, so you can review and accept drift.</details>

## Quick recap
init → fmt/validate → plan -out → apply; show/output/console to inspect; state list/show/mv/rm and import for state surgery; TF_LOG to debug.
