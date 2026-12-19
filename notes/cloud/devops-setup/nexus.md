# Nexus Repository

> **Level:** Intermediate · Your own artifact store for Maven, Docker and npm packages.

## In one line

Unpack the Nexus bundle into /opt, run it as a `nexus` user with a systemd unit, open port 8081 and log in with the generated admin password.

## Real-life analogy

A company warehouse: finished goods (your jars) go in, and it also keeps copies of supplier goods (Maven Central) so you do not drive to the supplier every time.

## Why it exists

Store release and snapshot jars from CI, proxy and cache public repos, and keep builds working even if the internet is slow.

## How it works

```bash
VER=3.XX.Y-ZZ      # check the Sonatype download page
cd /opt
sudo wget https://download.sonatype.com/nexus/3/nexus-unix-x86-64-$VER.tar.gz -O nexus.tar.gz
sudo tar xvzf nexus.tar.gz --keep-directory-symlink
sudo mv nexus-$VER nexus           # leaves /opt/sonatype-work next to it
sudo useradd -r -M -d /opt/nexus -s /bin/false nexus
sudo chown -R nexus:nexus /opt/nexus /opt/sonatype-work
echo 'run_as_user="nexus"' | sudo tee /opt/nexus/bin/nexus.rc
```

The archive name changes between releases (recent ones say `unix` or `linux` and `x86-64` or `x86_64`), so copy the exact name from the download page. Recent bundles include their own Java; older 3.x needed Java 17 installed.

```ini
# /etc/systemd/system/nexus.service
[Unit]
Description=Nexus Repository
After=network.target
[Service]
Type=forking
LimitNOFILE=65536
User=nexus
ExecStart=/opt/nexus/bin/nexus start
ExecStop=/opt/nexus/bin/nexus stop
Restart=on-abort
[Install]
WantedBy=multi-user.target
```

## Small example

```bash
sudo systemctl daemon-reload && sudo systemctl enable --now nexus
sudo cat /opt/sonatype-work/nexus3/admin.password
```

Open `http://<ip>:8081`, sign in as admin with that password, set a new one, and choose whether anonymous access is allowed.

## Hands-on: more code and commands

```bash
tail -f /opt/sonatype-work/nexus3/log/nexus.log
sudo ss -tlpn | grep 8081
docker run -d -p 8081:8081 --name nexus -v nexus-data:/nexus-data sonatype/nexus3   # container option
```

## Real project use

Default repos: maven-releases, maven-snapshots, maven-central (proxy) and maven-public (group). See Maven, "Deploying to Nexus" for the build side.

## Common mistakes

- Starting it with 2 GB RAM: it is slow or killed. Give 4 GB or more.
- Running as root, then fixing ownership later.
- First start takes a few minutes; be patient before calling it broken.

## Interview corner

<details><summary>Why use an artifact repository instead of building on every server?</summary>

Build once, deploy the same tested artifact everywhere. Nexus keeps versioned releases, gives rollbacks, and caches public dependencies.
</details>

## Quick revision

- /opt/nexus + /opt/sonatype-work, nexus user, systemd.
- Port 8081, admin.password file.
- 4 GB RAM or more.
