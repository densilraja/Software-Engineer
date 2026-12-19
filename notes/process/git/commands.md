# Git Commands Cheat Sheet

> **Level:** Beginner · The Git commands you'll actually use, grouped by task, with the flags that matter.

## In one line

The Git commands you'll actually use, grouped by task, with the flags that matter.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Git Commands Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** The Git commands you'll actually use, grouped by task, with the flags that matter.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Save & share**

1. **Working tree** → **Staging area** (`git add`): Choose what goes into the next commit.
2. **Staging area** → **Local repo** (`git commit -m`): A snapshot is saved locally with a message.
3. **Local repo** → **Remote** (`git push`): Share commits with others.
4. **Remote** → **Local repo** (`git fetch`): Download others' commits without touching your files.
5. **Local repo** → **Working tree** (`git pull (= fetch + rebase/merge)`): Bring them into your branch and files.

**Undo**

6. **Staging area** → **Working tree** (`git restore --staged`): Unstage, keep the edit.
7. **Local repo** → **Staging area** (`git reset --soft HEAD~1`): Undo the commit but keep changes staged (unpushed only).
8. **Local repo** → **Remote** (`git revert <sha> + push`): On shared branches, add an undo commit instead of rewriting history.
9. **Working tree** → **Stash** (`git stash`): Shelve unfinished work…
10. **Stash** → **Working tree** (`git stash pop`): …and bring it back later.

## Small example

```bash
git config --global user.name "Densil Raja"
git config --global user.email "you@users.noreply.github.com"
git config --global init.defaultBranch main
git config --global pull.rebase true          # rebase instead of merge on pull
git config --global core.editor "code --wait"
git config --list --show-origin
ssh-keygen -t ed25519 -C "you@example.com"    # then add ~/.ssh/id_ed25519.pub to GitHub
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### .gitignore essentials (Java)

```
target/
*.class
.idea/
*.iml
.env
```

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **Git Commands Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Git Commands Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **Git Commands Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>git fetch vs git pull?</summary>
fetch downloads new commits and updates remote-tracking branches without touching your work. pull = fetch + merge (or rebase) into your current branch.
</details>

<details><summary>reset vs revert?</summary>
reset moves the branch pointer back (rewrites history, only for unpushed/private work). revert adds a new commit that undoes a previous one, which is safe on shared branches.
</details>

<details><summary>How do you recover a commit you reset away?</summary>
git reflog shows where HEAD has been; reset or branch from that entry.
</details>

## Quick revision

- **What it is:** The Git commands you'll actually use, grouped by task, with the flags that matter.
- **Watch out:** Skipping the basics of Git Commands Cheat Sheet and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `git add` and finishes at `git stash pop`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Git Commands Cheat Sheet** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
git init
git clone git@github.com:acme/orders.git
git clone --depth 1 https://github.com/acme/orders.git    # shallow (CI)
```

```bash
git status -sb
git add src/Main.java            # stage a file
git add -p                       # choose hunks to stage, one by one
git add .                        # stage everything
git commit -m "Add order validation"
git commit --amend --no-edit     # add staged changes to the last commit (before pushing)
git push -u origin feature/validation
git pull                         # fetch + rebase (with pull.rebase=true)
git fetch --all --prune
```

```bash
git branch                       # local
git branch -a                    # with remotes
git switch -c feature/payments   # create + switch (git checkout -b)
git switch main
git branch -d feature/payments   # delete merged branch
git branch -D feature/payments   # force delete
git push origin --delete feature/payments
git branch -m old-name new-name
```

```bash
git merge feature/payments              # merge into current branch
git merge --no-ff feature/payments      # always create a merge commit
git merge --squash feature/payments     # squash into one staged change
git rebase main                         # replay my commits on top of main
git rebase -i HEAD~3                    # squash/reword last 3 (interactive)
git rebase --continue | --abort
git cherry-pick a1b2c3d                 # copy one commit here
```

```bash
git log --oneline --graph --decorate --all
git log -p src/Order.java               # changes to a file
git log --author="Asha" --since="2 weeks ago"
git show a1b2c3d
git diff                                # unstaged
git diff --staged                       # staged
git diff main..feature/payments
git blame -L 40,60 src/Order.java
git grep "TODO"
git bisect start; git bisect bad; git bisect good v1.3.0   # binary-search the bad commit
```

```bash
git restore src/Order.java              # discard local changes to a file
git restore --staged src/Order.java     # unstage
git reset --soft HEAD~1                 # undo commit, keep changes staged
git reset --mixed HEAD~1                # undo commit, keep changes unstaged (default)
git reset --hard HEAD~1                 # undo commit AND changes (dangerous)
git revert a1b2c3d                      # new commit that undoes a1b2c3d (safe on shared branches)
git reflog                              # find "lost" commits, then: git reset --hard HEAD@{2}
git clean -fdn                          # preview deleting untracked files (-fd to do it)
```

```bash
git stash push -m "wip payments"
git stash list
git stash pop                 # apply + drop
git stash apply stash@{1}     # apply, keep
git stash drop stash@{1}
```

```bash
git tag -a v1.5.0 -m "Release 1.5.0"
git push origin v1.5.0          # or --tags
git tag -d v1.5.0 && git push origin :refs/tags/v1.5.0
```

```bash
git remote -v
git remote add upstream https://github.com/original/orders.git
git fetch upstream && git rebase upstream/main     # sync a fork
git remote set-url origin git@github.com:acme/orders.git
git push --force-with-lease     # safer force push (only if remote is what you last saw)
```
