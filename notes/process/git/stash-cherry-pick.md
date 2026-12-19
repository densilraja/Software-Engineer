# Stash, Cherry-pick & Bisect

> **Level:** Intermediate · Three tools that solve everyday problems: stash parks unfinished work, cherry-pick copies a specific commit onto another branch, bisect binary-searches history to find the…

## In one line

Three tools that solve everyday problems: stash parks unfinished work, cherry-pick copies a specific commit onto another branch, bisect binary-searches history to find the…

## Real-life analogy

Think of Git like an unlimited Undo button plus parallel notebooks for your whole engineering team.

## Why it exists

- **Without it:** Without **Stash, Cherry-pick & Bisect**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Three tools that solve everyday problems: stash parks unfinished work, cherry-pick copies a specific commit onto another branch, bisect binary-searches history to find the…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Stash**

1. **Working dir** → **Stash** (`git stash push`): Unfinished changes are saved; the working directory is clean.
2. **Working dir** → **hotfix commit** (`switch main, fix bug, commit`): Urgent work done on a clean tree.
3. **Stash** → **Working dir** (`git stash pop`): Back to where you were.

**Bisect**

4. **HEAD** → **v2.6.0** (`bisect start: bad=HEAD good=v2.6.0`): 512 commits in between.
5. **midpoint** → **HEAD** (`test midpoint → bad`): The bug is in the older half.
6. **midpoint** → **v2.6.0** (`next midpoint → good`): Narrowing down each step.
7. **midpoint** (`first bad commit: 4c1e2a9 (9 steps)`): Log2(512) = 9 tests instead of 512.

**Cherry-pick**

8. **release/2.8** → **hotfix commit** (`git cherry-pick -x 7d3e10`): Copy just the fix onto the release branch.
9. **release/2.8** (`new commit, same change`): Customers on 2.8 get the fix without unreleased features.

## Small example

```bash
git stash push -m "wip: upi form"   # save tracked changes, clean working dir
git stash -u                        # include untracked files
git stash list                      # stash@{0}: On feature/upi: wip: upi form
git stash pop                       # re-apply and drop (apply = keep in list)
git stash show -p stash@{1}
git stash branch fix-from-stash     # new branch from a stash
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Cherry-pick

```bash
git switch release/2.8
git cherry-pick 7d3e10              # copy one commit (new hash on this branch)
git cherry-pick A..B                # range (exclusive of A)
git cherry-pick -x 7d3e10           # record "(cherry picked from …)" in message
```
Use cases: backport a fix to a release branch, rescue a commit made on the wrong branch. Overuse creates duplicate commits and confusing history; prefer merging when possible.

### Bisect

```bash
git bisect start
git bisect bad                      # current commit has the bug
git bisect good v2.6.0              # this tag was fine
# Git checks out the midpoint; test it, then:
git bisect good    # or: git bisect bad
# … repeat ~log2(N) times …
# "4c1e2a9 is the first bad commit"
git bisect reset
```
Automate: `git bisect run ./mvnw -q test -Dtest=PriceServiceTest`. 1,000 commits need only ~10 steps.

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **Stash, Cherry-pick & Bisect** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Stash, Cherry-pick & Bisect** locally.
- Copying a snippet from the internet without checking how **Stash, Cherry-pick & Bisect** behaves under real production load.

## Interview corner

<details><summary>When would you cherry-pick?</summary>
To apply a specific fix to another branch (e.g. a release branch) without merging everything else.
</details>

<details><summary>How does git bisect work?</summary>
It binary-searches between a known good and a known bad commit, asking you (or a script) to mark each midpoint until it finds the first bad commit.
</details>

<details><summary>stash pop vs apply?</summary>
pop applies the stash and removes it from the list; apply keeps it in the list.
</details>

## Quick revision

- **What it is:** Three tools that solve everyday problems: stash parks unfinished work, cherry-pick copies a specific commit onto another branch, bisect binary-searches history to find the…
- stash: park work; cherry-pick: copy a commit; bisect: find the bad commit.
- Automate bisect with a test command.
- Use cherry-pick sparingly.
- **Watch out:** Skipping the basics of Stash, Cherry-pick & Bisect and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Command | Use |
|---|---|
| `git blame -L 40,60 file` | Who last changed these lines and in which commit |
| `git log -S "applyDiscount"` | Commits that added/removed a string (pickaxe) |
| `git show <sha>` | Inspect a commit |
| `git worktree add` | Work on two branches at once |
| `git commit -p` / `git add -p` | Stage hunks selectively |

</details>
