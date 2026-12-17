# Route 53 (DNS)

> **Route 53** is AWS's highly available DNS service: it registers domains, hosts DNS zones and answers queries with **routing policies** and **health checks** that can steer users to the healthiest or closest endpoint.

## How a lookup works
```text
browser → OS/ISP recursive resolver → root (.) → .com TLD → Route 53 name servers (acme.com zone)
       ← A/ALIAS answer (cached for TTL seconds)
```

## Record types
| Type | Points to | Example |
|---|---|---|
| A / AAAA | IPv4 / IPv6 | `app.acme.com → 13.234.1.10` |
| CNAME | Another name (not at zone apex) | `www → acme.github.io` |
| **ALIAS** (AWS) | AWS resource, works at apex, free queries | `acme.com → ALB / CloudFront / S3 site` |
| MX | Mail servers | `10 mail.acme.com` |
| TXT | Verification, SPF/DKIM | `"v=spf1 include:amazonses.com"` |
| NS / SOA | Delegation / zone info | created with the zone |

**TTL** controls caching: low (60 s) before a migration, higher (1 h+) for stable records.

## Hosted zones
- **Public** zone: answers on the internet.
- **Private** zone: answers only inside associated VPCs (`db.internal.acme`).

## Routing policies
| Policy | Behaviour | Use |
|---|---|---|
| Simple | One answer | Single endpoint |
| **Weighted** | Split by weight (90/10) | Canary, A/B, migrations |
| **Latency** | Region with lowest latency for the user | Multi-region apps |
| **Failover** | Primary unless its health check fails, then secondary | Active-passive DR |
| Geolocation | By user country/continent | Legal/localisation |
| Geoproximity | By distance, with bias | Traffic shifting |
| Multivalue | Up to 8 healthy IPs | Simple client-side balancing |

## Health checks
Route 53 checkers in many locations probe an endpoint (HTTP/HTTPS/TCP) or watch a CloudWatch alarm. Unhealthy records are removed from answers, enabling DNS-level failover.

```hcl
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

## Real-world view
`acme.com` and `www` → CloudFront via ALIAS; `api.acme.com` → latency records for two regions with health checks; private zone for internal service names; TTL lowered a day before any cut-over.

## Interview questions
<details><summary>CNAME vs ALIAS?</summary>A CNAME cannot be used at the zone apex and costs a query; ALIAS is a Route 53 extension that resolves to an AWS resource's IPs, works at the apex and is free for AWS targets.</details>
<details><summary>Why doesn't DNS failover happen instantly?</summary>Resolvers and clients cache answers for the TTL, and health checks need a few failed probes before marking unhealthy.</details>
<details><summary>Latency vs geolocation routing?</summary>Latency picks the fastest region measured by AWS; geolocation picks by where the user is, regardless of speed.</details>

## Quick recap
- DNS translates names to addresses; TTL controls caching.
- Use ALIAS for AWS targets, private zones for internal names.
- Weighted, latency and failover policies + health checks give smart routing.
