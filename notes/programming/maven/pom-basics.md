# POM & Project Structure

> The **Project Object Model** (`pom.xml`) describes a project: who it is (coordinates), what it needs (dependencies), and how to build it (plugins). Maven expects a **standard directory layout**, so most projects need very little configuration.

## Standard layout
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

## Coordinates (GAV)
```xml
<groupId>com.acme</groupId>          <!-- organisation / reverse domain -->
<artifactId>orders</artifactId>      <!-- project name -->
<version>1.5.0-SNAPSHOT</version>    <!-- SNAPSHOT = in development -->
<packaging>jar</packaging>           <!-- jar (default), war, pom -->
```
Stored in a repository as `com/acme/orders/1.5.0/orders-1.5.0.jar`.

## Main sections of a POM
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

## Super POM & effective POM
Every POM implicitly inherits from Maven's **super POM** (default directories, Maven Central, default plugin versions). See the final merged result:
```bash
./mvnw help:effective-pom > effective.xml
./mvnw help:evaluate -Dexpression=project.version -q -DforceStdout
```

## Create a project
```bash
mvn archetype:generate -DgroupId=com.acme -DartifactId=demo \
  -DarchetypeArtifactId=maven-archetype-quickstart -DinteractiveMode=false
# Spring Boot: start.spring.io, or
curl https://start.spring.io/starter.zip -d dependencies=web,data-jpa,postgresql -d javaVersion=21 \
  -d groupId=com.acme -d artifactId=orders -o orders.zip
mvn wrapper:wrapper -Dmaven=3.9.9      # add/upgrade the wrapper
```

## Interview questions
<details><summary>What are Maven coordinates?</summary>groupId, artifactId and version (plus packaging/classifier) which uniquely identify an artifact in a repository.</details>
<details><summary>Why use the Maven wrapper?</summary>mvnw downloads and uses the exact Maven version the project specifies, so every developer and CI run builds the same way without installing Maven.</details>

## Quick recap
GAV coordinates, standard src/main & src/test layout, target/ output, inherit from a parent, inspect with help:effective-pom, use mvnw.
