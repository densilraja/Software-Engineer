# Resolving Conflicts

> **Level:** Beginner · A merge conflict happens when two branches change the same lines of a file (or one edits while the other deletes) and Git can't decide which version wins.

## In one line

A merge conflict happens when two branches change the same lines of a file (or one edits while the other deletes) and Git can't decide which version wins.

## Real-life analogy

Think of a circuit breaker in your home fuse board. When the AC short-circuits, the switch flips off quickly to protect the rest of the house instead of sparking forever.

## Why it exists

- **Without it:** Without **Resolving Conflicts**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A merge conflict happens when two branches change the same lines of a file (or one edits while the other deletes) and Git can't decide which version wins.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **main (ours)** → **Base** (`changed line 42`): Main changed the discount to 10%.
2. **feature (theirs)** → **Base** (`changed line 42`): Feature changed the same line to 15%.
3. **git merge** → **Base** (`compare both to base`): Git compares each side with the common ancestor.
4. **git merge** → **PriceService.java** (`CONFLICT: markers written`): Both sides changed the same lines: Git refuses to guess.
5. **PriceService.java** (`edit: agree on 0.85 for festival`): Talk to the other author if the right answer isn't obvious.
6. **PriceService.java** → **Merge commit** (`git add + git commit`): Run tests before pushing: semantic conflicts hide where Git saw none.

## Small example

```java
<<<<<<< HEAD
    return price.multiply(new BigDecimal("0.90"));   // main: 10% off
=======
    return price.multiply(new BigDecimal("0.85"));   // feature: 15% off
>>>>>>> feature/discount
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### What it looks like

```text
$ git merge feature/discount
Auto-merging src/PriceService.java
CONFLICT (content): Merge conflict in src/PriceService.java
Automatic merge failed; fix conflicts and then commit the result.
```

### Resolving

```bash
git status                       # lists "both modified" files
# edit the file: keep one side, combine both, or write something new; remove markers
git add src/PriceService.java
git commit                       # merge: complete the merge commit
# during rebase instead:  git rebase --continue   (or --abort to go back)
```
Helpers: `git mergetool`, IDE three-way merge views, `git checkout --ours/--theirs <file>` to take one side wholesale, `git diff --merge`.

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Split large files; avoid mass reformat commits mixed with logic.
- Skipping the basics of **Resolving Conflicts** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Resolving Conflicts** locally.

## Interview corner

<details><summary>Why do merge conflicts happen?</summary>
Both branches changed the same region of a file relative to their common ancestor, so Git can't merge automatically.
</details>

<details><summary>How do you abort a bad merge or rebase?</summary>
git merge --abort or git rebase --abort restores the state before it started.
</details>

<details><summary>What is a semantic conflict?</summary>
Changes that merge without textual conflict but break behaviour together, like renaming a method while another branch adds a call to the old name.
</details>

## Quick revision

- **What it is:** A merge conflict happens when two branches change the same lines of a file (or one edits while the other deletes) and Git can't decide which version wins.
- Same lines changed on both sides → conflict markers.
- Edit, `git add`, then commit or `rebase --continue`.
- Integrate often and test after resolving.
- Integrate often: small PRs, short-lived branches, rebase/merge main daily.

<details><summary>Quick comparison table (extra reference)</summary>

| Kind | Example |
|---|---|
| Content | Same lines edited differently |
| Modify/delete | One side edits a file the other deleted |
| Rename | Both rename the same file differently |
| Binary | Images/jars: must pick one version |
| Semantic (no Git conflict!) | Both merge cleanly but the code no longer compiles/works: tests catch it |

</details>
