# IP Address Classes and Types

> **Level:** Beginner · Before CIDR, IPv4 was cut into fixed classes. You still need them for interviews and for reading old docs.

## In one line

An IPv4 address is 32 bits written as four numbers (0 to 255). Its first number tells the old "class", and some ranges are reserved as private.

## Real-life analogy

A phone number has a country code, an area code and a line number. In the class system the first octet told you how big the "area code" (network part) was.

## Why it exists

- Routers need to know which part of an address is the network and which part is the host.
- Classes were the first answer. CIDR (/24, /16) replaced them in 1993, but the private ranges and the vocabulary stayed.

## How it works

| Class | First octet | Default mask | Networks vs hosts | Used for |
| --- | --- | --- | --- | --- |
| A | 1 to 126 | 255.0.0.0 (/8) | few networks, 16 million hosts each | very large orgs |
| B | 128 to 191 | 255.255.0.0 (/16) | 16k networks, 65k hosts | medium orgs |
| C | 192 to 223 | 255.255.255.0 (/24) | 2 million networks, 254 hosts | small networks |
| D | 224 to 239 | none | multicast groups | streaming, routing protocols |
| E | 240 to 255 | none | experimental | reserved |

127.x.x.x is loopback (your own machine), which is why class A stops at 126.

**Private ranges (RFC 1918)**, not routed on the internet:

- 10.0.0.0/8
- 172.16.0.0/12 (172.16 to 172.31)
- 192.168.0.0/16

**Other types:**

- **Public IP**: unique on the internet, given by an ISP or cloud.
- **Static IP**: fixed, set by hand or reserved (an AWS Elastic IP).
- **Dynamic IP**: leased by DHCP and can change after reboot.
- **APIPA** 169.254.x.x: what a machine gives itself when DHCP fails. On AWS, 169.254.169.254 is the instance metadata service.

## Small example

`10.0.1.25` is class A by its first octet and private. In AWS it would usually live in a VPC like 10.0.0.0/16 with a subnet 10.0.1.0/24, which is CIDR, not class.

## Hands-on: more code and commands

```bash
ip -4 addr show                 # see your private address
hostname -I                     # quick list of local IPs
curl -s ifconfig.me             # your public IP
ipcalc 10.0.1.25/24             # network, broadcast, host range (apt install ipcalc)
cat /etc/netplan/*.yaml         # static vs dhcp4: true on Ubuntu servers
```

## Real project use

- Pick a VPC range from the private blocks and make sure it does not clash with the office network you will VPN into.
- Use an Elastic IP or a load balancer DNS name, never a dynamic public IP, for anything others depend on.

## Common mistakes

- Saying 172.x is always private. Only 172.16 to 172.31 is.
- Using the class default mask when the network is really a /26 or /20.
- Hard coding a dynamic public IP of an EC2 instance; it changes on stop and start.

## Interview corner

<details><summary>Why is CIDR better than classes?</summary>

Classes wasted addresses: a company needing 500 hosts had to take a class B with 65k. CIDR lets you pick any prefix length, so a /23 gives exactly 510 hosts.
</details>

<details><summary>Name the private IPv4 ranges.</summary>

10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. NAT translates them to a public IP when they go to the internet.
</details>

## Quick revision

- A 1-126, B 128-191, C 192-223, D multicast, E experimental, 127 loopback.
- Private: 10/8, 172.16/12, 192.168/16.
- Static stays, dynamic is leased by DHCP. CIDR replaced classes.
