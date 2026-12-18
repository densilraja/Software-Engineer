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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **You** → **Your fork / branch** (`gh repo fork --clone; git push -u`): Work on a branch (in a fork if you can't push upstream).
2. **You** → **Pull request #57** (`gh pr create --reviewer asha`): Open a PR describing the change.
3. **Pull request #57** → **GitHub Actions** (`checks run`): Required status checks: build, tests, CodeQL.
4. **GitHub Actions** → **Pull request #57** (`✓ all green`): ✓ all green
5. **Reviewer** → **Pull request #57** (`gh pr review --approve`): Branch protection requires an approval.
6. **Pull request #57** → **main** (`gh pr merge --squash --delete-branch`): One clean commit lands on main; issue #42 auto-closes.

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
