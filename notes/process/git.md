# Git

> **Level:** Beginner · understand what Git stores, use a clean branching workflow, choose between merge and rebase, and recover from mistakes without panic.

## In one line

understand what Git stores, use a clean branching workflow, choose between merge and rebase, and recover from mistakes without panic.

## Real-life analogy

Git is like Save Points in a video game—plus the ability to try a risky side-quest on a parallel branch without ruining your main save.

## Why it exists

- **Without it:** Without **Git**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** understand what Git stores, use a clean branching workflow, choose between merge and rebase, and recover from mistakes without panic.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **main** → **feature/login** (`git switch -c feature/login`): A branch is just a movable pointer to a commit, so creating one is instant.
2. **Working dir** (`edit files`): Changes start in the working directory.
3. **Working dir** → **Staging area** (`git add -p`): Stage exactly what belongs in the next commit.
4. **Staging area** → **Local repo** (`git commit -m`): A commit snapshot is stored: blobs (file contents) + tree (directory) + commit (author, message, parent pointer), all addressed by SHA hash.
5. **Local repo** → **origin (GitHub)** (`git push -u origin`): Upload the commits and branch to GitHub.
6. **origin (GitHub)** → **Pull request** (`open PR`): The pull request shows the diff against main and triggers CI.

## Small example

```bash
# Update a feature branch with latest main
git fetch origin
git rebase origin/main            # resolve conflicts → git add → git rebase --continue
git push --force-with-lease

# Clean up commits before a PR (local only)
git rebase -i HEAD~4               # squash / fixup / reword / drop
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **Git** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Git** locally.
- Copying a snippet from the internet without checking how **Git** behaves under real production load.

## Interview corner

<details><summary>git fetch vs git pull?</summary>
fetch only downloads remote commits and updates remote-tracking branches. pull = fetch + merge (or rebase) into your current branch.
</details>

<details><summary>reset vs revert?</summary>
reset moves the branch pointer back (rewrites history; for local work). revert creates a new commit that undoes a previous one (safe for shared branches).
</details>

<details><summary>What does a fast-forward merge mean?</summary>
The target branch has no new commits, so Git just moves its pointer forward to the feature branch tip, with no merge commit.
</details>

<details><summary>What's the danger of git push --force and what's safer?</summary>
It can overwrite teammates' commits on the remote. --force-with-lease refuses if the remote branch changed since you last fetched.
</details>

<details><summary>How do you recover a branch you deleted?</summary>
Find its last commit in git reflog (or the PR page) and run git branch name &lt;sha&gt;.
</details>

## Quick revision

- **What it is:** understand what Git stores, use a clean branching workflow, choose between merge and rebase, and recover from mistakes without panic.
- Git is a **content-addressed object store**. Objects are identified by their SHA hash:
- **Branches** are just files containing a commit hash (`.git/refs/heads/main`). **HEAD** points to the current branch.
- Each commit is a full **snapshot** (unchanged files are shared, not copied), not a diff.
- `.gitignore` for build output, IDE files and **secrets** (`.env`). If a secret was committed, rotate it: deleting the file doesn't remove it from history.

<details><summary>Quick comparison table (extra reference)</summary>

| Merge | Rebase |
|---|---|
| Creates a merge commit joining two histories | Replays your commits on top of another branch (new SHAs) |
| Preserves true history | Linear, cleaner history |
| Safe on shared branches | **Never rebase commits others have pulled** |
| Fast-forward when no divergence | Needs force push (`--force-with-lease`) if already pushed |

</details>
