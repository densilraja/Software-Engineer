# Networking Commands

> Debug DNS, reachability, open ports and HTTP responses from the terminal in seconds.

## Runnable example

```bash
curl -v -i -X GET https://api.example.com/health  # full headers + TLS
curl -w "%{http_code} %{time_total}s\n" -o /dev/null -s https://example.com
ss -tulpn                                         # listening TCP/UDP sockets
ping -c 4 8.8.8.8                                 # ICMP reachability
dig +short example.com A                          # DNS lookup
nc -zv db.internal 5432                           # test if TCP port is open
```

## Common pitfalls (watch out)

- **Watch out:** Some cloud servers block ICMP (ping) — always verify TCP reachability on the actual port with `nc -zv host port` or `curl`.

## Interview questions

<details><summary>How do you debug 'Connection refused' vs 'Connection timed out'?</summary>
'Refused' means packets reached the host, but nothing is listening on that port (check `ss -tulpn` and service status). 'Timed out' means a firewall/security group dropped the packets silently.
</details>

## Quick recap

- DNS → dig · Port open → nc -zv / ss -tulpn · HTTP/TLS → curl -v · Route → traceroute.
