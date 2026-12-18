# Auto-configuration & Starters

> Spring Boot looks at **what's on the classpath** and **what you've already defined**, then configures sensible beans for you. **Starters** are dependency bundles that pull in the right libraries.

## @SpringBootApplication
```java
@SpringBootApplication   // = @Configuration + @EnableAutoConfiguration + @ComponentScan
public class ShopApplication {
  public static void main(String[] args) { SpringApplication.run(ShopApplication.class, args); }
}
```

## Starters
| Starter | Brings |
|---|---|
| `spring-boot-starter-web` | Spring MVC, Jackson, embedded Tomcat |
| `spring-boot-starter-data-jpa` | Hibernate, Spring Data JPA, HikariCP |
| `spring-boot-starter-security` | Spring Security |
| `spring-boot-starter-actuator` | Health, metrics endpoints |
| `spring-boot-starter-test` | JUnit 5, Mockito, AssertJ, Spring Test |

## How auto-configuration decides
Auto-config classes are listed in `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` and guarded by **conditions**:

| Condition | Meaning |
|---|---|
| `@ConditionalOnClass(DataSource.class)` | Only if the class is on the classpath |
| `@ConditionalOnMissingBean` | Only if **you** haven't defined one (your beans win) |
| `@ConditionalOnProperty("feature.x.enabled")` | Only if a property is set |
| `@ConditionalOnWebApplication` | Only in a web app |

```java
@AutoConfiguration
@ConditionalOnClass(DataSource.class)
class DataSourceAutoConfiguration {
  @Bean @ConditionalOnMissingBean
  DataSource dataSource(DataSourceProperties p) { return p.initializeDataSourceBuilder().build(); }
}
```

## Inspecting and overriding
- Run with `--debug` (or `debug=true`) to print the **condition evaluation report**: positive and negative matches.
- Override by defining your own bean, setting properties (`spring.datasource.url`), or excluding: `@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)`.

## Writing your own starter
Create an `@AutoConfiguration` class with conditions plus `@ConfigurationProperties`, register it in the imports file, publish as `acme-spring-boot-starter`. Teams use this for shared logging, tracing or security setup.

## Real-world view
Adding `starter-data-jpa` and a JDBC URL gives you a pooled DataSource, EntityManager, transaction manager and repositories with zero Java config. When something unexpected is configured, the debug report tells you why.

## Complete working example: your own starter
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

## Interview questions
<details><summary>How does Boot know to create a DataSource?</summary>DataSourceAutoConfiguration is conditional on DataSource being on the classpath and no user-defined DataSource bean existing; properties supply the URL.</details>
<details><summary>How do you disable an auto-configuration?</summary>Use exclude on @SpringBootApplication, spring.autoconfigure.exclude, or define your own bean so @ConditionalOnMissingBean backs off.</details>
<details><summary>What is a starter?</summary>A curated dependency (often with no code) that brings compatible libraries and triggers related auto-configuration.</details>

## Quick recap
- Starters pick libraries; auto-config creates beans based on conditions.
- Your beans and properties always win.
- `--debug` shows why something was or wasn't configured.
