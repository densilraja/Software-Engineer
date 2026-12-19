# Project 9: Nexus and Tomcat

> **Level:** Intermediate · Build once, store the WAR in Nexus, and deploy from Nexus to Tomcat.

## In one line

Jenkins runs `mvn deploy` to push the versioned WAR to Nexus, then a deploy stage downloads that exact version from Nexus and puts it on Tomcat.

## Real-life analogy

Every batch from the factory gets a label and goes into the warehouse first. Shops are restocked only from the warehouse, so you always know which batch is on the shelf.

## Why it exists

You can redeploy or roll back any old version without rebuilding, and you know the bytes in production are the ones you tested.

## How it works

Servers: jenkins, nexus (t3.medium or bigger), tomcat.

1. Install Nexus (Tool Install Guides, Nexus), create a `deployer` user with rights on maven-releases and maven-snapshots.
2. Add `distributionManagement` to the pom and a settings.xml with matching server ids (Maven, Deploying to Nexus). Keep settings.xml in Jenkins with the Config File Provider plugin.
3. Pipeline:

```groovy
pipeline {
  agent any
  tools { maven 'maven3' }
  environment { VER = "1.0.${BUILD_NUMBER}" }
  stages {
    stage('Build and publish') {
      steps {
        configFileProvider([configFile(fileId: 'maven-settings', variable: 'MS')]) {
          sh 'mvn -B versions:set -DnewVersion=$VER && mvn -B -s $MS clean deploy'
        }
      }
    }
    stage('Deploy from Nexus') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'nexus', usernameVariable: 'NU', passwordVariable: 'NP'),
                         usernamePassword(credentialsId: 'tomcat-deployer', usernameVariable: 'TU', passwordVariable: 'TP')]) {
          sh '''
            curl -sf -u $NU:$NP -o app.war http://nexus:8081/repository/maven-releases/com/example/webapp/$VER/webapp-$VER.war
            curl -sf -u $TU:$TP -T app.war "http://tomcat:8080/manager/text/deploy?path=/app&update=true"
          '''
        }
      }
    }
  }
}
```

## Small example

Roll back to 1.0.17: run a small parameterised job that only does the "Deploy from Nexus" stage with `VER=1.0.17`.

## Hands-on: more code and commands

```bash
curl -s -u deployer:$NP "http://nexus:8081/service/rest/v1/search?repository=maven-releases&name=webapp" | python3 -m json.tool | grep '"version"'
```

## Real project use

The same idea holds for Docker images in a registry: the artifact repository is the single source for deploys.

## Common mistakes

- Redeploying the same release version: Nexus rejects it by default (that is a feature).
- Nexus running out of disk: add cleanup policies for snapshots.

## Interview corner

<details><summary>Why not deploy straight from the Jenkins workspace?</summary>

The workspace is temporary and tied to one build. Deploying from Nexus means any environment can get any version, rollbacks need no rebuild, and there is an audit trail of what was released.
</details>

## Quick revision

- mvn deploy to Nexus with a unique version.
- Deploy stage downloads that version, then deploys to Tomcat.
- Rollback = deploy an older version from Nexus.
