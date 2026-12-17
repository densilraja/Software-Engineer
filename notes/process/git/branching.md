# Branches & HEAD

> A **branch** is a lightweight movable pointer to a commit. Creating one costs a few bytes. **HEAD** tells Git which branch you're on; new commits move that branch forward.

## Everyday commands
```bash
git branch                       # list
git switch -c feature/upi        # create + switch (older: git checkout -b)
git switch main                  # switch back
git branch -d feature/upi        # delete merged branch (-D to force)
git branch -m old new            # rename
git log --oneline --graph --all  # see where branches point
```

## What happens on commit
```text
before:  main → C   HEAD → main
commit:  D's parent = C;  main → D   (HEAD still → main)
```
Only the branch HEAD points to moves.

## Detached HEAD
`git switch --detach v1.2.0` or `git checkout <sha>` puts HEAD directly on a commit. New commits there belong to no branch and can be lost when you switch away; create a branch to keep them (`git switch -c fix-from-old`). `git reflog` can recover them.

## Branch naming conventions
`feature/PAY-123-upi`, `bugfix/…`, `hotfix/…`, `release/2.8`, `chore/…`. Short-lived branches merge back quickly to avoid drift.

## Switching safely
Uncommitted changes travel with you if they don't conflict; otherwise commit, stash, or use **worktrees**:
```bash
git worktree add ../hotfix main   # second working directory for another branch
```

## Interview questions
<details><summary>Why are Git branches cheap?</summary>A branch is just a reference file containing a commit hash; no files are copied.</details>
<details><summary>What is a detached HEAD?</summary>HEAD points directly to a commit instead of a branch; commits made there aren't on any branch until you create one.</details>

## Quick recap
- Branch = pointer; HEAD = current branch.
- Commits move the current branch only.
- Use short-lived, well-named branches.
