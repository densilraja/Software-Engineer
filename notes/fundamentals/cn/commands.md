# Networking Commands

> **Level:** Beginner · When "the service can't connect", you walk the layers: name resolution → reachability → port → TLS → HTTP.

## In one line

When "the service can't connect", you walk the layers: name resolution → reachability → port → TLS → HTTP.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Networking Commands**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** When "the service can't connect", you walk the layers: name resolution → reachability → port → TLS → HTTP.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **App host** → **DNS** (`resolves to 10.0.11.20`): Name resolution works.
2. **App host** → **Route / ICMP** (`ping blocked (normal in AWS)`): ICMP is often filtered; don't stop here.
3. **App host** → **TCP port** (`nc -zv → timed out`): Timeout = packets dropped: security group / NACL / route.
4. **TCP port** → **db.internal:5432** (`fix SG: allow 5432 from app-sg`): After the fix: 'succeeded'.
5. **App host** → **TLS / HTTP** (`psql sslmode=require / curl -v`): Finally verify TLS and the application protocol.

## Small example

```bash
curl -i https://shop.example.com/api/health            # headers + body
curl -v https://shop.example.com                       # verbose: DNS, TCP, TLS, request
curl -o /dev/null -s -w 'dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\n' https://shop.example.com
curl -X POST -H 'Content-Type: application/json' -d '{"sku":"x"}' https://api.example.com/orders
curl --resolve shop.example.com:443:10.0.1.20 https://shop.example.com   # test a specific server
curl -H 'Host: shop.example.com' http://10.0.1.20/                       # virtual host testing
wget -qO- http://localhost:8080/actuator/health
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Interfaces & routes

```bash
ip addr                 # IP addresses (ifconfig on older systems)
ip route                # routing table, default gateway
ip neigh                # ARP table
cat /etc/resolv.conf    # DNS servers
hostname -I
```

## Real project use

Every time a user taps **'Place Order' on a mobile app**, this is what carries their request safely across Wi-Fi/5G to your backend.

## Common mistakes

- Skipping the basics of **Networking Commands** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Networking Commands** locally.
- Copying a snippet from the internet without checking how **Networking Commands** behaves under real production load.

## Interview corner

<details><summary>"Connection refused" vs "connection timed out"?</summary>
Refused: the host answered with RST because nothing listens on that port. Timed out: no answer at all, usually a firewall/security group dropping packets or a routing problem.
</details>

<details><summary>How do you see where time goes in an HTTPS request?</summary>
curl -w with time_namelookup, time_connect, time_appconnect, time_starttransfer and time_total.
</details>

<details><summary>Explain Networking Commands in simple words.</summary>
When "the service can't connect", you walk the layers: name resolution → reachability → port → TLS → HTTP. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

## Quick revision

- **What it is:** When "the service can't connect", you walk the layers: name resolution → reachability → port → TLS → HTTP.
- **Watch out:** Skipping the basics of Networking Commands and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `resolves to 10.0.11.20` and finishes at `psql sslmode=require / curl -v`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Networking Commands** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
dig shop.example.com                 # A record + TTL
dig +short shop.example.com
dig shop.example.com AAAA | CNAME | MX | TXT | NS
dig @8.8.8.8 shop.example.com        # ask a specific resolver
dig +trace shop.example.com          # follow root → TLD → authoritative
nslookup shop.example.com
host shop.example.com
getent hosts orders.shop.svc.cluster.local    # what the OS resolver returns (incl. /etc/hosts)
```

```bash
ping -c 4 10.0.1.15                  # ICMP (may be blocked by security groups)
traceroute shop.example.com          # hops (tracepath / mtr for live stats)
mtr -rw shop.example.com
```

```bash
nc -zv db.internal 5432              # is the TCP port open?
telnet db.internal 5432
ss -tlnp                             # listening TCP ports with processes (netstat -tlnp)
ss -tan state established | wc -l    # number of established connections
ss -tan | awk '{print $1}' | sort | uniq -c   # count by state (TIME-WAIT, CLOSE-WAIT…)
lsof -i :8080                        # who uses port 8080
```

```bash
curl -i https://shop.example.com/api/health            # headers + body
curl -v https://shop.example.com                       # verbose: DNS, TCP, TLS, request
curl -o /dev/null -s -w 'dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\n' https://shop.example.com
curl -X POST -H 'Content-Type: application/json' -d '{"sku":"x"}' https://api.example.com/orders
curl --resolve shop.example.com:443:10.0.1.20 https://shop.example.com   # test a specific server
curl -H 'Host: shop.example.com' http://10.0.1.20/                       # virtual host testing
wget -qO- http://localhost:8080/actuator/health
```

```bash
openssl s_client -connect shop.example.com:443 -servername shop.example.com </dev/null
openssl s_client -connect shop.example.com:443 </dev/null 2>/dev/null | openssl x509 -noout -dates -subject -issuer
curl -vI https://shop.example.com 2>&1 | grep -E 'SSL|expire|subject'
```

```bash
sudo tcpdump -i any port 5432 -nn                 # see packets to Postgres
sudo tcpdump -i eth0 host 10.0.1.15 and port 443 -w cap.pcap    # save → open in Wireshark
sudo tcpdump -i any 'tcp[tcpflags] & (tcp-syn|tcp-rst) != 0' -nn   # SYNs and RSTs (handshake problems)
```

```bash
dig +short db.internal                 # 1. name resolves?
ping -c 2 db.internal                  # 2. host reachable? (if ICMP allowed)
nc -zv db.internal 5432                # 3. port open? timeout → firewall/SG; refused → nothing listening
openssl s_client -connect api:443      # 4. TLS ok? certificate valid?
curl -v https://api/health             # 5. HTTP status, headers
```
