# Stash, Cherry-pick & Bisect

> Three tools that solve everyday problems: **stash** parks unfinished work, **cherry-pick** copies a specific commit onto another branch, **bisect** binary-searches history to find the commit that introduced a bug.

## Stash
```bash
git stash push -m "wip: upi form"   # save tracked changes, clean working dir
git stash -u                        # include untracked files
git stash list                      # stash@{0}: On feature/upi: wip: upi form
git stash pop                       # re-apply and drop (apply = keep in list)
git stash show -p stash@{1}
git stash branch fix-from-stash     # new branch from a stash
```
Use case: urgent hotfix arrives while you're mid-change.

## Cherry-pick
```bash
git switch release/2.8
git cherry-pick 7d3e10              # copy one commit (new hash on this branch)
git cherry-pick A..B                # range (exclusive of A)
git cherry-pick -x 7d3e10           # record "(cherry picked from …)" in message
```
Use cases: backport a fix to a release branch, rescue a commit made on the wrong branch. Overuse creates duplicate commits and confusing history; prefer merging when possible.

## Bisect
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

## Other handy commands
| Command | Use |
|---|---|
| `git blame -L 40,60 file` | Who last changed these lines and in which commit |
| `git log -S "applyDiscount"` | Commits that added/removed a string (pickaxe) |
| `git show <sha>` | Inspect a commit |
| `git worktree add` | Work on two branches at once |
| `git commit -p` / `git add -p` | Stage hunks selectively |

## Interview questions
<details><summary>When would you cherry-pick?</summary>To apply a specific fix to another branch (e.g. a release branch) without merging everything else.</details>
<details><summary>How does git bisect work?</summary>It binary-searches between a known good and a known bad commit, asking you (or a script) to mark each midpoint until it finds the first bad commit.</details>
<details><summary>stash pop vs apply?</summary>pop applies the stash and removes it from the list; apply keeps it in the list.</details>

## Quick recap
- stash: park work; cherry-pick: copy a commit; bisect: find the bad commit.
- Automate bisect with a test command.
- Use cherry-pick sparingly.
