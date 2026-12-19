# Jenkins

> **Level:** Intermediate · Jenkins is a self-hosted, plugin-based automation server.

## In one line

Jenkins is a self-hosted, plugin-based automation server.

## Real-life analogy

Think of CI/CD like an automated toll plaza and quality gate: every change gets checked the same way before reaching users.

## Why it exists

- **Without it:** Without **Jenkins**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Jenkins is a self-hosted, plugin-based automation server.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Git server** → **Jenkins controller** (`push webhook`): Multibranch pipelines find the Jenkinsfile on each branch.
2. **Jenkins controller** → **Kubernetes** (`request agent pod`): The Kubernetes plugin creates a fresh pod per build.
3. **Jenkins controller** → **Agent pod** (`run stages`): Build & test run in the maven container.
4. **Agent pod** → **SonarQube** (`parallel: Sonar + dependency check`): Quality stages run in parallel.
5. **Agent pod** → **Registry** (`kaniko builds & pushes image`): No Docker daemon needed inside the pod.
6. **Jenkins controller** → **Release manager** (`input: deploy to prod?`): The pipeline pauses for a human decision.
7. **Release manager** → **Jenkins controller** (`Proceed`): Approved.
8. **Agent pod** → **Prod cluster** (`helm upgrade with kubeconfig credential`): Credentials are injected only for this step and masked in logs.

## Small example

```text
Jenkins controller: UI, job config, scheduling, credentials, plugins
   └─ agents: static VMs, Docker containers, or Kubernetes pods created per build
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Jenkins.

## Hands-on: more code and commands

### Declarative Jenkinsfile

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

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- Skipping the basics of **Jenkins** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Jenkins** locally.
- Copying a snippet from the internet without checking how **Jenkins** behaves under real production load.

## Interview corner

<details><summary>Declarative vs scripted pipeline?</summary>
Declarative has a structured, opinionated syntax (pipeline/stages/steps) that's easier to read and validate; scripted is plain Groovy with full flexibility.
</details>

<details><summary>Why use Kubernetes agents?</summary>
Each build gets a clean, isolated pod with the exact tools it needs, and capacity scales with demand.
</details>

<details><summary>Explain Jenkins in simple words.</summary>
Jenkins is a self-hosted, plugin-based automation server. Think of it like this: Think of CI/CD like an automated toll plaza and quality gate: every change gets checked the same way before reaching users.
</details>

## Quick revision

- **What it is:** Jenkins is a self-hosted, plugin-based automation server.
- Controller schedules, agents build.
- Jenkinsfile in repo: stages, parallel, when, input, post.
- Shared libraries + credentials + plugins; keep it patched.
- **Watch out:** Skipping the basics of Jenkins and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Feature | Use |
|---|---|
| Multibranch pipeline | Auto-creates jobs per branch/PR |
| Shared libraries | Reusable Groovy steps across repos (`@Library('ci-lib') _`) |
| Credentials store | Secrets injected with `withCredentials` |
| Plugins | 1,800+ (Git, Kubernetes, Docker, Sonar, Slack) |
| Blue Ocean / stages view | Pipeline visualisation |

</details>
