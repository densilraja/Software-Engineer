# Plugins

> Everything Maven does is done by a **plugin**: compiling, testing, packaging, coverage, building images. You configure plugins in `<build><plugins>` and pin their versions (or inherit pinned versions from a parent).

## Must-know plugins
| Plugin | Goal(s) | Use |
|---|---|---|
| `maven-compiler-plugin` | compile, testCompile | Java release level, annotation processors |
| `maven-surefire-plugin` | test | Unit tests (`*Test`, `*Tests`) |
| `maven-failsafe-plugin` | integration-test, verify | Integration tests (`*IT`) after packaging |
| `spring-boot-maven-plugin` | repackage, run, build-image | Executable fat JAR, run app, OCI image |
| `maven-shade-plugin` | shade | Uber-JAR with relocated packages (Lambda, CLIs) |
| `jacoco-maven-plugin` | prepare-agent, report, check | Code coverage + thresholds |
| `maven-enforcer-plugin` | enforce | Require Java/Maven versions, dependency rules |
| `versions-maven-plugin` | set, display-*-updates | Bump versions |
| `jib-maven-plugin` | build | Docker image without a Dockerfile/daemon |
| `spotless` / `checkstyle` | check, apply | Formatting & style |

## Configuration example
```xml
<build>
  <plugins>
    <plugin>
      <groupId>org.apache.maven.plugins</groupId>
      <artifactId>maven-compiler-plugin</artifactId>
      <version>3.13.0</version>
      <configuration>
        <release>21</release>
        <annotationProcessorPaths>
          <path><groupId>org.projectlombok</groupId><artifactId>lombok</artifactId><version>1.18.36</version></path>
          <path><groupId>org.mapstruct</groupId><artifactId>mapstruct-processor</artifactId><version>1.6.3</version></path>
        </annotationProcessorPaths>
      </configuration>
    </plugin>

    <plugin>
      <groupId>org.apache.maven.plugins</groupId>
      <artifactId>maven-failsafe-plugin</artifactId>
      <executions>
        <execution><goals><goal>integration-test</goal><goal>verify</goal></goals></execution>
      </executions>
    </plugin>

    <plugin>
      <groupId>org.jacoco</groupId>
      <artifactId>jacoco-maven-plugin</artifactId>
      <version>0.8.12</version>
      <executions>
        <execution><goals><goal>prepare-agent</goal></goals></execution>
        <execution>
          <id>check</id><phase>verify</phase><goals><goal>check</goal></goals>
          <configuration>
            <rules><rule><element>BUNDLE</element>
              <limits><limit><counter>LINE</counter><value>COVEREDRATIO</value><minimum>0.80</minimum></limit></limits>
            </rule></rules>
          </configuration>
        </execution>
      </executions>
    </plugin>

    <plugin>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-maven-plugin</artifactId>
      <configuration>
        <image><name>ghcr.io/acme/${project.artifactId}:${project.version}</name></image>
      </configuration>
    </plugin>
  </plugins>
</build>
```
`<pluginManagement>` in a parent pins versions/config without activating the plugin; children opt in by listing it.

## Commands
```bash
./mvnw help:describe -Dplugin=surefire -Ddetail     # goals & parameters of a plugin
./mvnw surefire:test -Dtest=OrderServiceTest#placesOrder
./mvnw verify -Dit.test=OrderApiIT                   # one integration test
./mvnw jacoco:report && open target/site/jacoco/index.html
./mvnw spring-boot:build-image
./mvnw compile jib:build -Dimage=ghcr.io/acme/orders:1.5.0
```

## Interview questions
<details><summary>Surefire vs Failsafe?</summary>Surefire runs unit tests in the test phase and fails the build immediately. Failsafe runs integration tests after packaging and reports failures in verify, so post-integration-test cleanup still runs.</details>
<details><summary>What does spring-boot-maven-plugin repackage do?</summary>It turns the plain JAR into an executable fat JAR containing dependencies and a launcher, so it runs with java -jar.</details>

## Quick recap
Compiler, Surefire, Failsafe, Spring Boot, JaCoCo, Enforcer, Shade/Jib — pin versions, bind executions to phases, use pluginManagement in parents.
