# Jenkins Hands-on: Plugins, Credentials, Freestyle Jobs

> **Level:** Intermediate · Click by click: tools, credentials, a Freestyle Maven job, then a deploy to Tomcat. Install steps are in "Tool Install Guides".

## In one line

Install the plugins you need, store secrets as credentials, configure JDK and Maven under Tools, create a Freestyle job that pulls from Git, runs Maven and deploys the WAR.

## Real-life analogy

Setting up a workshop: stock the tools (plugins and Tools), lock the keys in a key box (credentials), then write the job card (Freestyle job).

## Why it exists

Freestyle jobs are the quickest way to learn Jenkins and still appear in many companies. Pipelines (Jenkinsfile) are the next step.

## How it works

1. **Plugins** (Manage Jenkins, Plugins, Available): Git, Maven Integration, Pipeline, Deploy to container, SSH Agent, Publish Over SSH, Docker Pipeline, SonarQube Scanner, Nexus Artifact Uploader.
2. **Tools** (Manage Jenkins, Tools): add JDK (path `/usr/lib/jvm/java-21-openjdk-amd64`), Maven (install automatically or `/opt/maven`), Git.
3. **Credentials** (Manage Jenkins, Credentials, System, Global): username + password for Tomcat manager, SSH private key for servers, secret text for tokens (Sonar, GitHub), username + password for Nexus or Docker Hub.
4. **Freestyle job** (New Item, Freestyle project):
   - Source Code Management: Git, repo URL, branch `*/main`, credentials if private.
   - Build Triggers: GitHub hook trigger (needs a webhook to `http://jenkins:8080/github-webhook/`) or Poll SCM `H/5 * * * *`.
   - Build Steps: Invoke top level Maven targets, `clean package`.
   - Post build: Archive artifacts `**/target/*.war`; Deploy war/ear to a container, context `/app`, Tomcat 9.x remote, manager credentials, URL `http://tomcat-ip:8080`.
5. **Build Now**, then read Console Output.

## Small example

The same job as a pipeline:

```groovy
pipeline {
  agent any
  tools { maven 'maven3'; jdk 'jdk21' }
  stages {
    stage('Checkout') { steps { git branch: 'main', url: 'https://github.com/example/shop.git' } }
    stage('Build')    { steps { sh 'mvn -B clean package' } }
    stage('Deploy') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'tomcat-deployer', usernameVariable: 'U', passwordVariable: 'P')]) {
          sh 'curl -sf -u $U:$P -T target/*.war "http://tomcat-ip:8080/manager/text/deploy?path=/app&update=true"'
        }
      }
    }
  }
  post { always { archiveArtifacts artifacts: 'target/*.war', fingerprint: true } }
}
```

## Hands-on: more code and commands

```bash
curl -s http://jenkins:8080/whoAmI/api/json
java -jar jenkins-cli.jar -s http://jenkins:8080/ -auth admin:<api-token> list-jobs
java -jar jenkins-cli.jar -s http://jenkins:8080/ -auth admin:<api-token> build shop-build -s -v
sudo -u jenkins ssh-keygen -t ed25519      # key for deploy over SSH
```

Upstream and downstream: in job B, "Build after other projects are built" = job A. Parameters: "This project is parameterised" with a choice parameter `ENV`.

## Real project use

- Agents (Manage Jenkins, Nodes) so builds do not run on the controller.
- Folder per team, credentials scoped to the folder.
- Move to Jenkinsfile in the repo once the job works.

## Common mistakes

- Typing passwords into job config instead of credentials.
- Webhook not firing because Jenkins is not reachable from GitHub or the URL lacks the trailing slash.
- Tool names in the Jenkinsfile not matching the names under Tools.

## Interview corner

<details><summary>Freestyle vs pipeline job?</summary>

Freestyle is configured in the UI and is hard to review or reuse. A pipeline is code in a Jenkinsfile in the repo: versioned, reviewable, supports stages, parallel steps, and restarts.
</details>

<details><summary>How do you keep secrets safe in Jenkins?</summary>

Store them as credentials, reference them by id with withCredentials so they are masked in logs, scope them to folders, and prefer short lived tokens or cloud roles.
</details>

## Quick revision

- Plugins, Tools (JDK, Maven), Credentials.
- Freestyle: SCM, trigger, Maven build, archive, deploy to container.
- Pipeline: same steps as code.
