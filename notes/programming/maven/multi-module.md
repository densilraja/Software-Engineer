# Multi-Module Projects

> Bigger systems are split into **modules** (api, domain, persistence, service apps) built together by a **parent/aggregator POM**. The parent shares configuration and versions; the **reactor** builds modules in dependency order.

## Layout
```
shop/
├── pom.xml                 # packaging pom: parent + aggregator
├── shop-common/pom.xml     # shared DTOs, utils
├── orders-service/pom.xml  # depends on shop-common
└── payments-service/pom.xml
```

## Parent POM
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

## Child POM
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

## Inheritance vs aggregation
- **Inheritance** (`<parent>`): child gets properties, dependencyManagement, pluginManagement.
- **Aggregation** (`<modules>`): one command builds all modules.
Usually the same POM does both.

## Reactor commands
```bash
./mvnw clean install                          # build all, in dependency order
./mvnw -pl orders-service -am package         # one module + what it needs (also-make)
./mvnw -pl shop-common -amd test              # shop-common + modules depending on it
./mvnw -T 1C verify                           # parallel build, 1 thread per core
./mvnw -rf :payments-service verify           # resume from a failed module
./mvnw versions:set -DnewVersion=2.0.0 -DprocessAllModules && ./mvnw versions:commit
```

## Interview questions
<details><summary>dependencyManagement vs dependencies in a parent?</summary>dependencyManagement only fixes versions/scopes for children that declare the dependency; dependencies in the parent are inherited by every child automatically.</details>
<details><summary>How do you build just one module in a multi-module project?</summary>mvn -pl module-name -am to build it plus the modules it depends on.</details>

## Quick recap
Parent POM (packaging pom) = shared config + module list; reactor orders the build; -pl/-am/-amd/-rf/-T for targeted, fast builds.
