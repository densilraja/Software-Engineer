# Repositories & Publishing

> Maven fetches artifacts from **repositories**: first your **local** cache (`~/.m2/repository`), then **remote** ones like **Maven Central** or a company **Nexus/Artifactory**. Publishing (`mvn deploy`) uploads your artifact so other projects can depend on it.

## Resolution order
1. Local repo `~/.m2/repository/com/acme/orders/1.5.0/…` — found? use it.
2. Mirrors / repositories from `settings.xml` and the POM (Maven Central by default).
3. Download, verify checksum, cache locally.
`-o` = offline (local only), `-U` = force re-check of updates.

## SNAPSHOT vs release
| | `1.5.0-SNAPSHOT` | `1.5.0` |
|---|---|---|
| Mutable | Yes — each deploy adds a timestamped build | No — immutable |
| Re-checked | Daily by default (or `-U`) | Never |
| Used for | Ongoing development, integration | Production |

## Company repository manager
Nexus / Artifactory / AWS CodeArtifact / GitHub Packages:
- **Proxy** Maven Central (faster, survives outages, auditable).
- **Host** internal releases and snapshots.
- **Group** them behind one URL used as a mirror.

## Publishing to GitHub Packages
```xml
<distributionManagement>
  <repository>
    <id>github</id>
    <url>https://maven.pkg.github.com/densilraja/shop-common</url>
  </repository>
</distributionManagement>
```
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

## Releasing
```bash
./mvnw versions:set -DnewVersion=1.5.0 && ./mvnw versions:commit
./mvnw -B clean deploy
git tag v1.5.0 && git push origin v1.5.0
./mvnw versions:set -DnewVersion=1.6.0-SNAPSHOT && ./mvnw versions:commit
```
(or `maven-release-plugin`: `release:prepare release:perform`). Maven Central requires signed artifacts with sources and javadoc.

## Housekeeping
```bash
du -sh ~/.m2/repository
./mvnw dependency:purge-local-repository   # re-download this project's deps
rm -rf ~/.m2/repository/com/acme           # nuke a corrupt cache entry
```
CI: cache `~/.m2/repository` keyed by a hash of `pom.xml` files.

## Interview questions
<details><summary>Where does Maven look for dependencies?</summary>Local ~/.m2 first, then configured mirrors/remote repositories (Maven Central by default), caching what it downloads.</details>
<details><summary>Why use Nexus or Artifactory?</summary>To proxy and cache public repositories, host private artifacts, control what's allowed, and keep builds working if the internet or Central is slow.</details>

## Quick recap
Local cache → remote repos/mirrors; SNAPSHOT mutable, release immutable; deploy via distributionManagement + settings.xml credentials; cache ~/.m2 in CI.
