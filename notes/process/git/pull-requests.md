# Pull Requests, Hooks, Tags & Releases

> A **pull request** (merge request on GitLab) proposes merging a branch, with discussion, review and automated checks. **Hooks** run scripts at Git events; **tags** mark release points.

## Pull request lifecycle
```text
push branch → open PR (title, description, linked issue) → CI checks run
→ reviewers comment / request changes → author pushes fixes
→ approvals + green checks → merge (merge commit / squash / rebase) → delete branch
```
Draft PRs signal work in progress; `Closes #123` in the description auto-closes the issue.

## Branch protection (GitHub)
- Require PR reviews (1–2 approvals, CODEOWNERS).
- Require status checks to pass and branch up to date.
- Disallow force pushes and deletions on `main`.
- Require signed commits / linear history (optional).

## Merge options
| Option | Result |
|---|---|
| Merge commit | Keeps all commits + merge commit |
| **Squash and merge** | One commit per PR on main (clean history) |
| Rebase and merge | Replays commits linearly |

## Git hooks
| Hook | Runs | Typical use |
|---|---|---|
| `pre-commit` | Before a commit is created | Format, lint, block secrets |
| `commit-msg` | After message written | Enforce Conventional Commits |
| `pre-push` | Before push | Run quick tests |
| server-side `pre-receive` | On the server | Policy enforcement |
Shared via tools: **pre-commit** framework, Husky (JS), Lefthook. Local hooks can be skipped (`--no-verify`), so CI must enforce the same rules.

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.21.2
    hooks: [ { id: gitleaks } ]
```

## Tags and releases
```bash
git tag -a v2.9.0 -m "UPI checkout"   # annotated tag (author, date, message)
git push origin v2.9.0               # tags aren't pushed by default
git describe --tags                  # v2.9.0-3-g4c1e2a9
```
GitHub Releases attach notes and binaries to a tag; CI can trigger on tag pushes to build and publish.

## .gitignore & large files
Ignore build output, IDE files, `.env`; use **Git LFS** for large binaries.

## Interview questions
<details><summary>Squash merge pros and cons?</summary>Pros: one clean commit per feature, easy revert. Cons: loses individual commit history and authorship details within the PR.</details>
<details><summary>Can Git hooks enforce policy?</summary>Client-side hooks help developers but can be bypassed; enforce in CI and server-side branch protection.</details>
<details><summary>Lightweight vs annotated tag?</summary>Lightweight is just a name for a commit; annotated is a full object with tagger, date, message and optional signature, preferred for releases.</details>

## Quick recap
- PR = review + CI + protected merge.
- Hooks automate local checks; CI enforces.
- Annotated tags + releases mark versions.
