# Branching Strategies

> A branching strategy is the team's agreement on how branches are created, reviewed, merged and released. The main options: **GitHub Flow**, **Git Flow**, and **trunk-based development**.

## GitHub Flow
```text
main (always deployable)
 └─ feature branch → PR → review + CI → merge → deploy
```
Simple; ideal for web services with continuous deployment.

## Git Flow
```text
main      ── tagged releases only
develop   ── integration branch
feature/* ── from develop, merged back to develop
release/* ── from develop, stabilise, merge to main + develop, tag
hotfix/*  ── from main, merge to main + develop
```
Suits versioned products with scheduled releases and multiple supported versions (mobile apps, on-prem software). Heavyweight for SaaS.

## Trunk-based development
```text
main (trunk) ← tiny branches/PRs merged at least daily
unfinished features hidden behind feature flags
release branches cut from trunk only if needed
```
Favoured by high-performing teams (DORA research): small batches, fewer conflicts, continuous integration in the true sense.

## Comparison
| | GitHub Flow | Git Flow | Trunk-based |
|---|---|---|---|
| Long-lived branches | main | main, develop | main |
| Branch lifetime | Days | Days–weeks | Hours–1 day |
| Release style | Continuous | Scheduled versions | Continuous |
| Needs feature flags | Sometimes | Rarely | Yes |
| Merge pain | Low | Higher | Lowest |

## Supporting practices
- Branch protection: required reviews, status checks, linear history.
- **Conventional Commits** (`feat:`, `fix:`, `chore:`) → automatic changelogs and SemVer bumps.
- CODEOWNERS for automatic reviewer assignment.
- Monorepo vs polyrepo affects tooling but not the core strategy.

## Interview questions
<details><summary>Git Flow vs trunk-based?</summary>Git Flow uses long-lived develop/release branches for scheduled versioned releases; trunk-based keeps one main branch with very short-lived branches and feature flags for continuous delivery.</details>
<details><summary>Why do long-lived feature branches cause problems?</summary>They drift from main, leading to big merges, conflicts and late integration bugs.</details>
<details><summary>How do you ship unfinished features in trunk-based development?</summary>Merge them behind feature flags that keep them off in production until ready.</details>

## Quick recap
- GitHub Flow: simple, main always deployable.
- Git Flow: develop/release/hotfix for versioned products.
- Trunk-based: tiny branches + flags; best for CI/CD.
