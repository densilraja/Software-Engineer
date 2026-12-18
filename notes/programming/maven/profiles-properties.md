# Profiles & Properties

> **Level:** Intermediate · Properties are variables in the POM.

## In one line

Properties are variables in the POM.

## Real-life analogy

Think of it like a printed birthday card template with blank lines for Name and Age—you reuse the same card and only swap the values per person.

## Why it exists

- **Without it:** Without **Profiles & Properties**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Properties are variables in the POM.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **./mvnw -Pci verify** → **profile ci** (`-Pci (or env.CI exists)`): Profiles turn on extra build configuration.
2. **<properties>** → **resources** (`filter ${project.version}`): Resource filtering writes build values into files.
3. **settings.xml** → **Build** (`mirror + server credentials`): Machine-level settings stay out of the POM.
4. **profile ci** → **Build** (`coverage + rules enforced`): Same code, different build behaviour.

## Small example

```xml
<properties>
  <java.version>21</java.version>
  <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  <mapstruct.version>1.6.3</mapstruct.version>
</properties>
<!-- use: ${mapstruct.version}; built-ins: ${project.version}, ${project.basedir}, ${env.HOME} -->
```

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

## Real project use

In any **Java company repo**, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the `.jar` before deploy.

## Common mistakes

- Skipping the basics of **Profiles & Properties** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Profiles & Properties** locally.
- Copying a snippet from the internet without checking how **Profiles & Properties** behaves under real production load.

## Interview corner

<details><summary>Maven profile vs Spring profile?</summary>
Maven profiles alter how the artifact is built (plugins, dependencies); Spring profiles select configuration when the application runs. Build once, configure per environment with Spring profiles.
</details>

<details><summary>Explain Profiles & Properties in simple words.</summary>
Properties are variables in the POM. Think of it like this: Think of it like a printed birthday card template with blank lines for Name and Age—you reuse the same card and only swap the values per person.
</details>

<details><summary>When would you use Profiles & Properties in a real backend project?</summary>
In any Java company repo, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the .jar before deploy. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Properties are variables in the POM.
- **Watch out:** Skipping the basics of Profiles & Properties and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `-Pci (or env.CI exists)` and finishes at `coverage + rules enforced`.
- **Remember the analogy:** Think of it like a printed birthday card template with blank lines for Name and Age—you reuse the same card and…
- Practice **Profiles & Properties** once with a small snippet before moving to the next lesson.
