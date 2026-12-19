# Project 10: Code Quality Gate with SonarQube

> **Level:** Intermediate · Add static analysis and coverage to the pipeline and stop bad code before deploy.

## In one line

A SonarQube server (backed by PostgreSQL) analyses every build from Jenkins; `waitForQualityGate` fails the pipeline if new code has bugs, vulnerabilities or low coverage.

## Real-life analogy

A quality inspector on the line: if a part fails inspection, the line stops before it ships.

## Why it exists

Reviews miss things and quality slowly drops. An automatic gate keeps a minimum bar on every change.

## How it works

Servers: jenkins, sonarqube (t3.medium or bigger, 4 GB RAM). Some older guides pair SonarQube with MySQL; current SonarQube needs PostgreSQL (or SQL Server or Oracle), so use PostgreSQL, or the Docker image with its embedded H2 for a quick lab.

1. Install SonarQube (Tool Install Guides, SonarQube Server), log in, change the admin password.
2. Create a token and a webhook to `http://jenkins:8080/sonarqube-webhook/`.
3. Jenkins: SonarQube Scanner plugin, server named `sonar`, token as a Secret text credential.
4. Add JaCoCo to the pom so coverage is reported.
5. Pipeline stages: Build and test, Sonar analysis, Quality gate, then Deploy (from earlier projects).

```groovy
stage('Sonar') {
  steps { withSonarQubeEnv('sonar') { sh 'mvn -B verify sonar:sonar -Dsonar.projectKey=webapp' } }
}
stage('Quality gate') {
  steps { timeout(time: 10, unit: 'MINUTES') { waitForQualityGate abortPipeline: true } }
}
```

6. Create a custom gate (for example coverage on new code at least 70 percent) and set it on the project.

## Small example

Add a method with an obvious bug (a null dereference) and no test, push, and watch the gate fail and the deploy stage get skipped.

## Hands-on: more code and commands

```bash
docker run -d --name sonarqube -p 9000:9000 sonarqube:community     # quick lab server
curl -s -u $SONAR_TOKEN: "http://sonar:9000/api/qualitygates/project_status?projectKey=webapp"
```

## Real project use

Run analysis on pull requests too, and show the dashboard link in the PR. Combine with SpotBugs, Checkstyle and dependency scanning.

## Common mistakes

- Gate step hangs: the webhook is missing.
- Coverage 0 percent: tests skipped or JaCoCo report not generated.
- Gate set on overall code, so old debt blocks every change. Gate on new code.

## Interview corner

<details><summary>What does SonarQube check?</summary>

Bugs, vulnerabilities, security hotspots, code smells, duplication and test coverage, using rules per language. The quality gate turns those into a pass or fail for the pipeline.
</details>

## Quick revision

- SonarQube + PostgreSQL, token, webhook to Jenkins.
- withSonarQubeEnv + mvn verify sonar:sonar.
- waitForQualityGate abortPipeline: true, gate on new code.
