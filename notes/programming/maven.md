# Maven

> **Level:** Beginner · Maven is the standard build tool for Java.

## In one line

Maven is the standard build tool for Java.

## Real-life analogy

Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final reel.

## Why it exists

- **Without it:** Without **Maven**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Maven is the standard build tool for Java.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Build**

1. **./mvnw verify** → **pom.xml** (`read POM`): Maven reads coordinates, dependencies and plugins (plus the parent POM).
2. **pom.xml** → **~/.m2 cache** (`resolve dependencies`): Look in the local cache first…
3. **Maven Central** → **~/.m2 cache** (`download missing jars`): …download what's missing, including transitive dependencies.
4. **~/.m2 cache** → **compile** (`classpath`): Classpath
5. **compile** → **test** (`classes → run unit tests`): Phases run in order: validate, compile, test…
6. **test** → **orders-1.5.0.jar** (`package + repackage`): …then package builds the executable JAR.

**Test failure**

7. **compile** → **test** (`run tests`): Run tests
8. **test** (`1 test failed`): Surefire fails the build at the test phase.
9. **orders-1.5.0.jar** (`no jar produced`): Later phases don't run.

## Small example

```bash
./mvnw clean verify          # full build with tests
./mvnw spring-boot:run       # run the app
./mvnw -DskipTests package   # build the jar fast
./mvnw dependency:tree       # who brought in which library
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Minimal Spring Boot POM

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

## Real project use

In any **Java company repo**, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the `.jar` before deploy.

## Common mistakes

- Skipping the basics of **Maven** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Maven** locally.
- Copying a snippet from the internet without checking how **Maven** behaves under real production load.

## Interview corner

<details><summary>What happens when you run mvn package?</summary>
Maven runs every lifecycle phase up to package in order (validate, compile, test-compile, test, package), executing the plugin goals bound to each, and produces the JAR/WAR in target/.
</details>

<details><summary>What is a SNAPSHOT version?</summary>
A version still in development (1.5.0-SNAPSHOT). Repositories can hold many timestamped builds of it and clients re-check for newer ones; releases are immutable.
</details>

<details><summary>Explain Maven in simple words.</summary>
Maven is the standard build tool for Java. Think of it like this: Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final…
</details>

## Quick revision

- **What it is:** Maven is the standard build tool for Java.
- **Convention over configuration**: standard folder layout, so every project looks the same.
- **Dependency management**: declare a library once, and Maven fetches it and its transitive dependencies from a repository.
- **Repeatable builds**: the same `mvn verify` on a laptop and in CI.
- **Plugins** for everything: compiling, testing, coverage, Docker images, releases.

<details><summary>Quick comparison table (extra reference)</summary>

| Idea | Meaning |
|---|---|
| **POM** | `pom.xml`: the project's coordinates, dependencies, plugins |
| **Coordinates** | `groupId:artifactId:version` uniquely identify an artifact |
| **Lifecycle** | Ordered phases: validate → compile → test → package → verify → install → deploy |
| **Plugin goal** | The actual work, bound to a phase (e.g. `surefire:test` at `test`) |
| **Repository** | Local `~/.m2/repository`, remote Maven Central / Nexus |
| **Scope** | When a dependency is on the classpath (compile, test, provided, runtime) |

</details>
