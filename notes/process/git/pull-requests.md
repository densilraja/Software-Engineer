# Pull Requests & Hooks

> **Level:** Intermediate · A pull request (merge request on GitLab) proposes merging a branch, with discussion, review and automated checks.

## In one line

A pull request (merge request on GitLab) proposes merging a branch, with discussion, review and automated checks.

## Real-life analogy

Think of Git like an unlimited Undo button plus parallel notebooks for your whole engineering team.

## Why it exists

- **Without it:** Without **Pull Requests & Hooks**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A pull request (merge request on GitLab) proposes merging a branch, with discussion, review and automated checks.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **git commit** → **pre-commit hook** (`commit with an AWS key`): The hook runs before the commit is created.
2. **pre-commit hook** → **git commit** (`gitleaks: secret found`): Commit blocked locally; the secret never enters history.
3. **git commit** → **Pull request** (`fixed → push → open PR`): Description links the issue.
4. **Pull request** → **Status checks** (`run checks`): CI enforces the same rules (hooks can be skipped).
5. **Pull request** → **Branch protection** (`approved + checks green`): Protection rules satisfied.
6. **Branch protection** → **main** (`squash and merge`): One clean commit on main; issue #123 closes.
7. **main** → **Tag v2.9.0** (`git tag -a v2.9.0 && push`): The tag triggers a release pipeline that publishes artifacts and notes.

## Small example

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.21.2
    hooks: [ { id: gitleaks } ]
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Pull request lifecycle

```text
push branch → open PR (title, description, linked issue) → CI checks run
→ reviewers comment / request changes → author pushes fixes
→ approvals + green checks → merge (merge commit / squash / rebase) → delete branch
```
Draft PRs signal work in progress; `Closes #123` in the description auto-closes the issue.

### Tags and releases

```bash
git tag -a v2.9.0 -m "UPI checkout"   # annotated tag (author, date, message)
git push origin v2.9.0               # tags aren't pushed by default
git describe --tags                  # v2.9.0-3-g4c1e2a9
```
GitHub Releases attach notes and binaries to a tag; CI can trigger on tag pushes to build and publish.

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **Pull Requests & Hooks** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Pull Requests & Hooks** locally.
- Copying a snippet from the internet without checking how **Pull Requests & Hooks** behaves under real production load.

## Interview corner

<details><summary>Squash merge pros and cons?</summary>
Pros: one clean commit per feature, easy revert. Cons: loses individual commit history and authorship details within the PR.
</details>

<details><summary>Can Git hooks enforce policy?</summary>
Client-side hooks help developers but can be bypassed; enforce in CI and server-side branch protection.
</details>

<details><summary>Lightweight vs annotated tag?</summary>
Lightweight is just a name for a commit; annotated is a full object with tagger, date, message and optional signature, preferred for releases.
</details>

## Quick revision

- **What it is:** A pull request (merge request on GitLab) proposes merging a branch, with discussion, review and automated checks.
- PR = review + CI + protected merge.
- Hooks automate local checks; CI enforces.
- Annotated tags + releases mark versions.
- Require PR reviews (1–2 approvals, CODEOWNERS).

<details><summary>Quick comparison table (extra reference)</summary>

| Option | Result |
|---|---|
| Merge commit | Keeps all commits + merge commit |
| **Squash and merge** | One commit per PR on main (clean history) |
| Rebase and merge | Replays commits linearly |

</details>
