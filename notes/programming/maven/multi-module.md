# Multi-Module Projects

> **Level:** Advanced · Bigger systems are split into modules (api, domain, persistence, service apps) built together by a parent/aggregator POM.

## In one line

Bigger systems are split into modules (api, domain, persistence, service apps) built together by a parent/aggregator POM.

## Real-life analogy

Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final reel.

## Why it exists

- **Without it:** Without **Multi-Module Projects**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Bigger systems are split into modules (api, domain, persistence, service apps) built together by a parent/aggregator POM.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Full build**

1. **shop-parent** → **shop-common** (`1. build first`): The reactor sorts modules: common has no internal deps.
2. **shop-common** → **orders-service** (`2. orders (needs common)`): 2.
3. **shop-common** → **payments-service** (`3. payments (needs common)`): With -T, orders and payments build in parallel.

**-pl orders-service -am**

4. **shop-parent** → **shop-common** (`also-make dependency`): Only what orders-service needs…
5. **shop-common** → **orders-service** (`build orders`): Build orders
6. **payments-service** (`skipped`): …payments is not built: faster local loops.

## Small example

```bash
./mvnw clean install                          # build all, in dependency order
./mvnw -pl orders-service -am package         # one module + what it needs (also-make)
./mvnw -pl shop-common -amd test              # shop-common + modules depending on it
./mvnw -T 1C verify                           # parallel build, 1 thread per core
./mvnw -rf :payments-service verify           # resume from a failed module
./mvnw versions:set -DnewVersion=2.0.0 -DprocessAllModules && ./mvnw versions:commit
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Layout

```
shop/
├── pom.xml                 # packaging pom: parent + aggregator
├── shop-common/pom.xml     # shared DTOs, utils
├── orders-service/pom.xml  # depends on shop-common
└── payments-service/pom.xml
```

### Parent POM

```xml
<groupId>com.acme</groupId>
<artifactId>shop-parent</artifactId>
<version>2.0.0-SNAPSHOT</version>
<packaging>pom</packaging>

<modules>
  <module>shop-common</module>
  <module>orders-service</module>
  <module>payments-service</module>
</modules>

<properties>
  <java.version>21</java.version>
  <testcontainers.version>1.20.4</testcontainers.version>
</properties>

<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-dependencies</artifactId>
      <version>3.4.1</version><type>pom</type><scope>import</scope>
    </dependency>
    <dependency>
      <groupId>com.acme</groupId><artifactId>shop-common</artifactId><version>${project.version}</version>
    </dependency>
  </dependencies>
</dependencyManagement>
```

### Child POM

```xml
<parent>
  <groupId>com.acme</groupId>
  <artifactId>shop-parent</artifactId>
  <version>2.0.0-SNAPSHOT</version>
</parent>
<artifactId>orders-service</artifactId>
<dependencies>
  <dependency><groupId>com.acme</groupId><artifactId>shop-common</artifactId></dependency>   <!-- version from parent -->
  <dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-web</artifactId></dependency>
</dependencies>
```

## Real project use

In any **Java company repo**, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the `.jar` before deploy.

## Common mistakes

- Skipping the basics of **Multi-Module Projects** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Multi-Module Projects** locally.
- Copying a snippet from the internet without checking how **Multi-Module Projects** behaves under real production load.

## Interview corner

<details><summary>dependencyManagement vs dependencies in a parent?</summary>
dependencyManagement only fixes versions/scopes for children that declare the dependency; dependencies in the parent are inherited by every child automatically.
</details>

<details><summary>How do you build just one module in a multi-module project?</summary>
mvn -pl module-name -am to build it plus the modules it depends on.
</details>

<details><summary>Explain Multi-Module Projects in simple words.</summary>
Bigger systems are split into modules (api, domain, persistence, service apps) built together by a parent/aggregator POM. Think of it like this: Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final…
</details>

## Quick revision

- **What it is:** Bigger systems are split into modules (api, domain, persistence, service apps) built together by a parent/aggregator POM.
- **Inheritance** (`<parent>`): child gets properties, dependencyManagement, pluginManagement.
- **Aggregation** (`<modules>`): one command builds all modules.
- **Watch out:** Skipping the basics of Multi-Module Projects and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `1. build first` and finishes at `skipped`.
