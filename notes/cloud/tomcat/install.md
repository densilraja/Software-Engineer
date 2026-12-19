# Install Tomcat on Ubuntu

> **Level:** Beginner · A clean install in /opt with its own user and a systemd unit, so it starts on boot.

## In one line

Install Java, create a `tomcat` system user, unpack the Tomcat tarball into /opt/tomcat, give the user ownership and add a systemd service.

## Real-life analogy

Like setting up a shop: hire staff (Java), give the manager a key that opens only the shop (tomcat user), put the stock in (tarball), and set the opening hours (systemd).

## Why it exists

- The apt package is often old. The tarball gives you the exact version.
- A dedicated user limits damage if an app is hacked.
- systemd restarts it after crashes and reboots.

## How it works

1. `sudo apt install -y openjdk-21-jdk` (Tomcat 10.1 needs Java 11+, Tomcat 11 needs Java 17+).
2. `sudo useradd -r -m -U -d /opt/tomcat -s /bin/false tomcat`
3. Download the latest 10.1.x or 11.x `tar.gz` from the Apache Tomcat download page, unpack with `--strip-components=1`.
4. `chown -R tomcat:tomcat /opt/tomcat` and `chmod +x bin/*.sh`.
5. Create `/etc/systemd/system/tomcat.service`, then `daemon-reload` and `enable --now`.
6. Open port 8080 in ufw and the security group.

## Small example

```ini
# /etc/systemd/system/tomcat.service
[Unit]
Description=Apache Tomcat
After=network.target

[Service]
Type=forking
User=tomcat
Group=tomcat
Environment="JAVA_HOME=/usr/lib/jvm/java-21-openjdk-amd64"
Environment="CATALINA_HOME=/opt/tomcat"
Environment="CATALINA_PID=/opt/tomcat/temp/tomcat.pid"
Environment="CATALINA_OPTS=-Xms512m -Xmx1024m"
ExecStart=/opt/tomcat/bin/startup.sh
ExecStop=/opt/tomcat/bin/shutdown.sh
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

## Hands-on: more code and commands

```bash
sudo apt update && sudo apt install -y openjdk-21-jdk
java -version
sudo useradd -r -m -U -d /opt/tomcat -s /bin/false tomcat
VER=10.1.XX     # check the latest on tomcat.apache.org
cd /tmp
wget https://archive.apache.org/dist/tomcat/tomcat-10/v$VER/bin/apache-tomcat-$VER.tar.gz
sudo tar xzf apache-tomcat-$VER.tar.gz -C /opt/tomcat --strip-components=1
sudo chown -R tomcat:tomcat /opt/tomcat
sudo chmod +x /opt/tomcat/bin/*.sh
sudo systemctl daemon-reload
sudo systemctl enable --now tomcat
systemctl status tomcat
sudo ufw allow 8080/tcp
curl -I http://localhost:8080
```

## Real project use

- Bake this into an Ansible role or AMI so every server is identical.
- Put `CATALINA_OPTS` heap sizes to about half of the RAM on a single app box.

## Common mistakes

- Wrong `JAVA_HOME` path: check with `readlink -f $(which java)`.
- Files owned by root, so Tomcat cannot write to logs or work.
- Using `Type=simple` with startup.sh (it forks), so systemd thinks it died.

## Interview corner

<details><summary>Why run Tomcat as its own user?</summary>

If an attacker gets code execution through a web app, they only get the tomcat user's rights, not root. It also keeps file ownership clean.
</details>

## Quick revision

- Java, tomcat user, tarball to /opt/tomcat, chown, systemd unit.
- `systemctl enable --now tomcat`, open 8080.
