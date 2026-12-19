# GitHub & GitHub CLI

> **Level:** Beginner · Git is the tool; GitHub hosts repositories and adds collaboration: forks, pull requests, reviews, issues, releases, Actions (CI/CD) and security features.

## In one line

Git is the tool; GitHub hosts repositories and adds collaboration: forks, pull requests, reviews, issues, releases, Actions (CI/CD) and security features.

## Real-life analogy

Think of Git like an unlimited Undo button plus parallel notebooks for your whole engineering team.

## Why it exists

- **Without it:** Without **GitHub & GitHub CLI**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Git is the tool; GitHub hosts repositories and adds collaboration: forks, pull requests, reviews, issues, releases, Actions (CI/CD) and security features.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **You** → **Your fork / branch** (`gh repo fork --clone; git push -u`): Work on a branch (in a fork if you can't push upstream).
2. **You** → **Pull request #57** (`gh pr create --reviewer asha`): Open a PR describing the change.
3. **Pull request #57** → **GitHub Actions** (`checks run`): Required status checks: build, tests, CodeQL.
4. **GitHub Actions** → **Pull request #57** (`✓ all green`): ✓ all green
5. **Reviewer** → **Pull request #57** (`gh pr review --approve`): Branch protection requires an approval.
6. **Pull request #57** → **main** (`gh pr merge --squash --delete-branch`): One clean commit lands on main; issue #42 auto-closes.
7. **main** → **Release v1.5.0** (`gh release create v1.5.0 --generate-notes`): Tag + release notes + attached artifacts.

## Small example

```bash
gh workflow list
gh workflow run deploy.yml -f environment=staging
gh run list --workflow ci.yml
gh run watch                       # live logs of the latest run
gh run view 123456 --log-failed
gh run rerun 123456 --failed
gh secret set DB_PASSWORD --env staging     # reads value from stdin/prompt
gh variable set AWS_REGION --body ap-south-1
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Install & log in

```bash
gh auth login              # browser or token; choose SSH or HTTPS
gh auth status
```

### Repositories

```bash
gh repo create acme/orders --private --clone --add-readme
gh repo clone acme/orders
gh repo fork original/orders --clone        # fork + clone + adds upstream remote
gh repo view --web
gh repo edit --visibility public --accept-visibility-change-consequences
```

### Pull request workflow

```bash
git switch -c feature/payments
# …commit work…
git push -u origin feature/payments
gh pr create --base main --title "Add payments" --body "Closes #42" --reviewer asha --draft
gh pr list
gh pr status
gh pr checkout 57                  # check out someone's PR locally
gh pr diff 57
gh pr review 57 --approve          # or --request-changes -b "Please add tests"
gh pr checks 57 --watch            # CI status
gh pr ready 57                     # draft → ready
gh pr merge 57 --squash --delete-branch
```
PR good practice: small PRs, a clear description, link the issue (`Closes #42` auto-closes it), green CI, at least one approval.

### Issues & projects

```bash
gh issue create --title "Payment timeout" --label bug --assignee @me
gh issue list --label bug --state open
gh issue view 42 --comments
gh issue close 42 --comment "Fixed in #57"
```

### Releases

```bash
git tag -a v1.5.0 -m "1.5.0" && git push origin v1.5.0
gh release create v1.5.0 target/orders-1.5.0.jar --generate-notes
gh release list
gh release download v1.5.0
```

### Actions (CI/CD)

Minimal workflow:
```yaml
# .github/workflows/ci.yml
name: ci
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 21, cache: maven }
      - run: ./mvnw -B verify
```

### API

```bash
gh api repos/acme/orders/pulls --jq '.[].title'
gh api -X POST repos/acme/orders/issues -f title="From API" -f body="Created with gh api"
```

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **GitHub & GitHub CLI** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **GitHub & GitHub CLI** locally.
- Copying a snippet from the internet without checking how **GitHub & GitHub CLI** behaves under real production load.

## Interview corner

<details><summary>Fork vs branch?</summary>
A branch lives in the same repository; a fork is your own copy of someone else's repository, used when you can't push to the original. You open a PR from your fork's branch to the upstream repo.
</details>

<details><summary>How do you protect main?</summary>
Branch protection rules or rulesets: require pull requests with reviews, required status checks, up-to-date branches, and disallow force pushes and deletions.
</details>

<details><summary>Explain GitHub & GitHub CLI in simple words.</summary>
Git is the tool; GitHub hosts repositories and adds collaboration: forks, pull requests, reviews, issues, releases, Actions (CI/CD) and security features. Think of it like this: Think of Git like an unlimited Undo button plus parallel notebooks for your whole engineering team.
</details>

## Quick revision

- **What it is:** Git is the tool; GitHub hosts repositories and adds collaboration: forks, pull requests, reviews, issues, releases, Actions (CI/CD) and security features.
- **Branch protection / rulesets** on `main`: require PR, approvals, passing checks, linear history; block force pushes.
- **CODEOWNERS** file: auto-request reviews from owners of paths.
- **Dependabot** (`.github/dependabot.yml`) for dependency updates; **secret scanning** and **code scanning (CodeQL)**.
- **Pages**: Settings → Pages → Source: GitHub Actions (how this study site is deployed).
