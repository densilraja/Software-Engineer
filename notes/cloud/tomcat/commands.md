# Tomcat Commands Cheat Sheet

> **Level:** Beginner · The commands you need day to day with a standalone Tomcat.

## In one line

Start and stop with systemd or the bin scripts, deploy by copying or curl to the manager, and read catalina.out when anything goes wrong.

## Real-life analogy

A laminated card next to the shop's light switches: open, close, check the till, restock.

## Why it exists

So you do not have to remember paths and URLs under pressure.

## How it works

```bash
# service
sudo systemctl start|stop|restart|status tomcat
journalctl -u tomcat -f
# scripts
/opt/tomcat/bin/startup.sh
/opt/tomcat/bin/shutdown.sh
/opt/tomcat/bin/catalina.sh run        # foreground, logs to screen
/opt/tomcat/bin/version.sh
# logs
tail -f /opt/tomcat/logs/catalina.out
ls -lt /opt/tomcat/logs | head
# apps
ls /opt/tomcat/webapps
sudo cp app.war /opt/tomcat/webapps/
sudo rm -rf /opt/tomcat/webapps/app /opt/tomcat/webapps/app.war
# manager text API
curl -u deployer:$PASS http://localhost:8080/manager/text/list
curl -u deployer:$PASS -T app.war "http://localhost:8080/manager/text/deploy?path=/app&update=true"
curl -u deployer:$PASS "http://localhost:8080/manager/text/stop?path=/app"
curl -u deployer:$PASS "http://localhost:8080/manager/text/start?path=/app"
curl -u deployer:$PASS http://localhost:8080/manager/text/serverinfo
# checks
sudo ss -tlpn | grep 8080
curl -I http://localhost:8080/app/
```

## Small example

App shows 404 after deploy: `ls webapps` (did it unpack?), `tail catalina.out` (did it fail to start?), then `manager/text/list` (is it running or stopped?).

## Hands-on: more code and commands

```bash
grep -i -E 'SEVERE|Exception' /opt/tomcat/logs/catalina.out | tail -20
sudo -u tomcat /opt/tomcat/bin/catalina.sh configtest
```

## Real project use

Keep these in a runbook for on call.

## Common mistakes

Running the scripts with sudo as root, which leaves root owned files the service cannot touch later.

## Interview corner

<details><summary>Where do you look first when a WAR does not start?</summary>

catalina.out and the localhost log for SEVERE errors, usually a missing class, a bad config value or a port clash.
</details>

## Quick revision

- systemctl for the service, catalina.out for errors, /manager/text for deploys.
