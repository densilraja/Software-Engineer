# Profiles & Properties

> **Properties** are variables in the POM. **Profiles** switch on extra configuration for a particular environment or situation (CI, a database, a JDK). **Resource filtering** injects values into files at build time. `settings.xml` holds machine-level config like credentials.

## Properties
```xml
<properties>
  <java.version>21</java.version>
  <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
  <mapstruct.version>1.6.3</mapstruct.version>
</properties>
<!-- use: ${mapstruct.version}; built-ins: ${project.version}, ${project.basedir}, ${env.HOME} -->
```
Override on the command line: `mvn package -Dmapstruct.version=1.6.2`.

## Profiles
```xml
<profiles>
  <profile>
    <id>ci</id>
    <activation><property><name>env.CI</name></property></activation>   <!-- auto-on in CI -->
    <build><plugins>
      <plugin><groupId>org.jacoco</groupId><artifactId>jacoco-maven-plugin</artifactId></plugin>
    </plugins></build>
  </profile>
  <profile>
    <id>native</id>
    <build><plugins>
      <plugin><groupId>org.graalvm.buildtools</groupId><artifactId>native-maven-plugin</artifactId></plugin>
    </plugins></build>
  </profile>
</profiles>
```
```bash
./mvnw -Pnative package
./mvnw -P ci,!slow-tests verify
./mvnw help:active-profiles
```
Activation: `-P`, property, JDK version, OS, file exists, `activeByDefault`.

**Maven profiles ≠ Spring profiles.** Maven profiles change the *build*; Spring profiles (`spring.profiles.active`) change *runtime config*. Prefer one artifact for all environments and configure at runtime.

## Resource filtering
```xml
<build>
  <resources>
    <resource><directory>src/main/resources</directory><filtering>true</filtering></resource>
  </resources>
</build>
```
```properties
# src/main/resources/build-info.properties
app.version=${project.version}
```
(Spring Boot's parent uses `@project.version@` delimiters to avoid clashing with `${}` placeholders.)

## settings.xml (~/.m2/settings.xml)
```xml
<settings>
  <servers>
    <server><id>github</id><username>densilraja</username><password>${env.GITHUB_TOKEN}</password></server>
  </servers>
  <mirrors>
    <mirror><id>nexus</id><mirrorOf>*</mirrorOf><url>https://nexus.acme.internal/repository/maven-public/</url></mirror>
  </mirrors>
</settings>
```
Never put credentials in `pom.xml`.

## Interview questions
<details><summary>Maven profile vs Spring profile?</summary>Maven profiles alter how the artifact is built (plugins, dependencies); Spring profiles select configuration when the application runs. Build once, configure per environment with Spring profiles.</details>

## Quick recap
Properties = variables (-D to override); profiles = conditional build config (-P); filtering injects build values; secrets and mirrors live in settings.xml.
