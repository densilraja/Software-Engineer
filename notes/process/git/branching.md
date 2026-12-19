# Branches & HEAD

> **Level:** Beginner · A branch is a lightweight movable pointer to a commit.

## In one line

A branch is a lightweight movable pointer to a commit.

## Real-life analogy

A Git branch is like taking a photocopy of an assignment to try a new answer. If it works, you merge it back; if not, you tear up the copy.

## Why it exists

- **Without it:** Without **Branches & HEAD**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A branch is a lightweight movable pointer to a commit.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Branch & commit**

1. **main** → **C** (`main → C`): HEAD → main → C.
2. **feature/upi** → **C** (`git switch -c feature/upi`): A new pointer at the same commit; nothing copied.
3. **HEAD** → **feature/upi** (`HEAD → feature/upi`): HEAD now names the feature branch.
4. **E** → **C** (`commit E (parent C)`): A new commit…
5. **feature/upi** → **E** (`feature/upi → E`): …and only the current branch moves.
6. **D** → **C** (`teammate commits D on main`): History diverges: C has two children.
7. **main** → **D** (`main → D`): Two independent lines of work.

**Detached HEAD**

8. **HEAD** → **B** (`git checkout B`): HEAD points at a commit, not a branch.
9. **HEAD** (`commit X here → no branch`): Switching away leaves X unreachable (reflog can still find it).
10. **HEAD** → **B** (`git switch -c experiment`): Create a branch to keep work done in detached HEAD.

## Small example

```bash
git branch                       # list
git switch -c feature/upi        # create + switch (older: git checkout -b)
git switch main                  # switch back
git branch -d feature/upi        # delete merged branch (-D to force)
git branch -m old new            # rename
git log --oneline --graph --all  # see where branches point
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### What happens on commit

```text
before:  main → C   HEAD → main
commit:  D's parent = C;  main → D   (HEAD still → main)
```
Only the branch HEAD points to moves.

### Switching safely

Uncommitted changes travel with you if they don't conflict; otherwise commit, stash, or use **worktrees**:
```bash
git worktree add ../hotfix main   # second working directory for another branch
```

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **Branches & HEAD** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Branches & HEAD** locally.
- Copying a snippet from the internet without checking how **Branches & HEAD** behaves under real production load.

## Interview corner

<details><summary>Why are Git branches cheap?</summary>
A branch is just a reference file containing a commit hash; no files are copied.
</details>

<details><summary>What is a detached HEAD?</summary>
HEAD points directly to a commit instead of a branch; commits made there aren't on any branch until you create one.
</details>

<details><summary>Explain Branches & HEAD in simple words.</summary>
A branch is a lightweight movable pointer to a commit. Think of it like this: A Git branch is like taking a photocopy of an assignment to try a new answer.
</details>

## Quick revision

- **What it is:** A branch is a lightweight movable pointer to a commit.
- Branch = pointer; HEAD = current branch.
- Commits move the current branch only.
- Use short-lived, well-named branches.
- **Watch out:** Skipping the basics of Branches & HEAD and jumping straight into advanced tuning before measuring.
