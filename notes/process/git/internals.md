# How Git Works Inside

> Git is a **content-addressed object database** plus a few **references**. Every file version, directory listing and commit is an object named by its SHA hash. Understanding this makes every command predictable.

## The three areas
```text
Working directory  ──git add──>  Staging area (index)  ──git commit──>  Repository (.git)
       ↑                                                                   │
       └──────────────── git restore / checkout ◄──────────────────────────┘
```

## Object types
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

## Commits form a DAG
```text
A ← B ← C ← D   (each commit points to its parent)
         ↖
           E ← F
```

## References
- **Branch** = a file containing one commit hash (`.git/refs/heads/main`).
- **HEAD** = which branch (or commit) you're on (`ref: refs/heads/main`).
- **Tags** = fixed names for commits.
- Remote-tracking refs: `origin/main`.

## Snapshots, not diffs
Each commit stores a full snapshot (tree); unchanged files reuse existing blobs. Packfiles compress similar objects with deltas for storage efficiency.

## Useful commands
```bash
git status            # compare working dir, index, HEAD
git diff              # working dir vs index
git diff --staged     # index vs HEAD
git log --oneline --graph --all
```

## Interview questions
<details><summary>What is a commit in Git?</summary>An object storing a snapshot (root tree), parent pointer(s), author/committer and message, identified by its hash.</details>
<details><summary>What is the staging area for?</summary>To compose exactly what goes into the next commit, including parts of files (git add -p).</details>
<details><summary>What is a branch internally?</summary>A movable pointer: a small file holding the hash of the latest commit on that line of work.</details>

## Quick recap
- Blobs, trees, commits: content-addressed objects.
- Branches and HEAD are just pointers.
- Working dir → index → repository.
