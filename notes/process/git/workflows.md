# Branching Strategies

> **Level:** Beginner · A branching strategy is the team's agreement on how branches are created, reviewed, merged and released.

## In one line

A branching strategy is the team's agreement on how branches are created, reviewed, merged and released.

## Real-life analogy

Think of Git like an unlimited Undo button plus parallel notebooks for your whole engineering team.

## Why it exists

- **Without it:** Without **Branching Strategies**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A branching strategy is the team's agreement on how branches are created, reviewed, merged and released.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Git Flow**

1. **feature/*** → **develop** (`merge feature`): Features integrate into develop.
2. **develop** → **release/2.9** (`cut release branch`): Only bug fixes go into the release branch now.
3. **release/2.9** → **main** (`merge + tag v2.9.0`): Main holds released versions only.
4. **release/2.9** → **develop** (`merge fixes back`): Keep develop up to date.
5. **hotfix/*** → **main** (`urgent fix → v2.9.1`): Hotfixes branch from main and merge into both main and develop.

**Trunk-based**

6. **small branch** → **trunk (main)** (`PR merged same day`): Tiny changes integrate continuously; conflicts stay small.
7. **trunk (main)** → **Feature flag** (`half-built feature hidden`): Incomplete work ships dark behind a flag.
8. **small branch** → **trunk (main)** (`next slice merged`): Repeat many times a day across the team.
9. **Feature flag** → **trunk (main)** (`flag on when ready`): Release is a config change, decoupled from deploy.

## Small example

```text
main      ── tagged releases only
develop   ── integration branch
feature/* ── from develop, merged back to develop
release/* ── from develop, stabilise, merge to main + develop, tag
hotfix/*  ── from main, merge to main + develop
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Branching Strategies.

## Hands-on: more code and commands

### GitHub Flow

```text
main (always deployable)
 └─ feature branch → PR → review + CI → merge → deploy
```
Simple; ideal for web services with continuous deployment.

### Trunk-based development

```text
main (trunk) ← tiny branches/PRs merged at least daily
unfinished features hidden behind feature flags
release branches cut from trunk only if needed
```
Favoured by high-performing teams (DORA research): small batches, fewer conflicts, continuous integration in the true sense.

## Real project use

When **5 engineers edit the same repository** at once, this keeps everyone's work safe, reviewable, and easy to roll back.

## Common mistakes

- Skipping the basics of **Branching Strategies** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Branching Strategies** locally.
- Copying a snippet from the internet without checking how **Branching Strategies** behaves under real production load.

## Interview corner

<details><summary>Git Flow vs trunk-based?</summary>
Git Flow uses long-lived develop/release branches for scheduled versioned releases; trunk-based keeps one main branch with very short-lived branches and feature flags for continuous delivery.
</details>

<details><summary>Why do long-lived feature branches cause problems?</summary>
They drift from main, leading to big merges, conflicts and late integration bugs.
</details>

<details><summary>How do you ship unfinished features in trunk-based development?</summary>
Merge them behind feature flags that keep them off in production until ready.
</details>

## Quick revision

- **What it is:** A branching strategy is the team's agreement on how branches are created, reviewed, merged and released.
- GitHub Flow: simple, main always deployable.
- Git Flow: develop/release/hotfix for versioned products.
- Trunk-based: tiny branches + flags; best for CI/CD.
- Branch protection: required reviews, status checks, linear history.

<details><summary>Quick comparison table (extra reference)</summary>

| | GitHub Flow | Git Flow | Trunk-based |
|---|---|---|---|
| Long-lived branches | main | main, develop | main |
| Branch lifetime | Days | Days–weeks | Hours–1 day |
| Release style | Continuous | Scheduled versions | Continuous |
| Needs feature flags | Sometimes | Rarely | Yes |
| Merge pain | Low | Higher | Lowest |

</details>
