# GCP VPC, Firewall & Load Balancing

> **Level:** Intermediate · Put the food app's backend in private subnets in Mumbai, reachable through one global HTTPS address.

## In one line

A GCP VPC is global with regional subnets; firewall rules (target tags or service accounts) control traffic; Cloud NAT gives private VMs outbound internet; the global external Application Load Balancer gives one anycast IP for backends in many regions.

## Real-life analogy

One company-wide road network across cities (the VPC), with gates at each building (firewall rules), and one national helpline number that routes callers to the nearest branch (global load balancer).

## Why it exists

Coming from AWS, the main surprise is that a VPC spans all regions and subnets are regional (in AWS, a VPC is regional and subnets are per AZ). Getting the network right is the first step of any deployment.

## How it works

- VPC in custom mode; subnets like `asia-south1 10.10.0.0/20`.
- Firewall rules are stateful, apply to the whole VPC, and target instances by network tag or service account. Implied rules: deny all ingress, allow all egress.
- Private Google Access lets private VMs reach Google APIs; Cloud NAT gives outbound internet without public IPs.
- Load balancers: global external Application LB (HTTP(S), anycast IP, Cloud CDN, Cloud Armor), regional internal LBs, network (TCP/UDP) LBs.
- Health checks come from Google ranges `35.191.0.0/16` and `130.211.0.0/22`; allow them in the firewall.
- Shared VPC lets a host project own the network used by service projects.

## Small example

```bash
gcloud compute networks create foodapp-vpc --subnet-mode=custom
gcloud compute networks subnets create app-mumbai --network=foodapp-vpc \
  --region=asia-south1 --range=10.10.0.0/20 --enable-private-ip-google-access
gcloud compute firewall-rules create allow-lb-health --network=foodapp-vpc \
  --allow=tcp:8080 --source-ranges=35.191.0.0/16,130.211.0.0/22 --target-tags=order-api
gcloud compute routers create nat-router --network=foodapp-vpc --region=asia-south1
gcloud compute routers nats create nat-mumbai --router=nat-router --region=asia-south1 \
  --auto-allocate-nat-external-ips --nat-all-subnet-ip-ranges
```

## Hands-on: more code and commands

```bash
# Global HTTPS load balancer in front of a managed instance group (outline)
gcloud compute health-checks create http order-hc --port=8080 --request-path=/actuator/health
gcloud compute backend-services create order-be --global --protocol=HTTP --health-checks=order-hc
gcloud compute backend-services add-backend order-be --global \
  --instance-group=order-mig --instance-group-region=asia-south1
gcloud compute url-maps create order-map --default-service=order-be
gcloud compute ssl-certificates create order-cert --domains=api.foodapp.example --global
gcloud compute target-https-proxies create order-proxy --url-map=order-map --ssl-certificates=order-cert
gcloud compute forwarding-rules create order-fr --global --target-https-proxy=order-proxy --ports=443
```

```hcl
resource "google_compute_firewall" "lb_health" {
  name          = "allow-lb-health"
  network       = google_compute_network.vpc.name
  source_ranges = ["35.191.0.0/16", "130.211.0.0/22"]
  target_tags   = ["order-api"]
  allow { protocol = "tcp", ports = ["8080"] }
}
```

## Real project use

- Private GKE or VM backends with Cloud NAT for outbound calls to payment providers.
- One global IP with Cloud CDN and Cloud Armor (WAF) in front of APIs.

## Common mistakes

- Forgetting the health-check source ranges, so all backends show unhealthy.
- Expecting AWS-style per-AZ subnets.
- Public IPs on every VM instead of NAT.
- Overlapping ranges when you later peer VPCs or connect on-prem.

## Interview corner

<details><summary>How is a GCP VPC different from an AWS VPC?</summary>

A GCP VPC is global and its subnets are regional; an AWS VPC is regional and its subnets live in one AZ. GCP firewall rules are VPC-wide and target tags or service accounts, instead of security groups attached to instances.
</details>

<details><summary>Why use the global external Application Load Balancer?</summary>

One anycast IP worldwide, TLS at Google's edge, routing to the nearest healthy backend region, plus Cloud CDN and Cloud Armor integration.
</details>

## Quick revision

- Global VPC, regional subnets, custom mode.
- Firewall by tag or service account; allow health-check ranges.
- Cloud NAT, Private Google Access, global HTTPS LB.
