# Route 53

> **Level:** Intermediate · Route 53 is AWS's highly available DNS service: it registers domains, hosts DNS zones and answers queries with routing policies and health checks that can steer users to the…

## In one line

Route 53 is AWS's highly available DNS service: it registers domains, hosts DNS zones and answers queries with routing policies and health checks that can steer users to the…

## Real-life analogy

Think of it like a gated apartment colony with a public lobby (public subnet) for visitors, private flats behind a second gate, and a security guard checking every entry.

## Why it exists

- **Without it:** Without **Route 53**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Route 53 is AWS's highly available DNS service: it registers domains, hosts DNS zones and answers queries with routing policies and health checks that can steer users to the…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Normal lookup**

1. **Browser** → **ISP resolver** (`api.acme.com?`): The browser asks the configured recursive resolver.
2. **ISP resolver** → **Root / .com** (`who serves .com / acme.com?`): If not cached, the resolver walks root → TLD to find acme.com's name servers.
3. **ISP resolver** → **Route 53** (`A api.acme.com`): Route 53's name servers are authoritative for the zone.
4. **Health checkers** → **ALB Mumbai** (`GET /health → 200`): The primary is healthy.
5. **Route 53** → **ISP resolver** (`ALIAS → Mumbai ALB IPs (TTL 60)`): The answer is cached for 60 seconds.
6. **Browser** → **ALB Mumbai** (`HTTPS request`): The browser connects to the returned IP.

**Region failover**

7. **Health checkers** → **ALB Mumbai** (`health checks fail ×3`): The Mumbai region has an outage.
8. **Health checkers** → **Route 53** (`PRIMARY unhealthy`): Route 53 stops returning the primary record.
9. **ISP resolver** → **Route 53** (`TTL expired → ask again`): After the cached answer expires the resolver re-queries.
10. **Route 53** → **ISP resolver** (`→ Singapore ALB`): The failover policy returns the secondary.
11. **Browser** → **ALB Singapore** (`traffic moves`): Users reach the DR region within roughly TTL + detection time.

## Small example

```hcl
// Minimal example: Route 53
resource "aws_route53_record" "api_primary" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "api.acme.com"
  type    = "A"
  set_identifier = "mumbai"
  failover_routing_policy { type = "PRIMARY" }
  health_check_id = aws_route53_health_check.mumbai.id
  alias { name = aws_lb.mumbai.dns_name zone_id = aws_lb.mumbai.zone_id evaluate_target_health = true }
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Route 53.

## Hands-on: more code and commands

### How a lookup works

```text
browser → OS/ISP recursive resolver → root (.) → .com TLD → Route 53 name servers (acme.com zone)
       ← A/ALIAS answer (cached for TTL seconds)
```

### point your domain at the load balancer

**Console steps**
1. Route 53 → **Hosted zones** → Create `example.com` (public). Copy the 4 **NS** records into your domain registrar if the domain is registered elsewhere.
2. Create record → name `shop` → type **A** → **Alias** ON → *Alias to Application Load Balancer* → Region → pick `shop-alb`.
3. (Optional) Health checks → Create → HTTPS `shop.example.com/actuator/health`.
4. For multi-region: create two records with the same name, routing policy **Failover** (primary/secondary) or **Latency**, each linked to a health check.
5. ACM certificates: DNS validation → *Create records in Route 53* button.

**AWS CLI**
```bash
ZONE=$(aws route53 create-hosted-zone --name example.com --caller-reference $(date +%s) \
       --query HostedZone.Id --output text)

cat > alias.json <<'JSON'
{"Changes":[{"Action":"UPSERT","ResourceRecordSet":{
  "Name":"shop.example.com","Type":"A",
  "AliasTarget":{"HostedZoneId":"ZP97RAFLXTNZK",
                 "DNSName":"dualstack.shop-alb-123456.ap-south-1.elb.amazonaws.com",
                 "EvaluateTargetHealth":true}}}]}
JSON
aws route53 change-resource-record-sets --hosted-zone-id $ZONE --change-batch file://alias.json
```
`AliasTarget.HostedZoneId` is the **load balancer's** canonical zone ID. Get it from `aws elbv2 describe-load-balancers --query "LoadBalancers[0].CanonicalHostedZoneId"`.
```bash
dig +short shop.example.com
aws route53 test-dns-answer --hosted-zone-id $ZONE --record-name shop.example.com --record-type A
```

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **Route 53** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Route 53** locally.
- Copying a snippet from the internet without checking how **Route 53** behaves under real production load.

## Interview corner

<details><summary>CNAME vs ALIAS?</summary>
A CNAME cannot be used at the zone apex and costs a query; ALIAS is a Route 53 extension that resolves to an AWS resource's IPs, works at the apex and is free for AWS targets.
</details>

<details><summary>Why doesn't DNS failover happen instantly?</summary>
Resolvers and clients cache answers for the TTL, and health checks need a few failed probes before marking unhealthy.
</details>

<details><summary>Latency vs geolocation routing?</summary>
Latency picks the fastest region measured by AWS; geolocation picks by where the user is, regardless of speed.
</details>

## Quick revision

- **What it is:** Route 53 is AWS's highly available DNS service: it registers domains, hosts DNS zones and answers queries with routing policies and health checks that can steer users to the…
- DNS translates names to addresses; TTL controls caching.
- Use ALIAS for AWS targets, private zones for internal names.
- Weighted, latency and failover policies + health checks give smart routing.
- **Public** zone: answers on the internet.

<details><summary>Quick comparison table (extra reference)</summary>

| Type | Points to | Example |
|---|---|---|
| A / AAAA | IPv4 / IPv6 | `app.acme.com → 13.234.1.10` |
| CNAME | Another name (not at zone apex) | `www → acme.github.io` |
| **ALIAS** (AWS) | AWS resource, works at apex, free queries | `acme.com → ALB / CloudFront / S3 site` |
| MX | Mail servers | `10 mail.acme.com` |
| TXT | Verification, SPF/DKIM | `"v=spf1 include:amazonses.com"` |
| NS / SOA | Delegation / zone info | created with the zone |

</details>
