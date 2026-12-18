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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **orders** → **lib-A** (`compile dep`): You declare A and B.
2. **lib-A** → **guava 31** (`needs guava 31`): Transitive dependency, depth 2.
3. **orders** → **lib-B** (`compile dep`): Compile dep
4. **lib-B** → **lib-C**: Step 4
5. **lib-C** → **guava 33** (`needs guava 33`): Deeper in the tree (depth 3).
6. **guava 31** (`Maven picks 31`): Nearest wins.

## Small example

```xml
<dependency>
  <groupId>org.postgresql</groupId>
  <artifactId>postgresql</artifactId>
  <version>42.7.4</version>     <!-- omitted when a parent/BOM manages it -->
  <scope>runtime</scope>
</dependency>
```

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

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
