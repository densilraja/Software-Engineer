# Git

> **Goal:** understand what Git stores, use a clean branching workflow, choose between merge and rebase, and recover from mistakes without panic.

## 1. How Git stores data
- Git is a **content-addressed object store**. Objects are identified by their SHA hash:
  - **blob**: file contents
  - **tree**: a directory (names → blobs/trees)
  - **commit**: a tree snapshot + parent(s) + author + message
  - **tag**: a named pointer to a commit (annotated tags are objects)
- **Branches** are just files containing a commit hash (`.git/refs/heads/main`). **HEAD** points to the current branch.
- Each commit is a full **snapshot** (unchanged files are shared, not copied), not a diff.

### Three areas
```text
Working directory  --git add-->  Staging area (index)  --git commit-->  Local repository  --git push-->  Remote
                   <--git restore--                    <--git reset--                     <--git fetch/pull--
```

## 2. Everyday commands
```bash
git clone <url>
git switch -c feature/login        # create + switch branch (older: git checkout -b)
git status
git add -p                         # stage hunks interactively
git commit -m "feat(auth): add login endpoint"
git push -u origin feature/login
git fetch origin                   # download without changing your files
git pull --rebase                  # fetch + rebase your local commits on top
git log --oneline --graph --all
git diff                           # unstaged changes;  git diff --staged for staged
git stash push -m "wip" / git stash pop
git tag -a v1.2.0 -m "release"
```

## 3. Merge vs rebase
| Merge | Rebase |
|---|---|
| Creates a merge commit joining two histories | Replays your commits on top of another branch (new SHAs) |
| Preserves true history | Linear, cleaner history |
| Safe on shared branches | **Never rebase commits others have pulled** |
| Fast-forward when no divergence | Needs force push (`--force-with-lease`) if already pushed |

```bash
# Update a feature branch with latest main
git fetch origin
git rebase origin/main            # resolve conflicts → git add → git rebase --continue
git push --force-with-lease

# Clean up commits before a PR (local only)
git rebase -i HEAD~4               # squash / fixup / reword / drop
```
**Squash merge** on GitHub turns a PR into one commit on main: tidy, but loses the branch's individual commits.

## 4. Branching strategies
| Strategy | How | Fits |
|---|---|---|
| **GitHub Flow** | `main` always deployable; short-lived feature branches + PRs; deploy after merge | Web apps with CI/CD |
| **Trunk-based** | Everyone merges small changes to trunk at least daily; **feature flags** hide unfinished work | High-velocity teams, continuous delivery |
| **Git Flow** | `main`, `develop`, `feature/*`, `release/*`, `hotfix/*` | Versioned releases (mobile, desktop, libraries) |

**Conventional commits:** `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`; enables automatic changelogs and semantic versioning.

## 5. Pull request workflow
1. Branch from up-to-date `main`.
2. Small, focused commits; push.
3. Open a PR with context (what/why/how tested); CI runs.
4. Reviewers comment; push fixes to the same branch.
5. Branch protection: required reviews + passing checks.
6. Merge (squash/rebase/merge commit), delete the branch, deploy.

Good reviews check correctness, tests, readability, security and naming, not style that a linter should handle.

## 6. Undoing things
| Situation | Command |
|---|---|
| Discard unstaged changes in a file | `git restore file` |
| Unstage a file | `git restore --staged file` |
| Fix the last commit message / add a forgotten file | `git commit --amend` (before pushing) |
| Undo last commit, keep changes staged | `git reset --soft HEAD~1` |
| Undo last commit, keep changes unstaged | `git reset HEAD~1` (mixed, default) |
| Throw away last commit and changes | `git reset --hard HEAD~1` (destructive) |
| Undo a commit that's already pushed/shared | `git revert <sha>` (new commit that inverts it) |
| Recover "lost" commits after a bad reset/rebase | `git reflog` → `git reset --hard <sha>` |
| Take one commit from another branch | `git cherry-pick <sha>` |
| Find the commit that introduced a bug | `git bisect start / bad / good` |

**Rule of thumb:** rewrite history (`reset`, `rebase`, `amend`) only for local, unshared commits; use `revert` for shared history.

## 7. Merge conflicts
Conflicts happen when both sides changed the same lines. Git marks them:
```text
<<<<<<< HEAD
timeout = 30
=======
timeout = 60
>>>>>>> feature/tuning
```
Edit to the correct result, remove markers, `git add`, then `git commit` (merge) or `git rebase --continue`. Reduce conflicts with small, frequent merges.

## 8. Useful extras
- `.gitignore` for build output, IDE files and **secrets** (`.env`). If a secret was committed, rotate it: deleting the file doesn't remove it from history.
- `git blame -w file` to see who changed a line and why.
- `git worktree add ../hotfix main` to work on two branches at once.
- Hooks (`pre-commit`) for formatting and linting; Git LFS for large binaries.
- `git config --global pull.rebase true`, `rerere.enabled true` (reuse conflict resolutions).

## 9. Real-world workflow (matches the animation)
Branch off main → edit → stage → commit (snapshot objects) → push → PR + CI → review → fixes → approval → squash merge into protected main. When main moves ahead, fetch and rebase your branch, resolve conflicts, and `push --force-with-lease`.

## 10. Interview questions
<details><summary>git fetch vs git pull?</summary>
fetch only downloads remote commits and updates remote-tracking branches. pull = fetch + merge (or rebase) into your current branch.
</details>
<details><summary>reset vs revert?</summary>
reset moves the branch pointer back (rewrites history; for local work). revert creates a new commit that undoes a previous one (safe for shared branches).
</details>
<details><summary>What does a fast-forward merge mean?</summary>
The target branch has no new commits, so Git just moves its pointer forward to the feature branch tip, with no merge commit.
</details>
<details><summary>What's the danger of git push --force and what's safer?</summary>
It can overwrite teammates' commits on the remote. --force-with-lease refuses if the remote branch changed since you last fetched.
</details>
<details><summary>How do you recover a branch you deleted?</summary>
Find its last commit in git reflog (or the PR page) and run git branch name &lt;sha&gt;.
</details>

## Resources
- *Pro Git* (free at git-scm.com/book), learngitbranching.js.org, ohshitgit.com
