# Undoing Changes

> Git has different "undo" tools depending on **where** the mistake is (working dir, staging area, local commits, pushed commits). Pick the least destructive one, and remember the **reflog** can rescue almost anything committed.

## Cheat sheet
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

## reset modes
```text
            moves branch   resets index   resets working dir
--soft          ✓              ✗                ✗
--mixed         ✓              ✓                ✗
--hard          ✓              ✓                ✓   (uncommitted work lost)
```

## reset vs revert
| | reset | revert |
|---|---|---|
| How | Moves branch pointer back (rewrites history) | Adds a new commit undoing changes |
| Shared branches | ✗ dangerous | ✓ safe |
| Use | Local, unpushed mistakes | Public history, production rollback |
Reverting a merge: `git revert -m 1 <merge-sha>`.

## reflog
```bash
git reflog
# a1f9c2 HEAD@{0}: reset: moving to HEAD~3
# 7d3e10 HEAD@{1}: commit: add payment retries   ← the "lost" commit
git switch -c rescue 7d3e10
```
Reflog is local and kept ~90 days by default.

## Removing a secret pushed by mistake
Rotate the secret immediately (it's compromised), then rewrite history with `git filter-repo` / BFG and force-push in coordination with the team.

## Interview questions
<details><summary>git reset vs git revert?</summary>reset moves the branch back, rewriting history (local use); revert creates a new commit that undoes a previous one, safe for shared branches.</details>
<details><summary>I ran git reset --hard by mistake. Can I recover?</summary>Committed work, yes: find it in git reflog and create a branch at it. Uncommitted changes are generally lost.</details>
<details><summary>What does git commit --amend do?</summary>Replaces the last commit with a new one including staged changes and/or a new message; avoid on pushed commits.</details>

## Quick recap
- restore for files, reset for local commits, revert for shared ones.
- --soft / --mixed / --hard differ in what they reset.
- reflog rescues lost commits; rotate leaked secrets first.
