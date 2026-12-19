# Common Ports and Protocols

> **Level:** Beginner · An IP finds the machine, a port finds the program on that machine.

## In one line

A port is a number from 0 to 65535 that tells the operating system which program should get the traffic, and well known services have fixed ports.

## Real-life analogy

An IP address is the apartment building, the port is the flat number. The postman (TCP/IP) needs both to deliver the letter to the right person.

## Why it exists

- One server runs many programs (web, SSH, database). Ports keep their traffic apart.
- Firewalls and security groups are mostly lists of allowed ports, so you must know them by heart.

## How it works

- 0 to 1023: well known ports, need root to bind on Linux.
- 1024 to 49151: registered ports (databases, app servers).
- 49152 to 65535: ephemeral ports the client side picks for each connection.

| Port | Protocol | Transport | What it does |
| --- | --- | --- | --- |
| 20, 21 | FTP | TCP | File transfer (data, control). Plain text, avoid |
| 22 | SSH / SFTP / SCP | TCP | Secure shell and file copy |
| 23 | Telnet | TCP | Old plain text remote shell, never use |
| 25 | SMTP | TCP | Server to server mail (587 for client submit) |
| 53 | DNS | UDP and TCP | Name lookups |
| 67, 68 | DHCP | UDP | Address leases |
| 80 | HTTP | TCP | Web |
| 110 | POP3 | TCP | Download mail |
| 143 | IMAP | TCP | Read mail on server |
| 443 | HTTPS | TCP (and UDP for HTTP/3) | Web over TLS |
| 3306 | MySQL | TCP | Database |
| 5432 | PostgreSQL | TCP | Database |
| 6379 | Redis | TCP | Cache |
| 8080 | Tomcat, Jenkins, Spring Boot | TCP | App servers |
| 9000 | SonarQube | TCP | Code quality |
| 8081 | Nexus | TCP | Artifact repo |
| 9090 / 9100 / 3000 | Prometheus / Node Exporter / Grafana | TCP | Monitoring |
| 6443 | Kubernetes API | TCP | Cluster control |

## Small example

`curl http://10.0.1.25:8080/health` means: go to machine 10.0.1.25, knock on port 8080, and speak HTTP to whatever listens there (maybe Tomcat).

## Hands-on: more code and commands

```bash
sudo ss -tulpn                    # what is listening on which port, and which process
sudo ss -tulpn | grep 8080
nc -zv 10.0.1.25 3306             # can I reach this port?
sudo ufw allow 22/tcp             # open a port on Ubuntu firewall
sudo ufw allow 8080/tcp
grep -w 443 /etc/services         # the OS list of known ports
```

## Real project use

- Security group for a web server: 22 from your IP only, 80 and 443 from anywhere.
- Databases (3306, 5432) only from the app server's security group, never 0.0.0.0/0.
- Run the app on 8080 and put nginx in front on 80/443, so the app does not need root.

## Common mistakes

- Opening 22 or 3306 to the whole internet.
- Forgetting the OS firewall (ufw) when the security group is already open, or the other way round.
- Two programs on the same port: "Address already in use".

## Interview corner

<details><summary>Which ports would you open for a public web app on EC2?</summary>

80 and 443 from anywhere, 22 only from my office or bastion IP. The database port stays closed to the internet and allows only the app's security group.
</details>

<details><summary>What is an ephemeral port?</summary>

The temporary high port the client picks for its side of a connection, for example 52344 talking to server port 443.
</details>

## Quick revision

- 21 FTP, 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS.
- 3306 MySQL, 5432 Postgres, 6379 Redis, 8080 app servers, 9000 Sonar, 8081 Nexus.
- Check with `ss -tulpn`, test with `nc -zv`.
