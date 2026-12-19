# Dependencies & Scopes

> **Level:** Beginner · You declare direct dependencies; Maven downloads them and their dependencies (transitive).

## In one line

You declare direct dependencies; Maven downloads them and their dependencies (transitive).

## Real-life analogy

Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final reel.

## Why it exists

- **Without it:** Without **Dependencies & Scopes**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** You declare direct dependencies; Maven downloads them and their dependencies (transitive).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Nearest wins**

1. **orders** → **lib-A** (`compile dep`): You declare A and B.
2. **lib-A** → **guava 31** (`needs guava 31`): Transitive dependency, depth 2.
3. **orders** → **lib-B** (`compile dep`): Compile dep
4. **lib-B** → **lib-C** (`depends on lib-C`): lib-B pulls in lib-C, which is one level deeper.
5. **lib-C** → **guava 33** (`needs guava 33`): Deeper in the tree (depth 3).
6. **guava 31** (`Maven picks 31`): Nearest wins.

**Fix**

7. **dependencyManagement** → **orders** (`manage guava 33.3.1`): DependencyManagement (or a BOM) fixes the version for the whole tree.
8. **orders** → **guava 33** (`everyone uses 33`): Verify with mvn dependency:tree -Dverbose.

## Small example

```xml
<dependency>
  <groupId>org.postgresql</groupId>
  <artifactId>postgresql</artifactId>
  <version>42.7.4</version>     <!-- omitted when a parent/BOM manages it -->
  <scope>runtime</scope>
</dependency>
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Version conflicts

`orders → A → guava 31` and `orders → B → C → guava 33`. Maven chooses **guava 31** (nearest in the tree; first declared wins on ties): possibly causing `NoSuchMethodError` at runtime.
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

### BOMs (bill of materials)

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

### Commands

```bash
./mvnw dependency:tree                              # full tree
./mvnw dependency:tree -Dincludes=com.google.guava  # who pulls guava?
./mvnw dependency:tree -Dverbose                    # show omitted/conflicting versions
./mvnw dependency:analyze                           # used-but-undeclared / declared-but-unused
./mvnw versions:display-dependency-updates          # newer versions available
./mvnw dependency:resolve -U                        # force update snapshots/releases
```

## Real project use

In any **Java company repo**, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the `.jar` before deploy.

## Common mistakes

- Skipping the basics of **Dependencies & Scopes** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Dependencies & Scopes** locally.
- Copying a snippet from the internet without checking how **Dependencies & Scopes** behaves under real production load.

## Interview corner

<details><summary>How does Maven resolve version conflicts?</summary>
Dependency mediation picks the version nearest to the project in the tree (first declaration wins at equal depth). Override with dependencyManagement or exclusions.
</details>

<details><summary>provided vs runtime scope?</summary>
provided is needed to compile but supplied by the environment at runtime (not packaged); runtime isn't needed to compile but must be present when running (packaged).
</details>

<details><summary>Explain Dependencies & Scopes in simple words.</summary>
You declare direct dependencies; Maven downloads them and their dependencies (transitive). Think of it like this: Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final…
</details>

## Quick revision

- **What it is:** You declare direct dependencies; Maven downloads them and their dependencies (transitive).
- **Watch out:** Skipping the basics of Dependencies & Scopes and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `compile dep` and finishes at `everyone uses 33`.
- **Remember the analogy:** Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs…
- Practice **Dependencies & Scopes** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Scope | Compile | Test | Runtime / packaged | Example |
|---|---|---|---|---|
| `compile` (default) | ✅ | ✅ | ✅ | spring-boot-starter-web |
| `provided` | ✅ | ✅ | ❌ (container provides it) | servlet-api, Lombok |
| `runtime` | ❌ | ✅ | ✅ | JDBC driver |
| `test` | ❌ | ✅ | ❌ | JUnit, Mockito, Testcontainers |
| `import` | – | – | – | BOM in dependencyManagement |

</details>
