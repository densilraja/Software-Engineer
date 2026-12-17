# Merge vs Rebase

> Both integrate changes from one branch into another. **Merge** preserves history as it happened (possibly with a merge commit). **Rebase** replays your commits on top of another branch, producing a linear history with **new** commit hashes.

## Fast-forward merge
```text
main:     A─B─C
feature:        └─D─E
git switch main && git merge feature   →   main moves to E (no new commit)
```

## Three-way merge
```text
main:     A─B─C─F
               \
feature:        D─E
git merge feature → new merge commit M with parents F and E
A─B─C─F───M
     \   /
      D─E
```

## Rebase
```text
git switch feature && git rebase main
A─B─C─F─D'─E'      (D', E' are new commits: same changes, new parents, new hashes)
then: git switch main && git merge feature   → fast-forward
```

## Comparison
| | Merge | Rebase |
|---|---|---|
| History | True, branchy | Linear, clean |
| Commit hashes | Unchanged | Rewritten |
| Conflicts | Resolved once | Possibly per replayed commit |
| Safe on shared branches | ✓ | ✗ (rewrites history others have) |
| Bisect/log readability | Noisier | Easier |

## Golden rule
**Never rebase commits that others have already pulled** (public/shared branches). Rebase your local/private feature branch to update it; force-push only your own branch with `--force-with-lease`.

## Interactive rebase
```bash
git rebase -i HEAD~4     # pick / reword / squash / fixup / drop / reorder
git commit --fixup <sha> && git rebase -i --autosquash main
```
Clean up "wip" commits before opening a PR.

## Squash merge
Platforms offer "squash and merge": all PR commits become one commit on main; simple history, loses individual commits.

## Interview questions
<details><summary>When would you rebase instead of merge?</summary>To update a private feature branch with the latest main or tidy commits before review, keeping history linear.</details>
<details><summary>Why is rebasing a shared branch dangerous?</summary>It rewrites commit hashes; others' copies diverge, causing duplicate commits and painful conflicts.</details>
<details><summary>What is a fast-forward merge?</summary>When the target branch has no new commits, Git just moves its pointer forward to the other branch's tip.</details>

## Quick recap
- Merge keeps true history; rebase makes it linear with new hashes.
- Never rebase what others have pulled.
- Use interactive rebase to tidy, `--force-with-lease` for your own branch.
