# Apache Tomcat

> **Level:** Beginner · The classic Java web server that runs WAR files. Still the default target in many CI/CD labs and older company apps.

## In one line

Tomcat is an open source servlet container: it listens for HTTP, hands each request to your Java web app, and sends the response back.

## Real-life analogy

Tomcat is a restaurant kitchen with a head chef at the door. Each WAR file is a separate menu (app). The chef reads the order (URL), passes it to the right station (servlet), and sends the plate out.

## Why it exists

- Java web apps (servlets, JSP, Spring MVC) need a container that implements the Jakarta Servlet spec.
- One Tomcat can host many apps, each under its own context path like `/shop` or `/admin`.
- Spring Boot embeds Tomcat inside the jar, but many teams still deploy WARs to a standalone Tomcat.

## How it works

| Part | What it does |
| --- | --- |
| Connector | Listens on a port (8080 HTTP, 8443 HTTPS) and turns bytes into requests |
| Engine / Host | Picks the virtual host (`localhost`) |
| Context | One deployed app, from `webapps/app.war` to `/app` |
| Catalina | The servlet engine that calls your code |
| Manager app | Web UI and text API to deploy, start, stop and undeploy apps |

Folder layout under `CATALINA_HOME`:

- `bin/` startup.sh, shutdown.sh, catalina.sh
- `conf/` server.xml (ports), tomcat-users.xml (users), context.xml
- `webapps/` drop WARs here
- `logs/` catalina.out, access logs
- `work/`, `temp/` compiled JSPs and temp files

Versions: Tomcat 10.1 and 11 use the `jakarta.*` namespace (needed for Spring Boot 3 / Spring 6). Tomcat 9 is the last on `javax.*`.

## Small example

Copy `shop.war` into `webapps/`. Tomcat unpacks it to `webapps/shop/` and serves it at `http://server:8080/shop/`.

## Hands-on: more code and commands

```bash
/opt/tomcat/bin/startup.sh
tail -f /opt/tomcat/logs/catalina.out
cp target/shop.war /opt/tomcat/webapps/
curl -I http://localhost:8080/shop/
/opt/tomcat/bin/shutdown.sh
```

## Real project use

- Jenkins builds a WAR with Maven and deploys it to Tomcat on EC2.
- nginx sits in front on 80/443 and proxies to Tomcat on 8080.

## Common mistakes

- Deploying a `javax` WAR on Tomcat 10+ (ClassNotFound for javax.servlet).
- Leaving the manager app open to the world with weak passwords.
- Running Tomcat as root.

## Interview corner

<details><summary>Embedded Tomcat vs standalone Tomcat?</summary>

Embedded comes inside the Spring Boot jar, one app per process, configured through application.yml. Standalone is a separate server that can host many WARs and is configured through server.xml. Containers and microservices favour embedded.
</details>

## Quick revision

- Servlet container, default port 8080.
- WAR in webapps = app at /name.
- Tomcat 10.1+ is jakarta, 9 is javax.
