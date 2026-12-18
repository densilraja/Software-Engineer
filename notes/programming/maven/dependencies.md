# Dependencies & Scopes

> You declare **direct** dependencies; Maven downloads them **and their dependencies** (transitive). **Scopes** control on which classpath each one appears. When two versions of the same library meet, Maven picks one with the **nearest-wins** rule.

## Declaring
```xml
<dependency>
  <groupId>org.postgresql</groupId>
  <artifactId>postgresql</artifactId>
  <version>42.7.4</version>     <!-- omitted when a parent/BOM manages it -->
  <scope>runtime</scope>
</dependency>
```

## Scopes
| Scope | Compile | Test | Runtime / packaged | Example |
|---|---|---|---|---|
| `compile` (default) | ✅ | ✅ | ✅ | spring-boot-starter-web |
| `provided` | ✅ | ✅ | ❌ (container provides it) | servlet-api, Lombok |
| `runtime` | ❌ | ✅ | ✅ | JDBC driver |
| `test` | ❌ | ✅ | ❌ | JUnit, Mockito, Testcontainers |
| `import` | – | – | – | BOM in dependencyManagement |
`<optional>true</optional>` = don't pass this on transitively.

## Version conflicts
`orders → A → guava 31` and `orders → B → C → guava 33`. Maven chooses **guava 31** (nearest in the tree; first declared wins on ties) — possibly causing `NoSuchMethodError` at runtime.
Fixes:
```xml
<!-- 1. pin the version centrally -->
<dependencyManagement>
  <dependencies>
    <dependency><groupId>com.google.guava</groupId><artifactId>guava</artifactId><version>33.3.1-jre</version></dependency>
  </dependencies>
</dependencyManagement>

<!-- 2. exclude a transitive dependency -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
  <exclusions>
    <exclusion><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-tomcat</artifactId></exclusion>
  </exclusions>
</dependency>
```
Enforce with `maven-enforcer-plugin` (`dependencyConvergence`, `banDuplicatePomDependencyVersions`).

## BOMs (bill of materials)
Import a curated set of compatible versions:
```xml
<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>software.amazon.awssdk</groupId>
      <artifactId>bom</artifactId>
      <version>2.29.0</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>
```
Then declare `software.amazon.awssdk:s3` without a version. `spring-boot-starter-parent` does the same for hundreds of libraries.

## Commands
```bash
./mvnw dependency:tree                              # full tree
./mvnw dependency:tree -Dincludes=com.google.guava  # who pulls guava?
./mvnw dependency:tree -Dverbose                    # show omitted/conflicting versions
./mvnw dependency:analyze                           # used-but-undeclared / declared-but-unused
./mvnw versions:display-dependency-updates          # newer versions available
./mvnw dependency:resolve -U                        # force update snapshots/releases
```

## Interview questions
<details><summary>How does Maven resolve version conflicts?</summary>Dependency mediation picks the version nearest to the project in the tree (first declaration wins at equal depth). Override with dependencyManagement or exclusions.</details>
<details><summary>provided vs runtime scope?</summary>provided is needed to compile but supplied by the environment at runtime (not packaged); runtime isn't needed to compile but must be present when running (packaged).</details>

## Quick recap
Scopes decide classpaths; transitive deps come free; nearest wins on conflicts; pin with dependencyManagement/BOMs, prune with exclusions, inspect with dependency:tree.
