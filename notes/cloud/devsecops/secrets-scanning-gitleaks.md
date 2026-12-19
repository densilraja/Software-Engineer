# Secret Scanning (Gitleaks & Pre-Commit)

> **Level:** Beginner · Catch AWS keys, Razorpay secrets, and private keys automatically on `git commit` and in CI before they ever reach GitHub.

## In one line

Catch AWS keys, Razorpay secrets, and private keys automatically on `git commit` and in CI before they ever reach GitHub.

## Real-life analogy

Like a metal detector at the office exit that beeps the moment you accidentally walk out with the server-room master key in your pocket.

## Why it exists

- **Without it:** One tired developer commits `.env` with `AWS_SECRET_ACCESS_KEY` to a public repo — automated bots steal it within 60 seconds and spin up $10,000 of crypto-mining GPUs.
- **With it:** Pre-commit Gitleaks blocks the commit locally on your laptop, and GitHub Push Protection blocks anything that slips past.

## How it works

Each numbered step below matches one move in the animation above.

1. **Developer** → **Gitleaks Hook** (`commit .env`): Hook spots AKIA... AWS key in staged diff.
2. **Developer** (`move to Vault/.env`): Developer removes key and adds .env to .gitignore.
3. **Gitleaks Hook** → **GitHub** (`clean push`): Zero secrets enter Git history.

## Small example

```yaml
# .pre-commit-config.yaml (runs automatically on every `git commit`)
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.21.2
    hooks:
      - id: gitleaks
```

**Expected output:** Attempting to commit `AKIAIOSFODNN7EXAMPLE` prints `leaks found: 1 (aws-access-token)` and aborts the commit immediately.

## Real project use

Every backend repo enables both local `gitleaks` pre-commit hooks and GitHub Secret Scanning Push Protection so no credential ever enters Git history.

## Common mistakes

- Thinking `git rm .env && git commit` fixes a leaked secret — the key is STILL sitting in Git history forever! Always **rotate/revoke** the key first.
- Skipping `.gitignore` entries for `.env`, `*.pem`, and `terraform.tfstate`.
- Running secret scans only in CI instead of locally via pre-commit (once pushed to remote, consider it leaked).

## Interview corner

<details><summary>You accidentally pushed an AWS key to GitHub. What is step #1?</summary>
Immediately **revoke and rotate** the key in AWS IAM! Scrubbing Git history (`git filter-repo`) is step #2 — bots scrape public commits in seconds.
</details>

<details><summary>How does Gitleaks detect unknown custom API tokens?</summary>
It combines regex patterns for known providers (AWS, Stripe, GitHub) with Shannon entropy checks to flag random high-entropy secret strings.
</details>

<details><summary>What is GitHub Push Protection?</summary>
A server-side gate that scans incoming `git push` objects and rejects the push before the commit is even stored on GitHub if a known secret pattern is found.
</details>

## Quick revision

- **Pre-commit hook:** Run Gitleaks locally so secrets are blocked before leaving your laptop.
- **Rotate first:** Any secret pushed to a remote repo is compromised — revoke it immediately.
- **Git history remembers:** A follow-up `git rm` commit does NOT erase the secret from earlier commits.
- **Push Protection:** Enable GitHub Secret Scanning + Push Protection as a server-side safety net.
- **Ignore sensitive files:** Always keep `.env`, `*.pem`, `*.p12`, and `*.tfstate` in `.gitignore`.
