# Jenkins

> **Jenkins** is a self-hosted, plugin-based automation server. Pipelines are written as code in a **Jenkinsfile** (Groovy DSL), executed by a **controller** that schedules work on **agents**.

## Architecture
```text
Jenkins controller: UI, job config, scheduling, credentials, plugins
   └─ agents: static VMs, Docker containers, or Kubernetes pods created per build
```
Run builds on agents, not the controller (security and capacity).

## Declarative Jenkinsfile
```groovy
pipeline {
  agent { kubernetes { yamlFile 'ci/pod.yaml' } }
  options { timeout(time: 30, unit: 'MINUTES'); buildDiscarder(logRotator(numToKeepStr: '20')) }
  environment { IMAGE = "registry.acme.com/orders:${env.GIT_COMMIT.take(7)}" }

  stages {
    stage('Build & Test') {
      steps { container('maven') { sh './mvnw -B verify' } }
      post { always { junit 'target/surefire-reports/*.xml' } }
    }
    stage('Quality') {
      parallel {
        stage('Sonar') { steps { withSonarQubeEnv('sonar') { sh './mvnw sonar:sonar' } } }
        stage('Deps')  { steps { sh './mvnw org.owasp:dependency-check-maven:check' } }
      }
    }
    stage('Image') {
      when { branch 'main' }
      steps {
        container('kaniko') { sh "/kaniko/executor --destination=${IMAGE}" }
      }
    }
    stage('Deploy prod') {
      when { branch 'main' }
      input { message 'Deploy to production?' }
      steps { withCredentials([file(credentialsId: 'kubeconfig-prod', variable: 'KUBECONFIG')]) {
        sh "helm upgrade --install orders charts/orders --set image=${IMAGE}" } }
    }
  }
  post { failure { slackSend channel: '#ci', message: "Failed: ${env.JOB_NAME} #${env.BUILD_NUMBER}" } }
}
```

## Key features
| Feature | Use |
|---|---|
| Multibranch pipeline | Auto-creates jobs per branch/PR |
| Shared libraries | Reusable Groovy steps across repos (`@Library('ci-lib') _`) |
| Credentials store | Secrets injected with `withCredentials` |
| Plugins | 1,800+ (Git, Kubernetes, Docker, Sonar, Slack) |
| Blue Ocean / stages view | Pipeline visualisation |

## Jenkins vs GitHub Actions
| | Jenkins | GitHub Actions |
|---|---|---|
| Hosting | Self-managed | SaaS (or self-hosted runners) |
| Flexibility | Huge (plugins, Groovy) | Large marketplace |
| Maintenance | You patch controller + plugins | Minimal |
| Best fit | On-prem, complex enterprise pipelines | Code already on GitHub |

## Interview questions
<details><summary>Declarative vs scripted pipeline?</summary>Declarative has a structured, opinionated syntax (pipeline/stages/steps) that's easier to read and validate; scripted is plain Groovy with full flexibility.</details>
<details><summary>Why use Kubernetes agents?</summary>Each build gets a clean, isolated pod with the exact tools it needs, and capacity scales with demand.</details>

## Quick recap
- Controller schedules, agents build.
- Jenkinsfile in repo: stages, parallel, when, input, post.
- Shared libraries + credentials + plugins; keep it patched.
