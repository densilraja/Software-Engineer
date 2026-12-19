# Build Lifecycle, Phases & Goals

> **Level:** Beginner · Maven has three built-in lifecycles (clean, default, site).

## In one line

Maven has three built-in lifecycles (clean, default, site).

## Real-life analogy

Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final reel.

## Why it exists

- **Without it:** Without **Build Lifecycle, Phases & Goals**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Maven has three built-in lifecycles (clean, default, site).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **mvn install** → **validate** (`start of default lifecycle`): Asking for a phase runs all earlier phases.
2. **validate** → **compile** (`compile`): Compile phase → compiler:compile goal.
3. **compile** → **test** (`test`): Test phase → surefire:test.
4. **test** → **package** (`package`): Package → jar:jar (+ spring-boot:repackage).
5. **package** → **verify** (`verify`): Verify → failsafe:verify, jacoco:check.
6. **verify** → **install** (`copy to local repo`): Install stops here; deploy is not run.
7. **deploy** (`only with mvn deploy`): Deploy would upload to the remote repository.

## Small example

```bash
mvn package                 # phase: runs validate…package
mvn clean install           # clean lifecycle, then default up to install
mvn compiler:compile        # a single goal, no lifecycle
mvn dependency:tree         # goal of the dependency plugin
mvn spring-boot:run         # goal (it triggers compile first via @Execute)
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Binding your own goal to a phase

```xml
<plugin>
  <groupId>org.jacoco</groupId>
  <artifactId>jacoco-maven-plugin</artifactId>
  <version>0.8.12</version>
  <executions>
    <execution>
      <goals><goal>prepare-agent</goal></goals>          <!-- default phase: initialize -->
    </execution>
    <execution>
      <id>report</id>
      <phase>verify</phase>
      <goals><goal>report</goal></goals>
    </execution>
  </executions>
</plugin>
```

## Real project use

In any **Java company repo**, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the `.jar` before deploy.

## Common mistakes

- Skipping the basics of **Build Lifecycle, Phases & Goals** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Build Lifecycle, Phases & Goals** locally.
- Copying a snippet from the internet without checking how **Build Lifecycle, Phases & Goals** behaves under real production load.

## Interview corner

<details><summary>Difference between a phase and a goal?</summary>
A phase is a step in the lifecycle; a goal is a specific task of a plugin. Phases have goals bound to them; running a phase executes all earlier phases' goals too.
</details>

<details><summary>mvn install vs mvn deploy?</summary>
install puts the artifact in your local ~/.m2 repository for other local builds; deploy uploads it to a remote repository for everyone.
</details>

<details><summary>Explain Build Lifecycle, Phases & Goals in simple words.</summary>
Maven has three built-in lifecycles (clean, default, site). Think of it like this: Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final…
</details>

## Quick revision

- **What it is:** Maven has three built-in lifecycles (clean, default, site).
- **Watch out:** Skipping the basics of Build Lifecycle, Phases & Goals and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `start of default lifecycle` and finishes at `only with mvn deploy`.
- **Remember the analogy:** Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs…
- Practice **Build Lifecycle, Phases & Goals** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| Phase | Bound goal (jar packaging) | Does |
|---|---|---|
| validate | – | Check the POM |
| generate-sources / process-resources | `resources:resources` | Copy `src/main/resources` |
| compile | `compiler:compile` | `src/main/java` → `target/classes` |
| test-compile | `compiler:testCompile` | Compile tests |
| test | `surefire:test` | Run unit tests (`*Test`) |
| package | `jar:jar` (+ `spring-boot:repackage`) | Build the JAR |
| integration-test | `failsafe:integration-test` | Run `*IT` tests |
| verify | `failsafe:verify`, JaCoCo checks | Quality gates |
| install | `install:install` | Copy to `~/.m2/repository` |
| deploy | `deploy:deploy` | Upload to remote repository |

</details>
