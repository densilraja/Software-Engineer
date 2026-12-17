# Remotes: fetch, pull, push

> A **remote** is another copy of the repository (usually on GitHub/GitLab) named `origin` by default. Git synchronises by exchanging commits: **fetch** downloads, **pull** = fetch + integrate, **push** uploads.

## Commands
```bash
git clone https://github.com/densilraja/Software-Engineer.git
git remote -v                         # list remotes
git fetch origin                      # download new commits, update origin/* refs only
git pull                              # fetch + merge (or rebase) into current branch
git pull --rebase                     # replay your local commits on top
git push -u origin feature/upi        # first push, set upstream
git push                              # later pushes
git push origin --delete feature/upi  # delete remote branch
```

## Remote-tracking branches
```text
local main        → your commits
origin/main       → what origin had at your last fetch (read-only bookmark)
main tracks origin/main → "Your branch is ahead by 2, behind by 1"
```

## Why a push is rejected
```text
! [rejected] main -> main (non-fast-forward)
```
Someone pushed commits you don't have. Fetch, integrate (merge or rebase), test, push again. Never "fix" this by force-pushing a shared branch.

## Force push safely
- Only on **your own** branch after a rebase/amend.
- Use `git push --force-with-lease`: refuses if the remote moved since your last fetch (protects teammates' work). Plain `--force` overwrites blindly.
- Protect `main` in branch settings to forbid force pushes.

## Forks
```text
upstream (original repo) ← PR ← origin (your fork) ← push ← local clone
git remote add upstream https://github.com/org/project.git
git fetch upstream && git rebase upstream/main
```

## Authentication
HTTPS with personal access tokens or credential managers, or SSH keys (`git@github.com:…`). Never put tokens in remote URLs or commit them.

## Interview questions
<details><summary>git fetch vs git pull?</summary>fetch only downloads and updates remote-tracking refs; pull also integrates them into your current branch.</details>
<details><summary>Why use --force-with-lease?</summary>It only overwrites the remote branch if it still points where you last saw it, so you don't destroy commits someone else pushed.</details>
<details><summary>What is origin/main?</summary>A local, read-only reference recording where main was on the remote at your last fetch.</details>

## Quick recap
- fetch downloads, pull integrates, push uploads.
- Rejected push → fetch, integrate, push.
- Force-push only your own branch, with --force-with-lease.
