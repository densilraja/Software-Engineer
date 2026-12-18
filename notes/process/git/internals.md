# How Git Works Inside

> **Level:** Intermediate · Git is a content-addressed object database plus a few references.

## In one line

Git is a content-addressed object database plus a few references.

## Real-life analogy

Think of Git like an unlimited Undo button plus parallel notebooks for your whole engineering team.

## Why it exists

- **Without it:** Without **How Git Works Inside**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Git is a content-addressed object database plus a few references.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Working directory** → **blob 3b18e5** (`git add README.md`): Git hashes the content and stores a blob object.
2. **Working directory** → **Staging area** (`index records path → 3b18e5`): The staging area now describes the next snapshot.
3. **Staging area** → **tree 4b825d** (`git commit: write tree`): The index becomes tree objects (directories).
4. **tree 4b825d** → **commit a1f9c2** (`commit object`): Points to the root tree…
5. **commit a1f9c2** → **commit 9fceb0** (`parent 9fceb0`): …and to its parent commit, forming the history DAG.
6. **main → a1f9c2** → **commit a1f9c2** (`branch moves`): Updating a branch is just writing a new hash into a file.

## Small example

```bash
git status            # compare working dir, index, HEAD
git diff              # working dir vs index
git diff --staged     # index vs HEAD
git log --oneline --graph --all
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### The three areas

```text
Working directory  ──git add──>  Staging area (index)  ──git commit──>  Repository (.git)
       ↑                                                                   │
       └──────────────── git restore / checkout ◄──────────────────────────┘
```

### Object types

| Object | Contains |
|---|---|
| **blob** | File content (no name) |
| **tree** | Directory: names → blob/tree hashes + modes |
| **commit** | Root tree hash, parent commit(s), author, committer, message |
| tag (annotated) | Points to a commit with message/signature |

```bash
echo "hello" | git hash-object --stdin        # ce013625030ba8dba906f756967f9e9ca394464a
git cat-file -p HEAD                           # tree 4b825d… parent 9fceb0… author …
git cat-file -p HEAD^{tree}                    # 100644 blob 3b18e5…  README.md
```
Same content → same hash → stored once. Changing any byte changes the hash all the way up to the commit: history is tamper-evident.

### Commits form a DAG

```text
A ← B ← C ← D   (each commit points to its parent)
         ↖
           E ← F
```

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **How Git Works Inside** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **How Git Works Inside** locally.
- Copying a snippet from the internet without checking how **How Git Works Inside** behaves under real production load.

## Interview corner

<details><summary>What is a commit in Git?</summary>
An object storing a snapshot (root tree), parent pointer(s), author/committer and message, identified by its hash.
</details>

<details><summary>What is the staging area for?</summary>
To compose exactly what goes into the next commit, including parts of files (git add -p).
</details>

<details><summary>What is a branch internally?</summary>
A movable pointer: a small file holding the hash of the latest commit on that line of work.
</details>

## Quick revision

- **What it is:** Git is a content-addressed object database plus a few references.
- Blobs, trees, commits: content-addressed objects.
- Branches and HEAD are just pointers.
- Working dir → index → repository.
- **Branch** = a file containing one commit hash (`.git/refs/heads/main`).

<details><summary>Quick comparison table (extra reference)</summary>

| Object | Contains |
|---|---|
| **blob** | File content (no name) |
| **tree** | Directory: names → blob/tree hashes + modes |
| **commit** | Root tree hash, parent commit(s), author, committer, message |
| tag (annotated) | Points to a commit with message/signature |

</details>
