# Project 1: GitHub, Maven, Jenkins, Tomcat on EC2

> **Level:** Beginner · Every push to GitHub builds a WAR with Maven in Jenkins and deploys it to Tomcat.

## In one line

Two EC2 instances, one running Jenkins with Maven and one running Tomcat; a GitHub webhook triggers a Jenkins job that builds and deploys the WAR through Tomcat's manager.

## Real-life analogy

A bakery: the recipe book (GitHub), the kitchen (Jenkins with Maven), and the shop counter (Tomcat) where the bread appears every time the recipe changes.

## Why it exists

It is the smallest real CI/CD loop and the base for every later project.

## How it works

Servers:

| Name | Size | Ports | Installed |
| --- | --- | --- | --- |
| jenkins | t3.medium | 22, 8080 | Java 21, Jenkins, Git, Maven |
| tomcat | t3.small | 22, 8080 | Java 21, Tomcat 10.1 |

Steps:

1. Install Jenkins (Tool Install Guides, Jenkins) and Git; add Maven under Manage Jenkins, Tools, named `maven3`.
2. Install Tomcat (Tomcat, Install), add a `deployer` user with `manager-script`, and allow the Jenkins private IP in the manager's RemoteAddrValve.
3. In Jenkins install the "Deploy to container" plugin, and add a username and password credential `tomcat-deployer`.
4. Create a Freestyle job: Git repo URL, branch main, "GitHub hook trigger for GITScm polling", Maven goal `clean package`, post build "Deploy war/ear to a container" with WAR `**/*.war`, context `/app`, Tomcat 9.x Remote, the credential, URL `http://<tomcat-private-ip>:8080`.
5. In GitHub repo settings add a webhook: `http://<jenkins-public-ip>:8080/github-webhook/`, content type JSON, push events.
6. Push a change and watch the build.

## Small example

```bash
# from your laptop
git commit -am "change welcome text" && git push
# check
curl -s http://<tomcat-public-ip>:8080/app/ | grep -i welcome
```

## Hands-on: more code and commands

Same job as a Jenkinsfile:

```groovy
pipeline {
  agent any
  tools { maven 'maven3' }
  stages {
    stage('Build') { steps { git branch: 'main', url: 'https://github.com/example/webapp.git'; sh 'mvn -B clean package' } }
    stage('Deploy') {
      steps { deploy adapters: [tomcat9(credentialsId: 'tomcat-deployer', url: 'http://10.0.1.20:8080')], contextPath: '/app', war: '**/*.war' }
    }
  }
}
```

## Real project use

This is how many internal apps were deployed for years, and still are in smaller companies.

## Common mistakes

- Webhook shows a red cross: Jenkins port 8080 not open to GitHub, or missing trailing slash.
- 403 on deploy: Jenkins IP not in the manager valve, or the user lacks manager-script.
- Jenkins and Tomcat on one box both on 8080.

## Interview corner

<details><summary>Explain this project in 30 seconds.</summary>

A developer pushes to GitHub, a webhook triggers Jenkins, Jenkins checks out the code and runs mvn clean package with tests, archives the WAR and deploys it to Tomcat on a separate EC2 through the manager API using stored credentials. I verify with a curl health check.
</details>

## Quick revision

- 2 servers: Jenkins (+Maven), Tomcat.
- Webhook, Freestyle or pipeline, deploy plugin with manager-script user.
- Open ports, allow Jenkins IP in the valve.
