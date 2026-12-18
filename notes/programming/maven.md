# Maven

> **Maven** is the standard build tool for Java. You describe the project in `pom.xml`, and Maven downloads dependencies, compiles, runs tests, packages a JAR and publishes it, all through one fixed **lifecycle**. Spring Boot projects use it (or Gradle) every day.

## Why Maven
- **Convention over configuration**: standard folder layout, so every project looks the same.
- **Dependency management**: declare a library once, and Maven fetches it and its transitive dependencies from a repository.
- **Repeatable builds**: the same `mvn verify` on a laptop and in CI.
- **Plugins** for everything: compiling, testing, coverage, Docker images, releases.

## Core ideas
| Idea | Meaning |
|---|---|
| **POM** | `pom.xml`: the project's coordinates, dependencies, plugins |
| **Coordinates** | `groupId:artifactId:version` uniquely identify an artifact |
| **Lifecycle** | Ordered phases: validate → compile → test → package → verify → install → deploy |
| **Plugin goal** | The actual work, bound to a phase (e.g. `surefire:test` at `test`) |
| **Repository** | Local `~/.m2/repository`, remote Maven Central / Nexus |
| **Scope** | When a dependency is on the classpath (compile, test, provided, runtime) |

## Minimal Spring Boot POM
```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.4.1</version>
  </parent>
  <groupId>com.acme</groupId>
  <artifactId>orders</artifactId>
  <version>1.5.0-SNAPSHOT</version>
  <properties><java.version>21</java.version></properties>
  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-test</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>
  <build>
    <plugins>
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>
```

## Everyday commands
```bash
./mvnw clean verify          # full build with tests
./mvnw spring-boot:run       # run the app
./mvnw -DskipTests package   # build the jar fast
./mvnw dependency:tree       # who brought in which library
```

## Maven vs Gradle
| | Maven | Gradle |
|---|---|---|
| Config | XML, declarative | Kotlin/Groovy DSL, programmable |
| Speed | Good (with caching in CI) | Faster incremental builds, build cache |
| Learning curve | Simpler, very standard | More flexible, more to learn |

## Interview questions
<details><summary>What happens when you run mvn package?</summary>Maven runs every lifecycle phase up to package in order (validate, compile, test-compile, test, package), executing the plugin goals bound to each, and produces the JAR/WAR in target/.</details>
<details><summary>What is a SNAPSHOT version?</summary>A version still in development (1.5.0-SNAPSHOT). Repositories can hold many timestamped builds of it and clients re-check for newer ones; releases are immutable.</details>

## Quick recap
pom.xml declares coordinates, dependencies and plugins; the lifecycle runs phases in order; plugins do the work; the wrapper (mvnw) pins the Maven version.
