# Code Coverage with JaCoCo

> JaCoCo instruments Java bytecode to measure which lines, branches and methods were executed during tests — and can fail CI builds below a threshold.

## Line vs Branch coverage

- **Line coverage:** % of executable lines touched.
- **Branch coverage:** % of `if`/`else`/`switch`/`&&` outcomes taken. Branch coverage is far stronger — a single line `return a && b;` has 1 line but 4 branch outcomes.

## Runnable example

```xml
<plugin>
  <groupId>org.jacoco</groupId>
  <artifactId>jacoco-maven-plugin</artifactId>
  <version>0.8.12</version>
  <executions>
    <execution><goals><goal>prepare-agent</goal></goals></execution>
    <execution><id>report</id><phase>test</phase><goals><goal>report</goal></goals></execution>
  </executions>
</plugin>
```

## Common pitfalls (watch out)

- **Watch out:** 100% coverage does NOT guarantee bug-free code — a test with zero assertions still hits 100% of executed lines.

## Interview questions

<details><summary>Why prefer branch coverage over line coverage?</summary>
Line coverage misses untested else-paths and short-circuit boolean conditions; branch coverage verifies both true and false outcomes.
</details>

## Quick recap

- prepare-agent records execution to target/jacoco.exec.
- report generates HTML at target/site/jacoco/index.html.
- check enforces minimum ratios (e.g. 80% branch) in CI.
