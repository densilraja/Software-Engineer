# Ports, HTTPS and Tuning

> **Level:** Intermediate · The few settings in server.xml and setenv.sh you actually touch on a real server.

## In one line

Change ports and thread pools in `conf/server.xml`, set heap and JVM flags in `bin/setenv.sh`, and usually let nginx handle HTTPS in front.

## Real-life analogy

server.xml is the floor plan (which doors are open and how many waiters), setenv.sh is the kitchen size (memory).

## Why it exists

- Port 8080 may clash with Jenkins.
- Default thread and connection limits may be too low or too high for your traffic.
- Default heap is a fraction of RAM, which may not fit your app.

## How it works

```xml
<!-- conf/server.xml -->
<Connector port="8090" protocol="HTTP/1.1"
           connectionTimeout="20000"
           maxThreads="200" minSpareThreads="10"
           acceptCount="100" maxConnections="8192"
           redirectPort="8443" />
```

- `maxThreads`: max requests handled at once.
- `acceptCount`: queue length when all threads are busy.
- Shutdown port 8005: set `port="-1"` to disable if you stop with systemd.

```bash
# bin/setenv.sh (create it, Tomcat reads it on start)
export CATALINA_OPTS="-Xms512m -Xmx1g -XX:+UseG1GC -Dspring.profiles.active=prod"
```

HTTPS options: put nginx or an ALB in front and terminate TLS there (simplest), or add a Connector on 8443 with a keystore.

## Small example

Jenkins and Tomcat on one lab box: change Tomcat's connector to 8090, restart, open 8090 in the security group.

## Hands-on: more code and commands

```bash
sudo sed -i 's/port="8080"/port="8090"/' /opt/tomcat/conf/server.xml
sudo systemctl restart tomcat
sudo ss -tlpn | grep java
tail -f /opt/tomcat/logs/catalina.out
ls /opt/tomcat/logs/localhost_access_log.*
ps aux | grep catalina | grep -o 'Xmx[^ ]*'
```

## Real project use

- Remove the default ROOT, docs and examples apps on production.
- Rotate catalina.out with logrotate.
- Turn on the access log valve to see each request and its time.

## Common mistakes

- Editing the port in server.xml but not in the firewall.
- Setting `-Xmx` larger than the instance RAM.
- Leaving the shutdown port open with the default command.

## Interview corner

<details><summary>Requests time out under load. What Tomcat settings do you look at?</summary>

maxThreads and acceptCount on the connector, DB pool size (threads waiting on connections), heap and GC pauses, and the access log times. Then check if the app itself is slow.
</details>

## Quick revision

- server.xml: ports, maxThreads, acceptCount.
- setenv.sh: CATALINA_OPTS heap and flags.
- TLS usually at nginx or ALB.
