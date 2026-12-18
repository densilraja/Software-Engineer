# Build Lifecycle, Phases & Goals

> Maven has three built-in **lifecycles** (`clean`, `default`, `site`). Each is an ordered list of **phases**. Running a phase runs **all phases before it**. The real work is done by **plugin goals** bound to phases.

## Default lifecycle (main phases)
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

`clean` lifecycle: `clean:clean` deletes `target/`.

## Phases vs goals
```bash
mvn package                 # phase: runs validate…package
mvn clean install           # clean lifecycle, then default up to install
mvn compiler:compile        # a single goal, no lifecycle
mvn dependency:tree         # goal of the dependency plugin
mvn spring-boot:run         # goal (it triggers compile first via @Execute)
```

## Binding your own goal to a phase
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

## Which command when?
| Want | Command |
|---|---|
| Quick compile check | `mvn compile` |
| Unit tests | `mvn test` |
| Jar for deploy, CI | `mvn clean verify` (includes ITs and checks) |
| Use this module from another local project | `mvn install` |
| Publish | `mvn deploy` |

## Interview questions
<details><summary>Difference between a phase and a goal?</summary>A phase is a step in the lifecycle; a goal is a specific task of a plugin. Phases have goals bound to them; running a phase executes all earlier phases' goals too.</details>
<details><summary>mvn install vs mvn deploy?</summary>install puts the artifact in your local ~/.m2 repository for other local builds; deploy uploads it to a remote repository for everyone.</details>

## Quick recap
clean / default / site lifecycles; phases run in order; plugin goals do the work; use verify in CI, install for local sharing, deploy to publish.
