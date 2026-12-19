# Deploying to Nexus

> **Level:** Intermediate · Publish your jars and WARs to a Nexus releases or snapshots repo, and pull dependencies through it.

## In one line

`distributionManagement` in the pom says where to upload, `<servers>` in settings.xml holds the login with matching ids, and `mvn deploy` uploads to snapshots or releases depending on the version.

## Real-life analogy

The pom is the delivery address on the parcel, settings.xml is the courier's ID card, and the version suffix decides which shelf it goes on.

## Why it exists

Other teams and later pipeline stages need the exact built artifact, versioned and stored safely.

## How it works

```xml
<!-- pom.xml -->
<version>1.0.0-SNAPSHOT</version>
<distributionManagement>
  <repository>
    <id>nexus-releases</id>
    <url>http://nexus:8081/repository/maven-releases/</url>
  </repository>
  <snapshotRepository>
    <id>nexus-snapshots</id>
    <url>http://nexus:8081/repository/maven-snapshots/</url>
  </snapshotRepository>
</distributionManagement>
```

```xml
<!-- ~/.m2/settings.xml (or Jenkins managed file) -->
<settings>
  <servers>
    <server><id>nexus-releases</id><username>deployer</username><password>${env.NEXUS_PASS}</password></server>
    <server><id>nexus-snapshots</id><username>deployer</username><password>${env.NEXUS_PASS}</password></server>
  </servers>
  <mirrors>
    <mirror><id>nexus</id><mirrorOf>*</mirrorOf><url>http://nexus:8081/repository/maven-public/</url></mirror>
  </mirrors>
</settings>
```

- Version ends in `-SNAPSHOT`: goes to snapshots, can be redeployed, gets a timestamp.
- Plain version like `1.0.0`: goes to releases, redeploy is blocked by default.
- The `<id>` in the pom must equal the `<id>` in settings.xml.

In Nexus create a role with `nx-repository-view-maven2-*-add` and `edit` and a `deployer` user, instead of using admin.

## Small example

```bash
mvn -B clean deploy -s settings.xml
mvn versions:set -DnewVersion=1.0.0 && mvn -B deploy -s settings.xml
```

## Hands-on: more code and commands

```bash
curl -u deployer:$NEXUS_PASS "http://nexus:8081/service/rest/v1/search?repository=maven-releases&name=shop"
curl -u deployer:$NEXUS_PASS -O "http://nexus:8081/repository/maven-releases/com/example/shop/1.0.0/shop-1.0.0.war"
mvn deploy:deploy-file -DgroupId=com.vendor -DartifactId=sdk -Dversion=2.1 -Dpackaging=jar -Dfile=sdk.jar -DrepositoryId=nexus-releases -Durl=http://nexus:8081/repository/maven-releases/
```

Jenkins: Config File Provider plugin holds settings.xml; `configFileProvider([configFile(fileId: 'maven-settings', variable: 'MS')]) { sh 'mvn -s $MS deploy' }`. Or the Nexus Artifact Uploader plugin.

## Real project use

Pipeline: build and test, deploy the artifact to Nexus once, then the deploy job downloads that exact version from Nexus to Tomcat, so what you tested is what you ship.

## Common mistakes

- 401: ids do not match, or wrong password.
- 400 on release: that version already exists in releases.
- Deploying a SNAPSHOT to production.

## Interview corner

<details><summary>SNAPSHOT vs release?</summary>

A SNAPSHOT is a moving development version that can be overwritten and is resolved to the latest timestamped build. A release is fixed and immutable, so a version number always means the same bytes.
</details>

## Quick revision

- distributionManagement ids = settings.xml server ids.
- -SNAPSHOT to snapshots, plain version to releases.
- mvn deploy; mirror maven-public for downloads.
