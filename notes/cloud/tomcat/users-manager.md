# Users, Roles and the Manager App

> **Level:** Beginner · The manager app lets you deploy WARs from a browser or from Jenkins, once you add a user and allow remote access.

## In one line

Add users with roles in `conf/tomcat-users.xml`, then relax the IP check in the manager's `context.xml` so you can reach `/manager` from outside the server.

## Real-life analogy

The manager app is the shop's back office. The users file is the staff list with badges, and the context.xml valve is the security guard who by default only lets in people already inside the building (localhost).

## Why it exists

- Deploying by copying files needs SSH. The manager lets tools deploy over HTTP.
- Roles split who can click in the UI and who can use the script API.

## How it works

| Role | Allows |
| --- | --- |
| `manager-gui` | HTML UI at /manager/html |
| `manager-script` | Text API at /manager/text (used by Jenkins and Maven) |
| `manager-jmx` | JMX proxy |
| `manager-status` | Status page only |
| `admin-gui` | Host manager UI at /host-manager/html |

Tomcat refuses remote access by default. The guard is a `RemoteAddrValve` in `webapps/manager/META-INF/context.xml` (and the same file under `host-manager`).

## Small example

```xml
<!-- conf/tomcat-users.xml, inside <tomcat-users> -->
<role rolename="manager-gui"/>
<role rolename="manager-script"/>
<user username="admin" password="ChangeMe-Strong-1" roles="manager-gui,admin-gui"/>
<user username="deployer" password="ChangeMe-Strong-2" roles="manager-script"/>
```

```xml
<!-- webapps/manager/META-INF/context.xml -->
<Valve className="org.apache.catalina.valves.RemoteAddrValve"
       allow="127\.\d+\.\d+\.\d+|::1|203\.0\.113\.10" />
```

Replace `203\.0\.113\.10` with your own IP. In a throwaway lab people comment the valve out; never do that on a real server.

## Hands-on: more code and commands

```bash
sudo nano /opt/tomcat/conf/tomcat-users.xml
sudo nano /opt/tomcat/webapps/manager/META-INF/context.xml
sudo nano /opt/tomcat/webapps/host-manager/META-INF/context.xml
sudo systemctl restart tomcat
# script API
curl -u deployer:ChangeMe-Strong-2 http://server:8080/manager/text/list
curl -u deployer:ChangeMe-Strong-2 "http://server:8080/manager/text/reload?path=/shop"
```

## Real project use

- One `manager-script` user for CI, stored as a Jenkins credential, with no GUI role.
- Allow the manager only from the Jenkins server IP or a VPN range.

## Common mistakes

- 403 Access Denied: the valve still blocks your IP, or the user lacks the role.
- 401 loop: wrong password, or you edited the file but did not restart.
- Giving the CI user `manager-gui` too: the GUI and script roles should be separate.

## Interview corner

<details><summary>Why does /manager give 403 from my laptop after a fresh install?</summary>

The RemoteAddrValve in the manager's context.xml only allows localhost. Add your IP to its allow pattern and restart.
</details>

## Quick revision

- Users and roles in conf/tomcat-users.xml.
- manager-gui for humans, manager-script for tools.
- Remote access: edit the valve in webapps/manager/META-INF/context.xml.
