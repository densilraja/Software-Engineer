# Project 11: Full DevSecOps Pipeline

> **Level:** Advanced · Everything from the earlier projects plus security checks at every stage.

## In one line

One Jenkins pipeline checks out code, scans for secrets, builds and tests, runs SonarQube with a gate, checks dependencies, publishes the jar to Nexus, builds an image, scans it with Trivy, pushes it, deploys to Kubernetes and runs a smoke test.

## Real-life analogy

Airport security with several checks: ticket, bag scan, body scan, passport. Each catches something different; together they keep the plane safe.

## Why it exists

Finding a leaked key or a critical CVE in production is expensive. Catching it in the pipeline is cheap. That is "shift left".

## How it works

Servers: jenkins (with Docker and Trivy), sonarqube, nexus, a kubeadm or managed cluster.

| Stage | Tool | Fails when |
| --- | --- | --- |
| Checkout | Git | |
| Secret scan | gitleaks | a key or password is committed |
| Build and unit test | Maven, JUnit, JaCoCo | tests fail |
| Static analysis | SonarQube + quality gate | gate fails |
| Dependency check | OWASP Dependency-Check or Trivy fs | high CVEs in libraries |
| Publish | mvn deploy to Nexus | |
| Image build | Docker | |
| Image scan | Trivy image | HIGH or CRITICAL CVEs |
| Push | Nexus Docker repo, ECR or Docker Hub | |
| Deploy | kubectl or Helm | rollout fails |
| Smoke test | curl | health is not UP |

```groovy
pipeline {
  agent any
  tools { maven 'maven3' }
  environment { IMG = "registry.example.com/webapp:${BUILD_NUMBER}" }
  stages {
    stage('Secrets')  { steps { sh 'gitleaks detect --source . --no-banner' } }
    stage('Build')    { steps { sh 'mvn -B clean verify' } }
    stage('Sonar')    { steps { withSonarQubeEnv('sonar') { sh 'mvn -B sonar:sonar' } } }
    stage('Gate')     { steps { timeout(time: 10, unit: 'MINUTES') { waitForQualityGate abortPipeline: true } } }
    stage('Deps')     { steps { sh 'trivy fs --scanners vuln --severity HIGH,CRITICAL --exit-code 1 .' } }
    stage('Publish')  { steps { configFileProvider([configFile(fileId: 'maven-settings', variable: 'MS')]) { sh 'mvn -B -s $MS deploy -DskipTests' } } }
    stage('Image')    { steps { sh 'docker build -t $IMG .' } }
    stage('Scan')     { steps { sh 'trivy image --severity HIGH,CRITICAL --exit-code 1 $IMG' } }
    stage('Push')     { steps { withCredentials([usernamePassword(credentialsId: 'registry', usernameVariable: 'U', passwordVariable: 'P')]) { sh 'echo $P | docker login registry.example.com -u $U --password-stdin && docker push $IMG' } } }
    stage('Deploy')   { steps { withKubeConfig(credentialsId: 'kubeconfig') { sh 'kubectl set image deploy/webapp webapp=$IMG && kubectl rollout status deploy/webapp --timeout=120s' } } }
    stage('Smoke')    { steps { sh 'curl -sf http://app.example.com/actuator/health' } }
  }
  post { failure { echo 'notify the team here (Slack or email)' } }
}
```

## Small example

Add an old library with a known critical CVE to the pom and push: the Deps stage fails with the CVE id and the fixed version.

## Hands-on: more code and commands

```bash
trivy image --severity HIGH,CRITICAL example/webapp:1.0
trivy fs --scanners vuln,secret,misconfig .
gitleaks detect --source . -v
kubectl rollout undo deployment/webapp      # if the smoke test fails
```

Extras worth adding: signing images (cosign), an SBOM (`trivy image --format cyclonedx`), OWASP ZAP baseline scan against the deployed URL, and Kubernetes policies that block images from unknown registries.

## Real project use

This is close to what many companies run, often with GitHub Actions or GitLab CI instead of Jenkins and Argo CD for the deploy step.

## Common mistakes

- Making every scan block from day one: start in report mode, fix the backlog, then enforce.
- Scanning only the code and not the base image.
- Credentials echoed in logs (always use withCredentials).

## Interview corner

<details><summary>What does DevSecOps mean in your pipeline?</summary>

Security checks are automated stages, not a separate team at the end: secret scanning, static analysis, dependency and image CVE scans with severity thresholds, least privilege credentials, and verified deploys with rollback.
</details>

<details><summary>A critical CVE is found in the base image. What do you do?</summary>

Rebuild on a patched base tag, re-run the scan, and redeploy. If no fix exists, assess whether the vulnerable package is reachable, document an exception with an expiry, or switch to a slimmer base image.
</details>

## Quick revision

- Secrets, build, Sonar gate, dependency scan, Nexus, image, Trivy, push, deploy, smoke.
- Fail on HIGH or CRITICAL, roll back on failed smoke test.
- Shift left: catch problems before production.
