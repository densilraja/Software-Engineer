# DNS

> **Level:** Beginner · The Domain Name System is a distributed, hierarchical, cached database that turns names like api.acme.com into IP addresses (and other records).

## In one line

The Domain Name System is a distributed, hierarchical, cached database that turns names like api.acme.com into IP addresses (and other records).

## Real-life analogy

DNS is your phone's Contacts app. You tap 'Mom' (`google.com`), and the phone silently dials her 10-digit number (`142.250.190.46`).

## Why it exists

- **Without it:** Without **DNS**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The Domain Name System is a distributed, hierarchical, cached database that turns names like api.acme.com into IP addresses (and other records).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Cold lookup**

1. **Browser** → **OS stub resolver** (`getaddrinfo(api.acme.com)`): Browser cache miss; ask the OS.
2. **OS stub resolver** → **Recursive resolver** (`recursive query (UDP 53)`): OS cache miss; ask the configured resolver to do the full job.
3. **Recursive resolver** → **Root server** (`api.acme.com?`): The resolver starts at the root (whose addresses it knows).
4. **Root server** → **Recursive resolver** (`referral: .com NS`): The root only knows who handles .com.
5. **Recursive resolver** → **.com TLD** (`api.acme.com?`): Iterative query to the TLD.
6. **.com TLD** → **Recursive resolver** (`referral: ns-1.awsdns…`): The TLD knows acme.com's name servers.
7. **Recursive resolver** → **Authoritative** (`api.acme.com?`): Ask the authoritative server.
8. **Authoritative** → **Recursive resolver** (`A 13.234.1.10 TTL 60`): The final answer, cached by the resolver for 60 s.
9. **Recursive resolver** → **Browser** (`13.234.1.10`): Total maybe 50–150 ms.

**Cached**

10. **Browser** → **OS stub resolver** (`same name, 20 s later`): Another tab asks.
11. **OS stub resolver** → **Recursive resolver** (`query`): Even if the OS cache missed…
12. **Recursive resolver** → **Browser** (`cache hit (TTL 40 s left)`): …the resolver answers in ~1 ms without contacting root, TLD or authoritative servers.

## Small example

```bash
dig api.acme.com +trace     # follow the delegation chain
dig MX acme.com +short
nslookup api.acme.com 1.1.1.1
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Hierarchy

```text
. (root)                      13 root server identities (anycast, hundreds of instances)
└── com.                      TLD servers (Verisign)
    └── acme.com.             authoritative servers for acme.com (e.g. Route 53)
        └── api.acme.com.     A 13.234.1.10
```

### Resolution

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

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **DNS** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **DNS** locally.
- Copying a snippet from the internet without checking how **DNS** behaves under real production load.

## Interview corner

<details><summary>What happens when you type a URL (DNS part)?</summary>
Check browser and OS caches, then ask a recursive resolver, which iteratively queries root, TLD and authoritative servers, caches the answer and returns the IP.
</details>

<details><summary>CNAME at the zone apex?</summary>
Not allowed by the standard because the apex needs SOA/NS records; providers offer ALIAS/ANAME records instead.
</details>

<details><summary>Why can a DNS change take hours to be seen?</summary>
Resolvers and clients cache the old record until its TTL expires.
</details>

## Quick revision

- **What it is:** The Domain Name System is a distributed, hierarchical, cached database that turns names like api.acme.com into IP addresses (and other records).
- Root → TLD → authoritative; resolvers cache by TTL.
- Know A, AAAA, CNAME, MX, TXT, NS.
- dig +trace to debug; lower TTL before changes.
- **Recursive** query: client asks the resolver to do all the work.

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
