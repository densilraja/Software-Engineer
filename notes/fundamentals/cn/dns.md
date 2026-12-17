# DNS

> The **Domain Name System** is a distributed, hierarchical, cached database that turns names like `api.acme.com` into IP addresses (and other records). It's the internet's phone book.

## Hierarchy
```text
. (root)                      13 root server identities (anycast, hundreds of instances)
└── com.                      TLD servers (Verisign)
    └── acme.com.             authoritative servers for acme.com (e.g. Route 53)
        └── api.acme.com.     A 13.234.1.10
```

## Resolution
```text
browser cache → OS cache (/etc/hosts, systemd-resolved) → recursive resolver (ISP, 8.8.8.8, 1.1.1.1)
resolver (iterative):
  → root:  "ask .com servers at a.gtld-servers.net"
  → .com:  "ask acme.com's NS ns-1.awsdns-01.org"
  → acme:  "api.acme.com A 13.234.1.10, TTL 60"
resolver caches answer for TTL and returns it
```
- **Recursive** query: client asks the resolver to do all the work.
- **Iterative** queries: the resolver follows referrals itself.

## Record types
| Type | Purpose |
|---|---|
| A / AAAA | Name → IPv4 / IPv6 |
| CNAME | Alias to another name |
| MX | Mail servers with priority |
| TXT | Arbitrary text: SPF, DKIM, domain verification |
| NS | Delegates a zone to name servers |
| SOA | Zone metadata (serial, timers, negative TTL) |
| SRV | Service host + port (`_sip._tcp`) |
| CAA | Which CAs may issue certificates |
| PTR | Reverse lookup IP → name |

## Caching and TTL
Every answer carries a **TTL**. Lower TTLs before migrations; failures can also be cached (negative caching). Changes "propagate" only as caches expire.

## Transport and security
- UDP port 53 (TCP for large answers/zone transfers).
- **DoH/DoT**: DNS over HTTPS/TLS for privacy.
- **DNSSEC**: signatures prove answers are authentic.
- Attacks: cache poisoning, DNS amplification DDoS, hijacked registrar accounts.

## Tools
```bash
dig api.acme.com +trace     # follow the delegation chain
dig MX acme.com +short
nslookup api.acme.com 1.1.1.1
```

## Real-world view
DNS is used for load balancing (multiple A records, latency/geo routing), service discovery (Kubernetes CoreDNS: `orders.prod.svc.cluster.local`) and failover. "It's always DNS" is a common incident joke for a reason: stale caches and wrong TTLs.

## Interview questions
<details><summary>What happens when you type a URL (DNS part)?</summary>Check browser and OS caches, then ask a recursive resolver, which iteratively queries root, TLD and authoritative servers, caches the answer and returns the IP.</details>
<details><summary>CNAME at the zone apex?</summary>Not allowed by the standard because the apex needs SOA/NS records; providers offer ALIAS/ANAME records instead.</details>
<details><summary>Why can a DNS change take hours to be seen?</summary>Resolvers and clients cache the old record until its TTL expires.</details>

## Quick recap
- Root → TLD → authoritative; resolvers cache by TTL.
- Know A, AAAA, CNAME, MX, TXT, NS.
- dig +trace to debug; lower TTL before changes.
