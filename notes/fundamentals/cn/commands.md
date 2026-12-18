# Networking Commands

> When "the service can't connect", you walk the layers: name resolution → reachability → port → TLS → HTTP. These commands test each layer.

## Interfaces & routes
```bash
ip addr                 # IP addresses (ifconfig on older systems)
ip route                # routing table, default gateway
ip neigh                # ARP table
cat /etc/resolv.conf    # DNS servers
hostname -I
```

## DNS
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

## Reachability & path
```bash
ping -c 4 10.0.1.15                  # ICMP (may be blocked by security groups)
traceroute shop.example.com          # hops (tracepath / mtr for live stats)
mtr -rw shop.example.com
```

## Ports & connections
```bash
nc -zv db.internal 5432              # is the TCP port open?
telnet db.internal 5432
ss -tlnp                             # listening TCP ports with processes (netstat -tlnp)
ss -tan state established | wc -l    # number of established connections
ss -tan | awk '{print $1}' | sort | uniq -c   # count by state (TIME-WAIT, CLOSE-WAIT…)
lsof -i :8080                        # who uses port 8080
```

## HTTP
```bash
curl -i https://shop.example.com/api/health            # headers + body
curl -v https://shop.example.com                       # verbose: DNS, TCP, TLS, request
curl -o /dev/null -s -w 'dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer} total=%{time_total}\n' https://shop.example.com
curl -X POST -H 'Content-Type: application/json' -d '{"sku":"x"}' https://api.example.com/orders
curl --resolve shop.example.com:443:10.0.1.20 https://shop.example.com   # test a specific server
curl -H 'Host: shop.example.com' http://10.0.1.20/                       # virtual host testing
wget -qO- http://localhost:8080/actuator/health
```

## TLS
```bash
openssl s_client -connect shop.example.com:443 -servername shop.example.com </dev/null
openssl s_client -connect shop.example.com:443 </dev/null 2>/dev/null | openssl x509 -noout -dates -subject -issuer
curl -vI https://shop.example.com 2>&1 | grep -E 'SSL|expire|subject'
```

## Packet capture
```bash
sudo tcpdump -i any port 5432 -nn                 # see packets to Postgres
sudo tcpdump -i eth0 host 10.0.1.15 and port 443 -w cap.pcap    # save → open in Wireshark
sudo tcpdump -i any 'tcp[tcpflags] & (tcp-syn|tcp-rst) != 0' -nn   # SYNs and RSTs (handshake problems)
```

## Debug a connection, step by step
```bash
dig +short db.internal                 # 1. name resolves?
ping -c 2 db.internal                  # 2. host reachable? (if ICMP allowed)
nc -zv db.internal 5432                # 3. port open? timeout → firewall/SG; refused → nothing listening
openssl s_client -connect api:443      # 4. TLS ok? certificate valid?
curl -v https://api/health             # 5. HTTP status, headers
```

## Interview questions
<details><summary>"Connection refused" vs "connection timed out"?</summary>Refused: the host answered with RST because nothing listens on that port. Timed out: no answer at all, usually a firewall/security group dropping packets or a routing problem.</details>
<details><summary>How do you see where time goes in an HTTPS request?</summary>curl -w with time_namelookup, time_connect, time_appconnect, time_starttransfer and time_total.</details>

## Quick recap
ip/route for local config, dig for DNS, ping/traceroute for reachability, nc/ss/lsof for ports, curl -v/-w for HTTP, openssl s_client for TLS, tcpdump for packets.
