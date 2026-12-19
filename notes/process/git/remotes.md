# Remotes: fetch, pull, push

> **Level:** Beginner · A remote is another copy of the repository (usually on GitHub/GitLab) named origin by default.

## In one line

A remote is another copy of the repository (usually on GitHub/GitLab) named origin by default.

## Real-life analogy

Think of Git like an unlimited Undo button plus parallel notebooks for your whole engineering team.

## Why it exists

- **Without it:** Without **Remotes: fetch, pull, push**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A remote is another copy of the repository (usually on GitHub/GitLab) named origin by default.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Sync**

1. **Teammate** → **GitHub (origin)** (`push Y`): A teammate pushes first.
2. **Your clone** → **GitHub (origin)** (`git push (X)`): Your main has X on top of B.
3. **GitHub (origin)** → **Your clone** (`rejected: non-fast-forward`): Origin has Y, which you don't have.
4. **GitHub (origin)** → **origin/main** (`git fetch → origin/main = Y`): Fetch downloads Y without touching your branch.
5. **origin/main** → **Your clone** (`git rebase origin/main → A-B-Y-X'`): Replay your commit on top (or merge).
6. **Your clone** → **GitHub (origin)** (`git push`): Now a fast-forward: accepted.

**Force push safely**

7. **Your clone** (`rebased own feature branch`): Rewritten history on your private branch needs a force push.
8. **Your clone** → **--force-with-lease** (`push --force-with-lease`): Git checks the remote still points where you last fetched.
9. **--force-with-lease** → **GitHub (origin)** (`unchanged → overwrite ok`): If someone had pushed meanwhile it would refuse, protecting their work.

## Small example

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

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Remote-tracking branches

```text
local main        → your commits
origin/main       → what origin had at your last fetch (read-only bookmark)
main tracks origin/main → "Your branch is ahead by 2, behind by 1"
```

### Why a push is rejected

```text
! [rejected] main -> main (non-fast-forward)
```
Someone pushed commits you don't have. Fetch, integrate (merge or rebase), test, push again. Never "fix" this by force-pushing a shared branch.

### Forks

```text
upstream (original repo) ← PR ← origin (your fork) ← push ← local clone
git remote add upstream https://github.com/org/project.git
git fetch upstream && git rebase upstream/main
```

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **Remotes: fetch, pull, push** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Remotes: fetch, pull, push** locally.
- Copying a snippet from the internet without checking how **Remotes: fetch, pull, push** behaves under real production load.

## Interview corner

<details><summary>git fetch vs git pull?</summary>
fetch only downloads and updates remote-tracking refs; pull also integrates them into your current branch.
</details>

<details><summary>Why use --force-with-lease?</summary>
It only overwrites the remote branch if it still points where you last saw it, so you don't destroy commits someone else pushed.
</details>

<details><summary>What is origin/main?</summary>
A local, read-only reference recording where main was on the remote at your last fetch.
</details>

## Quick revision

- **What it is:** A remote is another copy of the repository (usually on GitHub/GitLab) named origin by default.
- fetch downloads, pull integrates, push uploads.
- Rejected push → fetch, integrate, push.
- Force-push only your own branch, with --force-with-lease.
- Only on **your own** branch after a rebase/amend.
