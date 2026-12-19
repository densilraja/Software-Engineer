# Merge vs Rebase

> **Level:** Beginner · Both integrate changes from one branch into another.

## In one line

Both integrate changes from one branch into another.

## Real-life analogy

Merge ties two roads together with a visible junction commit. Rebase picks up your side road and neatly lays it at the end of the main highway for a straight line.

## Why it exists

- **Without it:** Without **Merge vs Rebase**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Both integrate changes from one branch into another.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Merge**

1. **F** → **C** (`main moved on (F)`): Both branches have new commits since C.
2. **E** → **D** (`feature: D ← E`): Your feature work.
3. **M** → **F** (`parent 1: F`): Git merge feature creates M with two parents.
4. **M** → **E** (`parent 2: E`): History shows exactly what happened; no hashes change.

**Rebase**

5. **D** (`git rebase main`): Take D and E, replay them on top of F.
6. **D'** → **F** (`D' (parent F)`): Same change as D, new parent → new hash.
7. **E'** → **D'** (`E' (parent D')`): Conflicts, if any, are resolved per commit.
8. **E'** (`linear history`): Main can now fast-forward to E'.
9. **D** (`old D, E abandoned`): If teammates had D and E, their history now diverges: never rebase shared commits.

## Small example

```bash
git rebase -i HEAD~4     # pick / reword / squash / fixup / drop / reorder
git commit --fixup <sha> && git rebase -i --autosquash main
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### Fast-forward merge

```text
main:     A─B─C
feature:        └─D─E
git switch main && git merge feature   →   main moves to E (no new commit)
```

### Three-way merge

```text
main:     A─B─C─F
               \
feature:        D─E
git merge feature → new merge commit M with parents F and E
A─B─C─F───M
     \   /
      D─E
```

### Rebase

```text
git switch feature && git rebase main
A─B─C─F─D'─E'      (D', E' are new commits: same changes, new parents, new hashes)
then: git switch main && git merge feature   → fast-forward
```

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Never rebase what others have pulled.
- Skipping the basics of **Merge vs Rebase** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Merge vs Rebase** locally.

## Interview corner

<details><summary>When would you rebase instead of merge?</summary>
To update a private feature branch with the latest main or tidy commits before review, keeping history linear.
</details>

<details><summary>Why is rebasing a shared branch dangerous?</summary>
It rewrites commit hashes; others' copies diverge, causing duplicate commits and painful conflicts.
</details>

<details><summary>What is a fast-forward merge?</summary>
When the target branch has no new commits, Git just moves its pointer forward to the other branch's tip.
</details>

## Quick revision

- **What it is:** Both integrate changes from one branch into another.
- Merge keeps true history; rebase makes it linear with new hashes.
- Never rebase what others have pulled.
- Use interactive rebase to tidy, `--force-with-lease` for your own branch.
- **Watch out:** Never rebase what others have pulled.

<details><summary>Quick comparison table (extra reference)</summary>

| | Merge | Rebase |
|---|---|---|
| History | True, branchy | Linear, clean |
| Commit hashes | Unchanged | Rewritten |
| Conflicts | Resolved once | Possibly per replayed commit |
| Safe on shared branches | ✓ | ✗ (rewrites history others have) |
| Bisect/log readability | Noisier | Easier |

</details>
