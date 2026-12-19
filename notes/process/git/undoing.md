# Undoing Changes

> **Level:** Beginner · Git has different "undo" tools depending on where the mistake is (working dir, staging area, local commits, pushed commits).

## In one line

Git has different "undo" tools depending on where the mistake is (working dir, staging area, local commits, pushed commits).

## Real-life analogy

Think of a circuit breaker in your home fuse board. When the AC short-circuits, the switch flips off quickly to protect the rest of the house instead of sparking forever.

## Why it exists

- **Without it:** Without **Undoing Changes**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Git has different "undo" tools depending on where the mistake is (working dir, staging area, local commits, pushed commits).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Local: reset**

1. **main** → **C** (`main → C (not pushed)`): A local mistake.
2. **main** → **B** (`git reset --soft HEAD~1`): The branch pointer moves back; C's changes stay staged.
3. **C** (`C unreachable`): No branch points to it any more.
4. **reflog** → **C** (`git reflog finds C`): If you regret it: git switch -c rescue .

**Shared: revert**

5. **origin/main** → **C** (`C already pushed`): Teammates may have it.
6. **C⁻¹** → **C** (`git revert C`): A new commit with the inverse changes.
7. **main** → **C⁻¹** (`main → C⁻¹`): History only moves forward.
8. **C⁻¹** → **origin/main** (`normal push`): No force-push, nobody's history breaks.

## Small example

```bash
git reflog
# a1f9c2 HEAD@{0}: reset: moving to HEAD~3
# 7d3e10 HEAD@{1}: commit: add payment retries   ← the "lost" commit
git switch -c rescue 7d3e10
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### reset modes

```text
            moves branch   resets index   resets working dir
--soft          ✓              ✗                ✗
--mixed         ✓              ✓                ✗
--hard          ✓              ✓                ✓   (uncommitted work lost)
```

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **Undoing Changes** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Undoing Changes** locally.
- Copying a snippet from the internet without checking how **Undoing Changes** behaves under real production load.

## Interview corner

<details><summary>git reset vs git revert?</summary>
reset moves the branch back, rewriting history (local use); revert creates a new commit that undoes a previous one, safe for shared branches.
</details>

<details><summary>I ran git reset --hard by mistake. Can I recover?</summary>
Committed work, yes: find it in git reflog and create a branch at it. Uncommitted changes are generally lost.
</details>

<details><summary>What does git commit --amend do?</summary>
Replaces the last commit with a new one including staged changes and/or a new message; avoid on pushed commits.
</details>

## Quick revision

- **What it is:** Git has different "undo" tools depending on where the mistake is (working dir, staging area, local commits, pushed commits).
- restore for files, reset for local commits, revert for shared ones.
- --soft / --mixed / --hard differ in what they reset.
- reflog rescues lost commits; rotate leaked secrets first.
- **Watch out:** Skipping the basics of Undoing Changes and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Situation | Command |
|---|---|
| Discard unstaged edits in a file | `git restore file` |
| Unstage a file (keep edits) | `git restore --staged file` |
| Fix the last commit message / add a forgotten file | `git commit --amend` (only if not pushed) |
| Undo last commit, keep changes staged | `git reset --soft HEAD~1` |
| Undo last commit, keep changes unstaged | `git reset HEAD~1` (`--mixed`, default) |
| Throw away last commit and its changes | `git reset --hard HEAD~1` ⚠️ |
| Undo a commit that's already pushed/shared | `git revert <sha>` (new commit that inverts it) |
| Recover "lost" commits | `git reflog` → `git switch -c rescue <sha>` |
| Remove untracked files | `git clean -n` (preview) then `-fd` ⚠️ |

</details>
