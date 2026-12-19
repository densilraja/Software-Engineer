# SonarQube in the Pipeline

> **Level:** Intermediate · Analyse every build and stop the pipeline when the quality gate fails. Server install is in "Tool Install Guides".

## In one line

Run `mvn sonar:sonar` (or `mvn verify sonar:sonar` with coverage) inside `withSonarQubeEnv`, then `waitForQualityGate abortPipeline: true` pauses until SonarQube's webhook reports pass or fail.

## Real-life analogy

The build is a car coming off the line; SonarQube is the inspector, and the quality gate is the stamp that lets it leave the factory.

## Why it exists

Code review misses things. Automatic checks for bugs, vulnerabilities, duplication and coverage keep quality from sliding.

## How it works

1. In SonarQube: create the project, generate a token (My Account, Security), and add a webhook (Administration, Configuration, Webhooks) to `http://jenkins:8080/sonarqube-webhook/`.
2. In Jenkins: install SonarQube Scanner plugin, add the token as a Secret text credential, then Manage Jenkins, System, SonarQube servers: name `sonar`, URL `http://sonar:9000`, token credential.
3. Maven project: JaCoCo plugin for coverage. The Sonar Maven plugin runs with `mvn sonar:sonar` (Maven resolves it, or pin `org.sonarsource.scanner.maven:sonar-maven-plugin` in pluginManagement).
4. Pipeline:

```groovy
stage('Sonar') {
  steps {
    withSonarQubeEnv('sonar') {
      sh 'mvn -B verify sonar:sonar -Dsonar.projectKey=shop -Dsonar.projectName=shop'
    }
  }
}
stage('Quality gate') {
  steps {
    timeout(time: 10, unit: 'MINUTES') {
      waitForQualityGate abortPipeline: true
    }
  }
}
```

## Small example

Without Jenkins:

```bash
mvn verify sonar:sonar -Dsonar.host.url=http://sonar:9000 -Dsonar.token=$SONAR_TOKEN -Dsonar.projectKey=shop
```

```xml
<plugin>
  <groupId>org.jacoco</groupId><artifactId>jacoco-maven-plugin</artifactId><version>0.8.12</version>
  <executions>
    <execution><goals><goal>prepare-agent</goal></goals></execution>
    <execution><id>report</id><phase>verify</phase><goals><goal>report</goal></goals></execution>
  </executions>
</plugin>
```

## Hands-on: more code and commands

```bash
curl -s -u $SONAR_TOKEN: "http://sonar:9000/api/qualitygates/project_status?projectKey=shop" | python3 -m json.tool
curl -s -u $SONAR_TOKEN: "http://sonar:9000/api/measures/component?component=shop&metricKeys=coverage,bugs,vulnerabilities"
```

Non Java code: use the `sonar-scanner` CLI with a `sonar-project.properties` file.

## Real project use

- Gate on new code: zero new blockers, coverage on new code at least 80 percent, duplication under 3 percent.
- Pull request decoration (Developer edition or SonarCloud) shows issues right in the PR.

## Common mistakes

- waitForQualityGate hangs forever: the webhook to Jenkins is missing or wrong.
- Coverage shows 0: JaCoCo report not generated before the analysis.
- Token in the Jenkinsfile in plain text.

## Interview corner

<details><summary>How does waitForQualityGate know the result?</summary>

withSonarQubeEnv records the analysis task id. SonarQube processes the report in the background and calls the Jenkins webhook when done; the step then reads the gate status and aborts the pipeline if it failed.
</details>

## Quick revision

- Token + server config in Jenkins, webhook back to Jenkins.
- withSonarQubeEnv + mvn verify sonar:sonar.
- waitForQualityGate abortPipeline: true inside a timeout.
