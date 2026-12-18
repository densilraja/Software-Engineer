# Spring Cloud Config Server

> **Level:** Intermediate · One server reads configuration from Git and serves it to every service by name and profile, with refresh at runtime.

## In one line

Config Server keeps all services' settings in one versioned Git repo and hands each service the right file for its environment.

## Real-life analogy

A school notice board managed by the office. Every class reads the same board instead of each teacher keeping their own copy of the timetable. When the office changes the exam date, they update the board once and announce "check the board again".

## Why it exists

- **Without it:** each service has its own `application.yml` baked into the jar. Changing a timeout across ten services means ten rebuilds and deploys, and nobody knows who changed what.
- **With it:** config lives in Git with history and review. Services fetch it at startup and can reload some values without a restart.

## How it works

Each numbered step below matches one move in the animation above.

**Startup**

1. **order-service** → **Config Server** (`GET /order-service/prod`): On startup the service asks for its own name and active profile.
2. **Config Server** → **Git repo** (`read files`): The server reads application.yml, order-service.yml and order-service-prod.yml from Git.
3. **Config Server** → **order-service** (`merged properties`): The more specific file wins. The service starts with these values.

**Change a value at runtime**

4. **Git repo** (`commit: timeout=3s`): Someone changes a timeout and pushes to Git.
5. **order-service** → **Config Server** (`POST /actuator/busrefresh`): A refresh is triggered once.
6. **Config Server** → **Cloud Bus** (`RefreshRemoteApplicationEvent`): Spring Cloud Bus broadcasts the refresh to all instances.
7. **Cloud Bus** → **order-service** (`refresh`): Beans marked @RefreshScope and @ConfigurationProperties pick up the new value without a restart.

## Small example

```java
@SpringBootApplication
@EnableConfigServer
public class ConfigServerApp { }
```

```yaml
# config-server application.yml
server.port: 8888
spring.cloud.config.server.git:
  uri: https://github.com/acme/app-config
  default-label: main
  search-paths: '{application}'
```

```text
app-config/
  application.yml               # shared by everyone
  order-service/order-service.yml
  order-service/order-service-prod.yml
```

```yaml
# order-service application.yml
spring:
  application.name: order-service
  profiles.active: prod
  config.import: "configserver:http://config-server:8888"
```

**Expected output** (`curl localhost:8888/order-service/prod`):

```json
{"name":"order-service","profiles":["prod"],"label":"main",
 "propertySources":[
   {"name":".../order-service-prod.yml","source":{"payment.timeout":"3s"}},
   {"name":".../order-service.yml","source":{"payment.timeout":"5s","feature.newCheckout":"false"}},
   {"name":".../application.yml","source":{"management.endpoints.web.exposure.include":"health,info,refresh"}}]}
```

## Hands-on: more code and commands

### Reload values without a restart

```java
@ConfigurationProperties(prefix = "payment")
public record PaymentProps(Duration timeout) { }        // rebound on refresh

@RestController
@RefreshScope                                            // bean recreated on refresh
class FlagController {
    @Value("${feature.newCheckout}") boolean newCheckout;
    @GetMapping("/flags") Map<String, Boolean> flags() { return Map.of("newCheckout", newCheckout); }
}
```

```bash
curl -X POST localhost:8080/actuator/refresh        # one instance
curl -X POST localhost:8080/actuator/busrefresh     # all instances via Spring Cloud Bus
```

### Secrets

```bash
curl localhost:8888/encrypt -d 'db-password-123'    # needs encrypt.key on the server
```

```yaml
spring.datasource.password: '{cipher}AQB5k...'
```

Better still, keep secrets in Vault or AWS Secrets Manager and let the Config Server's Vault backend or the app read them directly.

## Real project use

A team with fifteen services keeps one config repo with a folder per service and a file per environment. Changes go through pull requests, so there is a review and an audit trail. Feature flags and timeouts are refreshable; database URLs require a restart on purpose.

## Common mistakes

- Making the Config Server a single point of failure. Run two instances behind a load balancer, and use `optional:` or `fail-fast` with retry deliberately.
- Storing plain-text passwords in the Git repo.
- Expecting `@Value` fields on normal beans to change after refresh. Only `@RefreshScope` beans and `@ConfigurationProperties` are rebound.
- Refreshing things that cannot change safely at runtime, like connection pool sizes.

## Interview corner

<details><summary>How does a service get its configuration from Config Server?</summary>
It sets spring.application.name, the active profile and spring.config.import=configserver:URL. At startup it calls /{application}/{profile}/{label} and adds the returned property sources ahead of its local ones.
</details>

<details><summary>How do you change config without restarting?</summary>
Update Git, then call /actuator/refresh on an instance or /actuator/busrefresh to broadcast through Spring Cloud Bus. @RefreshScope beans are recreated and @ConfigurationProperties beans are rebound.
</details>

<details><summary>Config Server vs Kubernetes ConfigMaps?</summary>
Config Server adds Git history, per-profile merging and refresh events for any platform. On Kubernetes, ConfigMaps and Secrets are native and usually enough, especially with GitOps tools that keep them in Git anyway.
</details>

## Quick revision

- **Lookup:** `/{application}/{profile}/{label}` from Git.
- **Precedence:** app-profile file beats app file beats `application.yml`.
- **Refresh:** `/actuator/refresh` or `/actuator/busrefresh`; only `@RefreshScope` and `@ConfigurationProperties` change.
- **Secrets:** `{cipher}` values or, better, Vault.
- **Run at least two** Config Server instances.
