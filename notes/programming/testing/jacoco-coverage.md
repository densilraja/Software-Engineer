# Code Coverage with JaCoCo

> **Level:** Intermediate · JaCoCo instruments Java bytecode to measure which lines, branches and methods were executed during tests — and can fail CI builds below a threshold.

## In one line

JaCoCo instruments Java bytecode to measure which lines, branches and methods were executed during tests — and can fail CI builds below a threshold.

## Real-life analogy

JaCoCo is a highlighter pen moving across your code while tests run. Any line or `if/else` branch left unhighlighted was never checked.

## Why it exists

- **Without it:** Without **Code Coverage with JaCoCo**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** JaCoCo instruments Java bytecode to measure which lines, branches and methods were executed during tests — and can fail CI builds below a threshold.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **JaCoCo Agent** → **mvn test** (`attach agent`): Prepare-agent inserts lightweight probes into loaded classes.
2. **mvn test** → **jacoco.exec** (`write probes`): Every executed line/branch is dumped to jacoco.exec.
3. **jacoco.exec** → **HTML / Check** (`82% >= 80%`): HTML report is generated and threshold check passes.

## Small example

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

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

## Real project use

Before merging a PR that touches **checkout discounts or UPI refunds**, these automated checks prove you didn't break existing orders.

## Common mistakes

- 100% coverage does NOT guarantee bug-free code — a test with zero assertions still hits 100% of executed lines.
- Skipping the basics of **Code Coverage with JaCoCo** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Code Coverage with JaCoCo** locally.

## Interview corner

<details><summary>Why prefer branch coverage over line coverage?</summary>
Line coverage misses untested else-paths and short-circuit boolean conditions; branch coverage verifies both true and false outcomes.
</details>

<details><summary>Explain Code Coverage with JaCoCo in simple words.</summary>
JaCoCo instruments Java bytecode to measure which lines, branches and methods were executed during tests — and can fail CI builds below a threshold. Think of it like this: JaCoCo is a highlighter pen moving across your code while tests run.
</details>

<details><summary>When would you use Code Coverage with JaCoCo in a real backend project?</summary>
Before merging a PR that touches checkout discounts or UPI refunds, these automated checks prove you didn't break existing orders. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** JaCoCo instruments Java bytecode to measure which lines, branches and methods were executed during tests — and can fail CI builds below a threshold.
- prepare-agent records execution to target/jacoco.exec.
- report generates HTML at target/site/jacoco/index.html.
- check enforces minimum ratios (e.g. 80% branch) in CI.
- **Line coverage:** % of executable lines touched.
