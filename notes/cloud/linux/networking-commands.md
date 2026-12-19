# Networking Commands

> **Level:** Beginner · Debug DNS, reachability, open ports and HTTP responses from the terminal in seconds.

## In one line

Debug DNS, reachability, open ports and HTTP responses from the terminal in seconds.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Networking Commands**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Debug DNS, reachability, open ports and HTTP responses from the terminal in seconds.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **1. dig** → **2. nc -zv** (`dig api.paygateway.in, IP OK`): The name resolves to the right IP, so DNS is fine.
2. **2. nc -zv** → **3. curl -v** (`nc -zv ip 443, open`): The port answers, so the firewall and security group are fine.
3. **3. curl -v** → **4. ss -tulpn** (`curl -v, 200 OK`): TLS and HTTP work from the server. The problem is in the app's config (wrong URL), found in 3 minutes.

## Small example

```bash
curl -v -i -X GET https://api.example.com/health  # full headers + TLS
curl -w "%{http_code} %{time_total}s\n" -o /dev/null -s https://example.com
ss -tulpn                                         # listening TCP/UDP sockets
ping -c 4 8.8.8.8                                 # ICMP reachability
dig +short example.com A                          # DNS lookup
nc -zv db.internal 5432                           # test if TCP port is open
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Skipping the basics of **Networking Commands** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Networking Commands** locally.
- Copying a snippet from the internet without checking how **Networking Commands** behaves under real production load.

## Interview corner

<details><summary>How do you debug 'Connection refused' vs 'Connection timed out'?</summary>
'Refused' means packets reached the host, but nothing is listening on that port (check ss -tulpn and service status). 'Timed out' means a firewall/security group dropped the packets silently.
</details>

<details><summary>Explain Networking Commands in simple words.</summary>
Debug DNS, reachability, open ports and HTTP responses from the terminal in seconds. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

<details><summary>When would you use Networking Commands in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Debug DNS, reachability, open ports and HTTP responses from the terminal in seconds.
- DNS → dig · Port open → nc -zv / ss -tulpn · HTTP/TLS → curl -v · Route → traceroute.
- Some cloud servers block ICMP (ping): always verify TCP reachability on the actual port with `nc -zv host port` or `curl`.
- **Watch out:** Skipping the basics of Networking Commands and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `IP OK` and finishes at `200 OK`.
