# Network Types: PAN, LAN, MAN, WAN

> **Level:** Beginner · Networks are named by how much ground they cover, from your desk to the whole planet.

## In one line

A network is any set of devices that can talk to each other, and we name it by its size: personal (PAN), local (LAN), city (MAN) or wide (WAN).

## Real-life analogy

Think of talking. Whispering to the person next to you is a PAN, talking across one office is a LAN, a city bus route connecting offices is a MAN, and the postal service between countries is a WAN.

## Why it exists

- Each size needs different hardware, speeds and owners. Your Bluetooth earbuds and an undersea cable solve very different problems.
- In DevOps work you constantly ask "is this traffic staying inside the LAN (fast, cheap, private) or crossing the WAN (slower, costs money, needs encryption)?"

## How it works

| Type | Covers | Typical tech | Who owns it | Example |
| --- | --- | --- | --- | --- |
| PAN | about 10 m | Bluetooth, USB, NFC | You | Phone to smartwatch |
| LAN | one building | Ethernet, Wi-Fi, switches | You or your company | Office network, a VPC subnet |
| MAN | a city | Fibre rings, metro Ethernet | ISP or city | Campus links across a city |
| WAN | countries | Leased lines, MPLS, internet, SD-WAN | ISPs, carriers | The internet, office to data centre |

Other names you may meet:

- **WLAN**: a LAN over Wi-Fi.
- **CAN** (campus area network): several LANs on one university or company campus.
- **SAN** (storage area network): a fast private network just for disks.
- **VPN**: an encrypted tunnel that makes a far away device look like it is on your LAN.

## Small example

Your laptop at home sits on a LAN (192.168.1.0/24) behind a router. When you open github.com, the packet leaves the LAN through the router, crosses your ISP's network and the internet (WAN), and reaches a GitHub data centre LAN.

## Hands-on: more code and commands

```bash
ip addr show            # your LAN address, for example 192.168.1.20/24
ip route                # "default via 192.168.1.1" is the router to the WAN
curl -s ifconfig.me     # your public WAN address as the internet sees it
traceroute github.com   # each line is one hop from your LAN out across the WAN
```

In the cloud, a **VPC** is your private LAN, a VPN or Direct Connect links it to the office over the WAN, and the Internet Gateway is the door to the public internet.

## Real project use

- Keep app servers and databases on the same private LAN (same VPC) so DB traffic never touches the internet.
- Use a site-to-site VPN when an on-premise office must reach cloud servers.
- Expect higher latency across the WAN: 1 ms inside a LAN, 50 to 200 ms across continents.

## Common mistakes

- Thinking "private IP" means "secure". It only means not routable on the internet.
- Mixing up a LAN with a subnet. A LAN can hold many subnets.
- Forgetting that WAN data transfer costs money in the cloud.

## Interview corner

<details><summary>What is the difference between a LAN and a WAN?</summary>

A LAN covers one site, is owned by you, and is fast and cheap. A WAN connects sites far apart, usually over carrier or internet links, is slower and costs more per GB.
</details>

<details><summary>Where does a VPN fit?</summary>

A VPN builds an encrypted tunnel over the WAN so a remote device or office behaves as if it were on the same private LAN.
</details>

## Quick revision

- PAN: around you. LAN: one building. MAN: one city. WAN: across countries.
- The internet is the biggest WAN.
- A cloud VPC acts like your private LAN.
