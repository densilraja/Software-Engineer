# Code Review & Quality

> **Level:** Beginner · Code review is a second pair of eyes on every change before it merges, through pull requests.

## In one line

Code review is a second pair of eyes on every change before it merges, through pull requests.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Code Review & Quality**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Code review is a second pair of eyes on every change before it merges, through pull requests.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Developer** → **Pull request** (`open PR + description`): Context, linked ticket, how to test.
2. **Pull request** → **CI checks** (`run checks`): Machines check style, tests, bugs and vulnerabilities first.
3. **CI checks** → **Pull request** (`SQL injection warning`): CodeQL flags string-concatenated SQL.
4. **Developer** → **Pull request** (`use parameterized query`): Fixed in a new commit.
5. **CI checks** → **Pull request** (`all green ✓`): Now worth a human's time.
6. **Reviewer** → **Pull request** (`"missing test for empty cart" + nit`): Reviewer focuses on behaviour, design and tests.
7. **Developer** → **Pull request** (`add test, reply`): Author addresses comments.
8. **Reviewer** → **Pull request** (`approve`): Branch protection requires approval + green checks.
9. **Pull request** → **main** (`squash & merge`): The deploy pipeline takes over.

## Small example

```text
feature branch → small focused commits → open PR (description, linked ticket, screenshots)
→ CI: build, tests, lint, SAST, coverage → reviewers comment → author updates
→ approvals + green checks (branch protection) → squash/merge → deploy pipeline
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Code Review & Quality.

## Real project use

Every two-week sprint on a **real product team** uses this to turn a PM's idea into a tested feature in production.

## Common mistakes

- Skipping the basics of **Code Review & Quality** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Code Review & Quality** locally.
- Copying a snippet from the internet without checking how **Code Review & Quality** behaves under real production load.

## Interview corner

<details><summary>What do you look for in a code review?</summary>
Correctness, design, readability, tests, security, performance and operability, in roughly that order, leaving formatting to tools.
</details>

<details><summary>Why keep pull requests small?</summary>
Small PRs get faster, more thorough reviews, are easier to revert and reduce merge conflicts.
</details>

<details><summary>How do you handle disagreement in a review?</summary>
Discuss with reasoning and data, refer to team conventions, take it to a quick call if long, and record decisions; avoid blocking on personal preference.
</details>

## Quick revision

- **What it is:** Code review is a second pair of eyes on every change before it merges, through pull requests.
- PR + CI checks + human review + branch protection.
- Review substance; automate style.
- Small PRs, clear descriptions, explicit Definition of Done.
- Keep PRs **small** (< ~400 lines); large PRs get rubber-stamped.

<details><summary>Quick comparison table (extra reference)</summary>

| Area | Questions |
|---|---|
| Correctness | Does it do what the ticket says? Edge cases, error handling, concurrency? |
| Design | Right place/abstraction? SOLID? Unnecessary complexity? |
| Readability | Clear names, small functions, comments explain *why* |
| Tests | Meaningful assertions, edge cases, not just coverage |
| Security | Input validation, injection, secrets, authz checks |
| Performance | N+1 queries, unbounded loops, missing indexes |
| Operability | Logs, metrics, feature flags, migrations safe/backward compatible |

</details>
