# Security Groups vs NACLs

> **Level:** Advanced · Two firewall layers protect resources in a VPC.

## In one line

Two firewall layers protect resources in a VPC.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **Security Groups vs NACLs**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Two firewall layers protect resources in a VPC.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Allowed path**

1. **Client** → **NACL** (`TCP 443`): Inbound traffic first meets the subnet's NACL.
2. **NACL** → **alb-sg** (`allowed`): Then the load balancer's security group: 443 from anywhere is allowed.
3. **alb-sg** → **app-sg** (`8080`): The ALB forwards to the app.
4. **app-sg** → **App** (`accepted`): The app receives the request.
5. **App** → **db-sg** (`5432`): The app connects to the DB; db-sg allows 5432 only from app-sg.
6. **db-sg** → **RDS** (`accepted`): Connected.
7. **App** → **Client** (`response`): Security groups are STATEFUL: replies are allowed automatically.

**Blocked traffic**

8. **Attacker** → **NACL** (`TCP 443`): Traffic from a known bad range.
9. **NACL** (`rule 90 DENY 203.0.113.0/24`): NACLs support DENY rules and are evaluated in order, so rule 90 blocks it before rule 100 could allow it.
10. **Client** → **db-sg** (`5432 direct?`): Someone tries to reach the database directly.

## Small example

```hcl
// Minimal example: Security Groups vs NACLs
resource "aws_security_group_rule" "db_from_app" {
  type                     = "ingress"
  from_port                = 5432
  to_port                  = 5432
  protocol                 = "tcp"
  security_group_id        = aws_security_group.db.id
  source_security_group_id = aws_security_group.app.id
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Security Groups vs NACLs.

## Hands-on: more code and commands

### Security groups referencing each other

```text
alb-sg:   inbound 443 from 0.0.0.0/0
app-sg:   inbound 8080 from alb-sg            ← no IPs needed, scales automatically
db-sg:    inbound 5432 from app-sg
```
New app instances join `app-sg` and are instantly allowed to reach the DB; nothing else can.

Terraform example:

### create the 3-tier security groups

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

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Least privilege: specific ports and **SG references** instead of wide CIDRs.
- Never open SSH/RDP (22/3389) to `0.0.0.0/0`; use SSM Session Manager.
- Skipping the basics of **Security Groups vs NACLs** and jumping straight into advanced tuning before measuring.

## Interview corner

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

## Quick revision

- **What it is:** Two firewall layers protect resources in a VPC.
- Least privilege: specific ports and **SG references** instead of wide CIDRs.
- Never open SSH/RDP (22/3389) to `0.0.0.0/0`; use SSM Session Manager.
- One SG per role (alb, app, db), descriptive names and descriptions.
- Use NACLs sparingly; WAF at the edge for L7 attacks, Shield for DDoS.

<details><summary>Quick comparison table (extra reference)</summary>

| | Security group | Network ACL |
|---|---|---|
| Level | Instance / ENI (EC2, RDS, ALB, Lambda in VPC, ECS task) | Subnet |
| State | **Stateful**: return traffic automatically allowed | **Stateless**: must allow both directions, incl. ephemeral ports |
| Rules | **Allow only** | Allow **and Deny** |
| Evaluation | All rules evaluated together | In **rule-number order**, first match wins |
| Default | New SG: deny all inbound, allow all outbound | Default NACL: allow all; custom NACL: deny all |
| Sources | CIDRs, prefix lists **or other security groups** | CIDRs only |
| Typical use | Fine-grained "who may talk to me" | Block an IP range, extra subnet guardrail |

</details>
