# Security Groups vs Network ACLs

> Two firewall layers protect resources in a VPC. **Security groups** wrap each instance/ENI and are **stateful**. **Network ACLs** guard whole subnets and are **stateless**. Most designs rely on security groups and leave NACLs at defaults or use them for coarse blocking.

## Side by side
| | Security group | Network ACL |
|---|---|---|
| Level | Instance / ENI (EC2, RDS, ALB, Lambda in VPC, ECS task) | Subnet |
| State | **Stateful**: return traffic automatically allowed | **Stateless**: must allow both directions, incl. ephemeral ports |
| Rules | **Allow only** | Allow **and Deny** |
| Evaluation | All rules evaluated together | In **rule-number order**, first match wins |
| Default | New SG: deny all inbound, allow all outbound | Default NACL: allow all; custom NACL: deny all |
| Sources | CIDRs, prefix lists **or other security groups** | CIDRs only |
| Typical use | Fine-grained "who may talk to me" | Block an IP range, extra subnet guardrail |

## Security groups referencing each other
```text
alb-sg:   inbound 443 from 0.0.0.0/0
app-sg:   inbound 8080 from alb-sg            ← no IPs needed, scales automatically
db-sg:    inbound 5432 from app-sg
```
New app instances join `app-sg` and are instantly allowed to reach the DB; nothing else can.

Terraform example:
```hcl
resource "aws_security_group_rule" "db_from_app" {
  type                     = "ingress"
  from_port                = 5432
  to_port                  = 5432
  protocol                 = "tcp"
  security_group_id        = aws_security_group.db.id
  source_security_group_id = aws_security_group.app.id
}
```

## Stateless NACL example
A web subnet NACL must allow:
| Direction | Rule # | Port | Source/Dest | Action |
|---|---|---|---|---|
| Inbound | 100 | 443 | 0.0.0.0/0 | ALLOW |
| Inbound | 90 | all | 203.0.113.0/24 (attacker) | DENY |
| Outbound | 100 | **1024–65535** (ephemeral) | 0.0.0.0/0 | ALLOW |
| Both | * | all | all | DENY (implicit) |
Forgetting the **ephemeral port** range for responses is the classic NACL mistake.

## Troubleshooting a connection
1. **Security group** of the target allows the source and port?
2. **Security group** of the source allows outbound (default yes)?
3. **NACLs** on both subnets allow the traffic **and** the return path?
4. **Route tables** have a route (IGW/NAT/peering)?
5. OS firewall / app listening on the right interface (`0.0.0.0`, not `127.0.0.1`)?
Tools: VPC **Reachability Analyzer**, **Flow Logs** (`REJECT` entries).

## Best practices
- Least privilege: specific ports and **SG references** instead of wide CIDRs.
- Never open SSH/RDP (22/3389) to `0.0.0.0/0`; use SSM Session Manager.
- One SG per role (alb, app, db), descriptive names and descriptions.
- Use NACLs sparingly; WAF at the edge for L7 attacks, Shield for DDoS.

## Hands-on: create the 3-tier security groups
**Console steps**
1. EC2 → **Security Groups** → Create → `alb-sg` in VPC `shop` → Inbound: HTTPS 443 from `0.0.0.0/0`.
2. Create `app-sg` → Inbound: Custom TCP **8080**, Source: **alb-sg** (pick the SG, not a CIDR).
3. Create `db-sg` → Inbound: PostgreSQL **5432**, Source: **app-sg**.
4. Leave outbound as "All traffic" (default), or restrict it for stricter setups.
5. Optional NACL: VPC → Network ACLs → Create → associate with private subnets → add inbound and **outbound ephemeral 1024-65535** rules.

**AWS CLI**
```bash
ALB_SG=$(aws ec2 create-security-group --group-name alb-sg --description "ALB" --vpc-id $VPC --query GroupId --output text)
aws ec2 authorize-security-group-ingress --group-id $ALB_SG --protocol tcp --port 443 --cidr 0.0.0.0/0

APP_SG=$(aws ec2 create-security-group --group-name app-sg --description "App" --vpc-id $VPC --query GroupId --output text)
aws ec2 authorize-security-group-ingress --group-id $APP_SG --protocol tcp --port 8080 --source-group $ALB_SG

DB_SG=$(aws ec2 create-security-group --group-name db-sg --description "DB" --vpc-id $VPC --query GroupId --output text)
aws ec2 authorize-security-group-ingress --group-id $DB_SG --protocol tcp --port 5432 --source-group $APP_SG

aws ec2 describe-security-groups --group-ids $DB_SG --query "SecurityGroups[].IpPermissions"
```

## Interview questions
<details><summary>Stateful vs stateless firewall?</summary>
A stateful firewall remembers connections and allows return traffic automatically (security groups). A stateless one evaluates every packet independently, so return traffic needs its own rule (NACLs).
</details>
<details><summary>Can a security group deny traffic?</summary>
No, only allow rules. Anything not allowed is denied. To explicitly block an IP, use a NACL or WAF.
</details>
<details><summary>Why reference security groups instead of IPs?</summary>
Instances come and go with changing IPs; referencing an SG allows exactly the members of that group, automatically.
</details>
<details><summary>Inbound 443 is allowed in the NACL but clients time out. Why?</summary>
The outbound NACL rule probably doesn't allow the ephemeral port range (1024–65535) for responses.
</details>

## Quick recap
SG = instance, stateful, allow-only, can reference other SGs · NACL = subnet, stateless, allow+deny, ordered · chain alb-sg → app-sg → db-sg · remember ephemeral ports · debug with Reachability Analyzer and Flow Logs.
