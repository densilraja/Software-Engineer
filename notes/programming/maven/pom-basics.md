# POM & Project Structure

> **Level:** Beginner · The Project Object Model (pom.xml) describes a project: who it is (coordinates), what it needs (dependencies), and how to build it (plugins).

## In one line

The Project Object Model (pom.xml) describes a project: who it is (coordinates), what it needs (dependencies), and how to build it (plugins).

## Real-life analogy

Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final reel.

## Why it exists

- **Without it:** Without **POM & Project Structure**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The Project Object Model (pom.xml) describes a project: who it is (coordinates), what it needs (dependencies), and how to build it (plugins).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Super POM** → **Effective POM** (`default dirs, Central repo`): Every POM inherits Maven's super POM.
2. **spring-boot-starter-parent** → **Effective POM** (`dependency & plugin versions`): The parent adds managed versions and plugin setup.
3. **your pom.xml** → **Effective POM** (`GAV, dependencies, overrides`): Your POM adds and overrides.
4. **Effective POM** → **src/main/java** (`compile from src/main/java`): Convention: no need to configure source folders.
5. **Effective POM** → **target/** (`write output`): Inspect the merged result with mvn help:effective-pom.

## Small example

```bash
mvn archetype:generate -DgroupId=com.acme -DartifactId=demo \
  -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
# Spring Boot: start.spring.io, or
curl https://start.spring.io/starter.zip -d dependencies=web,data-jpa,postgresql -d javaVersion=21 \
  -d groupId=com.acme -d artifactId=orders -o orders.zip
mvn wrapper:wrapper -Dmaven=3.9.9      # add/upgrade the wrapper
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Standard layout

```
orders/
├── pom.xml
├── mvnw, mvnw.cmd, .mvn/wrapper/       # Maven wrapper: pins the Maven version
├── src/
│   ├── main/
│   │   ├── java/com/acme/orders/...    # production code
│   │   └── resources/application.yml   # copied to classpath
│   └── test/
│       ├── java/com/acme/orders/...    # tests
│       └── resources/
└── target/                              # build output (never commit)
    ├── classes/  test-classes/
    └── orders-1.5.0.jar
```

### Coordinates (GAV)

```xml
<groupId>com.acme</groupId>          <!-- organisation / reverse domain -->
<artifactId>orders</artifactId>      <!-- project name -->
<version>1.5.0-SNAPSHOT</version>    <!-- SNAPSHOT = in development -->
<packaging>jar</packaging>           <!-- jar (default), war, pom -->
```
Stored in a repository as `com/acme/orders/1.5.0/orders-1.5.0.jar`.

### Super POM & effective POM

Every POM implicitly inherits from Maven's **super POM** (default directories, Maven Central, default plugin versions). See the final merged result:
```bash
./mvnw help:effective-pom > effective.xml
./mvnw help:evaluate -Dexpression=project.version -q -DforceStdout
```

## Real project use

In any **Java company repo**, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the `.jar` before deploy.

## Common mistakes

- Skipping the basics of **POM & Project Structure** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **POM & Project Structure** locally.
- Copying a snippet from the internet without checking how **POM & Project Structure** behaves under real production load.

## Interview corner

<details><summary>What are Maven coordinates?</summary>
groupId, artifactId and version (plus packaging/classifier) which uniquely identify an artifact in a repository.
</details>

<details><summary>Why use the Maven wrapper?</summary>
mvnw downloads and uses the exact Maven version the project specifies, so every developer and CI run builds the same way without installing Maven.
</details>

<details><summary>Explain POM & Project Structure in simple words.</summary>
The Project Object Model (pom. xml) describes a project: who it is (coordinates), what it needs (dependencies), and how to build it (plugins).
</details>

## Quick revision

- **What it is:** The Project Object Model (pom.xml) describes a project: who it is (coordinates), what it needs (dependencies), and how to build it (plugins).
- **Watch out:** Skipping the basics of POM & Project Structure and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `default dirs, Central repo` and finishes at `write output`.
- **Remember the analogy:** Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs…
- Practice **POM & Project Structure** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Section | Purpose |
|---|---|
| `<parent>` | Inherit config (e.g. `spring-boot-starter-parent`) |
| `<properties>` | Variables: `java.version`, `project.build.sourceEncoding`, versions |
| `<dependencies>` | Libraries this project uses |
| `<dependencyManagement>` | Versions for dependencies (not adding them) |
| `<build><plugins>` | Plugins and their configuration |
| `<profiles>` | Conditional config per environment |
| `<modules>` | Child modules (packaging pom) |
| `<repositories>` / `<distributionManagement>` | Where to download from / publish to |

</details>
