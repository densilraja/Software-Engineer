# Plugins

> **Level:** Advanced · Everything Maven does is done by a plugin: compiling, testing, packaging, coverage, building images.

## In one line

Everything Maven does is done by a plugin: compiling, testing, packaging, coverage, building images.

## Real-life analogy

Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final reel.

## Why it exists

- **Without it:** Without **Plugins**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Everything Maven does is done by a plugin: compiling, testing, packaging, coverage, building images.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Lifecycle phases** → **compiler** (`compile`): Maven-compiler-plugin compiles with annotation processors.
2. **Lifecycle phases** → **surefire** (`test`): Unit tests run; a failure stops the build.
3. **Lifecycle phases** → **spring-boot** (`package`): Spring-boot-maven-plugin repackages into an executable JAR.
4. **Lifecycle phases** → **failsafe + jacoco** (`integration-test, verify`): Integration tests run against the packaged app; JaCoCo enforces coverage.
5. **failsafe + jacoco** → **Result** (`all gates passed`): All gates passed

## Small example

```bash
./mvnw help:describe -Dplugin=surefire -Ddetail     # goals & parameters of a plugin
./mvnw surefire:test -Dtest=OrderServiceTest#placesOrder
./mvnw verify -Dit.test=OrderApiIT                   # one integration test
./mvnw jacoco:report && open target/site/jacoco/index.html
./mvnw spring-boot:build-image
./mvnw compile jib:build -Dimage=ghcr.io/acme/orders:1.5.0
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Configuration example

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

## Real project use

In any **Java company repo**, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the `.jar` before deploy.

## Common mistakes

- Skipping the basics of **Plugins** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Plugins** locally.
- Copying a snippet from the internet without checking how **Plugins** behaves under real production load.

## Interview corner

<details><summary>Surefire vs Failsafe?</summary>
Surefire runs unit tests in the test phase and fails the build immediately. Failsafe runs integration tests after packaging and reports failures in verify, so post-integration-test cleanup still runs.
</details>

<details><summary>What does spring-boot-maven-plugin repackage do?</summary>
It turns the plain JAR into an executable fat JAR containing dependencies and a launcher, so it runs with java -jar.
</details>

<details><summary>Explain Plugins in simple words.</summary>
Everything Maven does is done by a plugin: compiling, testing, packaging, coverage, building images. Think of it like this: Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final…
</details>

## Quick revision

- **What it is:** Everything Maven does is done by a plugin: compiling, testing, packaging, coverage, building images.
- **Watch out:** Skipping the basics of Plugins and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `compile` and finishes at `all gates passed`.
- **Remember the analogy:** Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs…
- Practice **Plugins** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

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

</details>
