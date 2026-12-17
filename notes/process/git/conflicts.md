# Resolving Conflicts

> A **merge conflict** happens when two branches change the **same lines** of a file (or one edits while the other deletes) and Git can't decide which version wins. Git stops, marks the file, and lets you choose.

## What it looks like
```text
$ git merge feature/discount
Auto-merging src/PriceService.java
CONFLICT (content): Merge conflict in src/PriceService.java
Automatic merge failed; fix conflicts and then commit the result.
```
```java
<<<<<<< HEAD
    return price.multiply(new BigDecimal("0.90"));   // main: 10% off
=======
    return price.multiply(new BigDecimal("0.85"));   // feature: 15% off
>>>>>>> feature/discount
```

## Resolving
```bash
git status                       # lists "both modified" files
# edit the file: keep one side, combine both, or write something new; remove markers
git add src/PriceService.java
git commit                       # merge: complete the merge commit
# during rebase instead:  git rebase --continue   (or --abort to go back)
```
Helpers: `git mergetool`, IDE three-way merge views, `git checkout --ours/--theirs <file>` to take one side wholesale, `git diff --merge`.

## Kinds of conflicts
| Kind | Example |
|---|---|
| Content | Same lines edited differently |
| Modify/delete | One side edits a file the other deleted |
| Rename | Both rename the same file differently |
| Binary | Images/jars: must pick one version |
| Semantic (no Git conflict!) | Both merge cleanly but the code no longer compiles/works: tests catch it |

## Preventing pain
- Integrate often: small PRs, short-lived branches, rebase/merge main daily.
- Agree on formatting (auto-formatters) so whitespace doesn't conflict.
- Split large files; avoid mass reformat commits mixed with logic.
- `git rerere` remembers resolutions for repeated conflicts.
- Always run tests after resolving.

## Interview questions
<details><summary>Why do merge conflicts happen?</summary>Both branches changed the same region of a file relative to their common ancestor, so Git can't merge automatically.</details>
<details><summary>How do you abort a bad merge or rebase?</summary>`git merge --abort` or `git rebase --abort` restores the state before it started.</details>
<details><summary>What is a semantic conflict?</summary>Changes that merge without textual conflict but break behaviour together, like renaming a method while another branch adds a call to the old name.</details>

## Quick recap
- Same lines changed on both sides → conflict markers.
- Edit, `git add`, then commit or `rebase --continue`.
- Integrate often and test after resolving.
