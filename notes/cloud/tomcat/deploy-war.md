# Deploying WAR Files

> **Level:** Intermediate · Five ways to get a WAR onto Tomcat, from drag and drop to a pipeline.

## In one line

Build a WAR with Maven, then either copy it into `webapps/`, upload it in the manager UI, or PUT it to the manager text API from a script or Jenkins.

## Real-life analogy

Like delivering a parcel: hand it in at the counter (copy over SSH), use the self service locker (manager UI), or book a courier pickup (Jenkins plugin).

## Why it exists

- Teams want repeatable deploys without logging into servers.
- Auto deploy (`autoDeploy="true"` in server.xml) watches webapps/, so a copied file goes live.

## How it works

1. `pom.xml` has `<packaging>war</packaging>`. For Spring Boot, extend `SpringBootServletInitializer` and mark `spring-boot-starter-tomcat` as `provided`.
2. `mvn clean package` makes `target/shop.war`.
3. Deploy with one of:
   - `scp` to `/opt/tomcat/webapps/`
   - Manager UI: "WAR file to deploy", choose file, Deploy
   - `curl -T shop.war ".../manager/text/deploy?path=/shop&update=true"`
   - Jenkins "Deploy to container" plugin (post build action)
   - A Maven plugin such as cargo
4. Check `logs/catalina.out` and hit the URL.

## Small example

```java
@SpringBootApplication
public class ShopApplication extends SpringBootServletInitializer {
  @Override
  protected SpringApplicationBuilder configure(SpringApplicationBuilder b) {
    return b.sources(ShopApplication.class);
  }
  public static void main(String[] args) { SpringApplication.run(ShopApplication.class, args); }
}
```

```xml
<packaging>war</packaging>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-tomcat</artifactId>
  <scope>provided</scope>
</dependency>
```

## Hands-on: more code and commands

```bash
mvn clean package -DskipTests
scp target/shop.war ubuntu@server:/tmp/
ssh ubuntu@server 'sudo mv /tmp/shop.war /opt/tomcat/webapps/ && sudo chown tomcat: /opt/tomcat/webapps/shop.war'
# manager API
curl -u deployer:$PASS -T target/shop.war "http://server:8080/manager/text/deploy?path=/shop&update=true"
curl -u deployer:$PASS "http://server:8080/manager/text/undeploy?path=/shop"
# deploy as the root app
cp shop.war /opt/tomcat/webapps/ROOT.war
```

Jenkins freestyle: Post build action "Deploy war/ear to a container", WAR `**/*.war`, context `/shop`, container Tomcat 9.x Remote, credentials of the manager-script user, URL `http://server:8080`.

## Real project use

- Name the file `ROOT.war` to serve at `/`.
- Keep the last good WAR so you can roll back by redeploying it.
- For zero downtime use two Tomcats behind nginx or an ALB and deploy one at a time.

## Common mistakes

- Forgetting `provided` scope, so two Tomcats clash in the WAR.
- Deploying while the old app is still unpacking: use `update=true` or undeploy first.
- Memory leak warnings after many hot redeploys: restart Tomcat now and then.

## Interview corner

<details><summary>How do you turn a Spring Boot jar app into a WAR for Tomcat?</summary>

Change packaging to war, extend SpringBootServletInitializer, set the tomcat starter to provided, build with mvn package and deploy the WAR.
</details>

## Quick revision

- war packaging, SpringBootServletInitializer, provided tomcat.
- Copy, UI, curl -T to /manager/text/deploy, or Jenkins plugin.
- ROOT.war serves at /.
