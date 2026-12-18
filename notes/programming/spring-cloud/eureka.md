# Service Discovery with Eureka

> **Level:** Beginner · Services register themselves with Eureka and look each other up by name instead of hard-coded IP addresses.

## In one line

Eureka is a phone book for services: instances register their address, and callers look up a name to get a live address.

## Real-life analogy

A hospital reception desk. Doctors sign in when their shift starts and sign out when they leave. Patients ask reception for "cardiology", not for a room number, and reception sends them to whichever cardiologist is in. If a doctor stops checking in, reception stops sending patients there.

## Why it exists

- **Without it:** you hard-code `http://10.0.1.5:8081`. When the service scales to three instances or moves to a new machine, every caller breaks.
- **With it:** callers use `http://inventory-service`, and the list of instances updates by itself as they start, stop or crash.

## How it works

Each numbered step below matches one move in the animation above.

**Discovery**

1. **inventory-service #1** → **Eureka Server** (`register`): Each instance registers its name, host and port when it starts.
2. **inventory-service #2** → **Eureka Server** (`register`): A second instance registers under the same name.
3. **inventory-service #1** → **Eureka Server** (`heartbeat every 30s`): Instances renew their lease with heartbeats.
4. **order-service** → **Eureka Server** (`fetch registry`): Clients download and cache the registry, refreshing every 30 seconds.
5. **order-service** → **LoadBalancer** (`http://inventory-service`): The caller uses the logical name, not an IP.
6. **LoadBalancer** → **inventory-service #1** (`round robin`): Spring Cloud LoadBalancer picks an instance from the cached list.
7. **LoadBalancer** → **inventory-service #2** (`next call`): The next call goes to the other instance.

**Instance dies**

8. **inventory-service #2** (`crash`): Instance 2 stops sending heartbeats.
9. **LoadBalancer** → **inventory-service #2** (`stale list`): Until the lease expires (90s) and caches refresh, some calls still go to the dead instance. Retries and health checks cover this gap.
10. **Eureka Server** → **order-service** (`evicted`): After eviction, the registry and the client caches only list instance 1.

## Small example

```java
// Eureka server
@SpringBootApplication
@EnableEurekaServer
public class RegistryApp { public static void main(String[] a) { SpringApplication.run(RegistryApp.class, a); } }
```

```yaml
# registry application.yml
server.port: 8761
eureka:
  client:
    register-with-eureka: false
    fetch-registry: false
```

```java
// Client: any service with spring-cloud-starter-netflix-eureka-client registers automatically
@Bean
@LoadBalanced                     // resolve service names through the registry
RestClient.Builder restClientBuilder() { return RestClient.builder(); }

String stock = restClientBuilder.build()
    .get().uri("http://inventory-service/stock/{sku}", "SKU-1")
    .retrieve().body(String.class);
```

**Expected output** (`curl -s localhost:8761/eureka/apps -H 'Accept: application/json' | jq '.applications.application[].name'`):

```text
"INVENTORY-SERVICE"
"ORDER-SERVICE"
```

## Hands-on: more code and commands

### Useful client settings

```yaml
eureka:
  instance:
    prefer-ip-address: true
    lease-renewal-interval-in-seconds: 10     # heartbeat (default 30)
    lease-expiration-duration-in-seconds: 30  # evict after (default 90)
  client:
    registry-fetch-interval-seconds: 10       # refresh local cache (default 30)
```

### Check the registry

```bash
curl -s http://localhost:8761/eureka/apps/INVENTORY-SERVICE -H 'Accept: application/json' | jq '.application.instance[] | {instanceId, status}'
curl -X PUT "http://localhost:8761/eureka/apps/INVENTORY-SERVICE/<instanceId>/status?value=OUT_OF_SERVICE"   # take one out of rotation
```

### Self-preservation mode

If many instances stop sending heartbeats at once (for example a network blip), Eureka assumes the network is the problem and stops evicting. The dashboard shows "EMERGENCY! EUREKA MAY BE INCORRECTLY CLAIMING INSTANCES ARE UP". That protects you from wiping the registry but means dead instances can linger, so callers still need retries.

## Real project use

On plain VMs or EC2 without Kubernetes, teams run two or three Eureka servers that replicate to each other. Each service registers on startup, and callers use `@LoadBalanced` clients or Feign. On Kubernetes, the same team would usually drop Eureka and use Kubernetes Services.

## Common mistakes

- Running a single Eureka server in production. It becomes a single point of failure for new lookups (clients keep a cached copy, but new instances can't be found).
- Forgetting `@LoadBalanced`, so `http://inventory-service` fails with an unknown host.
- Expecting instant removal of crashed instances. Plan for up to a couple of minutes of stale entries and add retries.
- Registering the container's internal hostname, which other machines can't resolve. Use `prefer-ip-address`.

## Interview corner

<details><summary>How does Eureka know an instance is down?</summary>
Instances send heartbeats to renew a lease. If no heartbeat arrives within the lease expiration time, Eureka evicts the instance (unless self-preservation is active).
</details>

<details><summary>What is self-preservation mode?</summary>
When the share of heartbeats received drops below a threshold, Eureka stops evicting instances, assuming a network partition rather than mass failure.
</details>

<details><summary>Client-side vs server-side discovery?</summary>
Client-side: the caller gets the instance list and picks one (Eureka + LoadBalancer). Server-side: the caller hits a load balancer or DNS name that picks an instance (Kubernetes Service, AWS ALB).
</details>

<details><summary>What happens if the Eureka server goes down?</summary>
Clients keep using their cached registry, so existing calls continue. New instances can't register and changes are not seen until it comes back, which is why production runs several replicas.
</details>

## Quick revision

- **Register + heartbeat:** instances renew a lease (30s default), evicted after 90s.
- **Discover:** clients cache the registry and refresh it every 30s.
- **@LoadBalanced:** resolves `http://service-name` to an instance.
- **Self-preservation:** stops evictions during network issues.
- **On Kubernetes:** use Services and DNS instead.
