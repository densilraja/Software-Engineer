# Repositories & Publishing

> **Level:** Intermediate · Maven fetches artifacts from repositories: first your local cache (~/.m2/repository), then remote ones like Maven Central or a company Nexus/Artifactory.

## In one line

Maven fetches artifacts from repositories: first your local cache (~/.m2/repository), then remote ones like Maven Central or a company Nexus/Artifactory.

## Real-life analogy

Think of Maven like a movie producer's checklist: it downloads the right props (JARs), builds the set, runs rehearsals (tests), and packs the final reel.

## Why it exists

- **Without it:** Without **Repositories & Publishing**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Maven fetches artifacts from repositories: first your local cache (~/.m2/repository), then remote ones like Maven Central or a company Nexus/Artifactory.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Resolve**

1. **Your build** → **~/.m2/repository** (`guava 33 cached?`): Local cache first.
2. **Your build** → **Nexus / GitHub Packages** (`miss → ask mirror`): Settings.xml mirrors all requests to the company repo.
3. **Nexus / GitHub Packages** → **Maven Central** (`proxy download`): Nexus fetches from Central once and caches it for everybody.
4. **Nexus / GitHub Packages** → **~/.m2/repository** (`jar + checksum`): Jar + checksum

**Publish**

5. **Your build** → **Nexus / GitHub Packages** (`mvn deploy shop-common 2.0.0`): Credentials come from in settings.xml.
6. **Other team's build** → **Nexus / GitHub Packages** (`depend on shop-common:2.0.0`): Releases are immutable; SNAPSHOTs can be redeployed.

## Small example

```xml
<distributionManagement>
  <repository>
    <id>github</id>
    <url>https://maven.pkg.github.com/densilraja/shop-common</url>
  </repository>
</distributionManagement>
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Publishing to GitHub Packages

```bash
./mvnw deploy            # uses <server id="github"> credentials from settings.xml
```
GitHub Actions:
```yaml
- uses: actions/setup-java@v4
  with: { distribution: temurin, java-version: 21, server-id: github }
- run: ./mvnw -B deploy
  env: { GITHUB_TOKEN: "${{ secrets.GITHUB_TOKEN }}" }
```

### Releasing

```bash
./mvnw versions:set -DnewVersion=1.5.0 && ./mvnw versions:commit
./mvnw -B clean deploy
git tag v1.5.0 && git push origin v1.5.0
./mvnw versions:set -DnewVersion=1.6.0-SNAPSHOT && ./mvnw versions:commit
```
(or `maven-release-plugin`: `release:prepare release:perform`). Maven Central requires signed artifacts with sources and javadoc.

### Housekeeping

```bash
du -sh ~/.m2/repository
./mvnw dependency:purge-local-repository   # re-download this project's deps
rm -rf ~/.m2/repository/com/acme           # nuke a corrupt cache entry
```
CI: cache `~/.m2/repository` keyed by a hash of `pom.xml` files.

## Real project use

In any **Java company repo**, Maven runs automatically on your laptop and in GitHub Actions to compile, test, and package the `.jar` before deploy.

## Common mistakes

- Skipping the basics of **Repositories & Publishing** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Repositories & Publishing** locally.
- Copying a snippet from the internet without checking how **Repositories & Publishing** behaves under real production load.

## Interview corner

<details><summary>Where does Maven look for dependencies?</summary>
Local ~/.m2 first, then configured mirrors/remote repositories (Maven Central by default), caching what it downloads.
</details>

<details><summary>Why use Nexus or Artifactory?</summary>
To proxy and cache public repositories, host private artifacts, control what's allowed, and keep builds working if the internet or Central is slow.
</details>

<details><summary>Explain Repositories & Publishing in simple words.</summary>
Maven fetches artifacts from repositories: first your local cache (~/. m2/repository), then remote ones like Maven Central or a company Nexus/Artifactory.
</details>

## Quick revision

- **What it is:** Maven fetches artifacts from repositories: first your local cache (~/.m2/repository), then remote ones like Maven Central or a company Nexus/Artifactory.
- **Proxy** Maven Central (faster, survives outages, auditable).
- **Host** internal releases and snapshots.
- **Group** them behind one URL used as a mirror.
- uses: actions/setup-java@v4

<details><summary>Quick comparison table (extra reference)</summary>

| | `1.5.0-SNAPSHOT` | `1.5.0` |
|---|---|---|
| Mutable | Yes, each deploy adds a timestamped build | No, immutable |
| Re-checked | Daily by default (or `-U`) | Never |
| Used for | Ongoing development, integration | Production |

</details>
