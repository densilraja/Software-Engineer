# CI/CD Commands & Config

> **Level:** Beginner · Pipelines are code.

## In one line

Pipelines are code.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **CI/CD Commands & Config**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Pipelines are code.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **git push** → **GitHub Actions** (`on: push main`): The workflow triggers.
2. **GitHub Actions** → **./mvnw verify** (`build & test`): Build & test
3. **GitHub Actions** → **ghcr.io image** (`docker build-push`): Tag with the commit SHA.
4. **ghcr.io image** → **staging** (`deploy (OIDC role)`): Deploy (OIDC role)
5. **staging** → **production** (`environment approval`): A reviewer approves the production job.
6. **gh run watch** → **GitHub Actions** (`gh run watch / rerun --failed`): Follow or retry runs from the terminal.

## Small example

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

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### GitHub Actions: build, test, image, deploy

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

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- Skipping the basics of **CI/CD Commands & Config** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **CI/CD Commands & Config** locally.
- Copying a snippet from the internet without checking how **CI/CD Commands & Config** behaves under real production load.

## Interview corner

<details><summary>How do you keep cloud credentials out of CI?</summary>
Use OIDC federation (e.g. GitHub → AWS AssumeRoleWithWebIdentity) for short-lived credentials, scoped per environment, instead of stored access keys.
</details>

<details><summary>Explain CI/CD Commands & Config in simple words.</summary>
Pipelines are code. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

<details><summary>When would you use CI/CD Commands & Config in a real backend project?</summary>
Every time someone merges a PR on a production app, this builds, tests, and ships the new version without manual SSH uploads. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Pipelines are code.
- **Watch out:** Skipping the basics of CI/CD Commands & Config and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `on: push main` and finishes at `gh run watch / rerun --failed`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **CI/CD Commands & Config** once with a small snippet before moving to the next lesson.

## Full command reference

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
