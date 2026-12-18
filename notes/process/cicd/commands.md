# CI/CD Commands & Config

> Pipelines are code. Here are ready-to-use GitHub Actions and Jenkins pipelines for a Spring Boot service, plus the CLI commands to run, debug and promote them.

## GitHub Actions: build, test, image, deploy
```yaml
# .github/workflows/ci-cd.yml
name: ci-cd
on:
  push: { branches: [main] }
  pull_request:
permissions: { contents: read, packages: write, id-token: write }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 21, cache: maven }
      - run: ./mvnw -B verify                         # unit + integration tests, JaCoCo
      - uses: docker/login-action@v3
        if: github.ref == 'refs/heads/main'
        with: { registry: ghcr.io, username: "${{ github.actor }}", password: "${{ secrets.GITHUB_TOKEN }}" }
      - uses: docker/build-push-action@v6
        if: github.ref == 'refs/heads/main'
        with: { push: true, tags: "ghcr.io/${{ github.repository }}:${{ github.sha }}" }
  deploy-staging:
    needs: build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: staging                               # protection rules / secrets per environment
    steps:
      - uses: aws-actions/configure-aws-credentials@v4
        with: { role-to-assume: "${{ vars.DEPLOY_ROLE_ARN }}", aws-region: ap-south-1 }
      - run: aws ecs update-service --cluster shop --service orders --force-new-deployment
```

## gh CLI for Actions
```bash
gh workflow list
gh workflow run ci-cd.yml --ref main
gh run list --workflow ci-cd.yml --limit 5
gh run watch
gh run view <run-id> --log-failed
gh run rerun <run-id> --failed
gh run download <run-id> -n test-reports
gh secret set SONAR_TOKEN          gh variable set DEPLOY_ROLE_ARN --body arn:aws:iam::123:role/deploy
act -j build                        # run a job locally in Docker (nektos/act)
```

## Jenkins: declarative pipeline
```groovy
// Jenkinsfile
pipeline {
  agent { docker { image 'maven:3.9-eclipse-temurin-21' } }
  options { timeout(time: 30, unit: 'MINUTES'); buildDiscarder(logRotator(numToKeepStr: '20')) }
  environment { IMAGE = "ghcr.io/acme/orders:${env.GIT_COMMIT}" }
  stages {
    stage('Build & Test') {
      steps { sh 'mvn -B verify' }
      post { always { junit 'target/surefire-reports/*.xml' } }
    }
    stage('Quality Gate') {
      steps { withSonarQubeEnv('sonar') { sh 'mvn -B sonar:sonar' } }
    }
    stage('Image') {
      when { branch 'main' }
      steps { sh 'docker build -t $IMAGE . && docker push $IMAGE' }
    }
    stage('Deploy prod') {
      when { branch 'main' }
      input { message 'Deploy to production?' }
      steps { sh 'helm upgrade --install orders charts/orders --set image.tag=$GIT_COMMIT --atomic' }
    }
  }
  post { failure { echo 'notify Slack here' } }
}
```
```bash
java -jar jenkins-cli.jar -s https://jenkins.acme.internal -auth @token list-jobs
java -jar jenkins-cli.jar -s … build orders/main -f -v          # trigger and follow
curl -X POST -u user:token https://jenkins.acme.internal/job/orders/job/main/build
```

## GitOps (Argo CD)
```bash
argocd login argocd.acme.internal --sso
argocd app list
argocd app get orders-prod
argocd app diff orders-prod
argocd app sync orders-prod
argocd app history orders-prod
argocd app rollback orders-prod 12
# typical CI step: bump the image tag in the GitOps repo
yq -i '.image.tag = "'$GIT_SHA'"' envs/prod/orders/values.yaml && git commit -am "orders $GIT_SHA" && git push
```

## Interview questions
<details><summary>How do you keep cloud credentials out of CI?</summary>Use OIDC federation (e.g. GitHub → AWS AssumeRoleWithWebIdentity) for short-lived credentials, scoped per environment, instead of stored access keys.</details>

## Quick recap
Pipelines as code (workflow YAML / Jenkinsfile): build → test → quality gate → image → deploy with approvals; gh run / jenkins-cli / argocd CLIs to operate them.
