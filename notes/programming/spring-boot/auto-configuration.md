# Auto-configuration & Starters

> **Level:** Intermediate · Spring Boot looks at what's on the classpath and what you've already defined, then configures sensible beans for you.

## In one line

Spring Boot looks at what's on the classpath and what you've already defined, then configures sensible beans for you.

## Real-life analogy

Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.

## Why it exists

- **Without it:** Without **Auto-configuration & Starters**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Spring Boot looks at what's on the classpath and what you've already defined, then configures sensible beans for you.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Startup**

1. **@SpringBootApplication** → **AutoConfiguration.imports** (`load candidates`): Boot reads the list of auto-configuration classes from all jars.
2. **AutoConfiguration.imports** → **Condition evaluator** (`evaluate each`): Every candidate is guarded by @Conditional annotations.
3. **Classpath** → **Condition evaluator** (`DispatcherServlet present`): Starter-web put Spring MVC and Tomcat on the classpath.
4. **Condition evaluator** → **WebMvc + Tomcat** (`OnWebApplication ✓`): Embedded Tomcat, DispatcherServlet and Jackson are configured.
5. **Condition evaluator** → **DataSource (Hikari)** (`OnClass(DataSource) ✓, OnMissingBean ✓`): A HikariCP pool is built from spring.datasource.* properties.
6. **Condition evaluator** → **KafkaAutoConfig** (`OnClass(KafkaTemplate) ✗`): Kafka isn't on the classpath, so nothing Kafka-related is created.

**You override**

7. **Your DataSource @Bean** (`@Bean DataSource`): You define your own DataSource for a special pool setup.
8. **Your DataSource @Bean** → **Condition evaluator** (`bean already exists`): The condition sees a user bean of the same type.
9. **Condition evaluator** → **DataSource (Hikari)** (`OnMissingBean ✗ → back off`): Boot's default is skipped; your bean wins.
10. **Condition evaluator** (`--debug report`): The condition evaluation report lists positive and negative matches with reasons.

## Small example

```java
// Minimal example: Auto-configuration & Starters
@AutoConfiguration
@ConditionalOnClass(DataSource.class)
class DataSourceAutoConfiguration {
  @Bean @ConditionalOnMissingBean
  DataSource dataSource(DataSourceProperties p) { return p.initializeDataSourceBuilder().build(); }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### @SpringBootApplication

```java
@SpringBootApplication   // = @Configuration + @EnableAutoConfiguration + @ComponentScan
public class ShopApplication {
  public static void main(String[] args) { SpringApplication.run(ShopApplication.class, args); }
}
```

### Complete working example: your own starter

```java
// my-sms-spring-boot-starter
@ConfigurationProperties(prefix = "acme.sms")
public record SmsProperties(String apiKey, String sender, Duration timeout) {}

public class SmsClient {
    private final SmsProperties props;
    public SmsClient(SmsProperties props) { this.props = props; }
    public void send(String to, String text) { /* call provider with props.apiKey() */ }
}

@AutoConfiguration
@ConditionalOnClass(SmsClient.class)
@EnableConfigurationProperties(SmsProperties.class)
public class SmsAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean                       // user's own SmsClient bean wins
    @ConditionalOnProperty(prefix = "acme.sms", name = "api-key")
    SmsClient smsClient(SmsProperties props) {
        return new SmsClient(props);
    }
}
```
Register it in `src/main/resources/META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`:
```text
com.acme.sms.SmsAutoConfiguration
```
Use it in an app:
```yaml
acme:
  sms:
    api-key: ${SMS_API_KEY}
    sender: ACMESHOP
    timeout: 3s
```
Debug which auto-configurations applied:
```bash
java -jar app.jar --debug                       # CONDITIONS EVALUATION REPORT
curl localhost:8080/actuator/conditions         # same, via Actuator
```

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **Auto-configuration & Starters** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Auto-configuration & Starters** locally.
- Copying a snippet from the internet without checking how **Auto-configuration & Starters** behaves under real production load.

## Interview corner

<details><summary>How does Boot know to create a DataSource?</summary>
DataSourceAutoConfiguration is conditional on DataSource being on the classpath and no user-defined DataSource bean existing; properties supply the URL.
</details>

<details><summary>How do you disable an auto-configuration?</summary>
Use exclude on @SpringBootApplication, spring.autoconfigure.exclude, or define your own bean so @ConditionalOnMissingBean backs off.
</details>

<details><summary>What is a starter?</summary>
A curated dependency (often with no code) that brings compatible libraries and triggers related auto-configuration.
</details>

## Quick revision

- **What it is:** Spring Boot looks at what's on the classpath and what you've already defined, then configures sensible beans for you.
- Starters pick libraries; auto-config creates beans based on conditions.
- Your beans and properties always win.
- `--debug` shows why something was or wasn't configured.
- Run with `--debug` (or `debug=true`) to print the **condition evaluation report**: positive and negative matches.

<details><summary>Quick comparison table (extra reference)</summary>

| Starter | Brings |
|---|---|
| `spring-boot-starter-web` | Spring MVC, Jackson, embedded Tomcat |
| `spring-boot-starter-data-jpa` | Hibernate, Spring Data JPA, HikariCP |
| `spring-boot-starter-security` | Spring Security |
| `spring-boot-starter-actuator` | Health, metrics endpoints |
| `spring-boot-starter-test` | JUnit 5, Mockito, AssertJ, Spring Test |

</details>
