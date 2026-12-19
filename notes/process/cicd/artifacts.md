# Artifacts & Versioning

> **Level:** Intermediate · An artifact is the output of a build: a JAR, a Docker image, a Helm chart, a static bundle.

## In one line

An artifact is the output of a build: a JAR, a Docker image, a Helm chart, a static bundle.

## Real-life analogy

Think of CI/CD like an automated toll plaza and quality gate: every change gets checked the same way before reaching users.

## Why it exists

- **Without it:** Without **Artifacts & Versioning**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** An artifact is the output of a build: a JAR, a Docker image, a Helm chart, a static bundle.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Promote**

1. **CI build** → **Registry** (`push image`): Built exactly once; identified by content digest.
2. **Registry** → **cosign + SBOM** (`sign + attach SBOM`): Provenance: which commit, which pipeline.
3. **Registry** → **dev** (`deploy digest 9f86…`): Only configuration differs per environment.
4. **Registry** → **staging** (`same digest`): No rebuild: what was tested is what ships.
5. **Registry** → **prod** (`same digest`): Promotion = pointing prod at the tested digest.
6. **Admission policy** → **prod** (`signature verified ✓`): Unsigned or tampered images are rejected at deploy time.

**Mutable tag problem**

7. **CI build** → **Registry** (`push orders:latest (again)`): The tag now points to a new image.
8. **Registry** → **prod** (`node restarts → pulls new :latest`): Prod silently runs untested code; rollback target unknown.

## Small example

```text
orders:2.9.0             SemVer for releases
orders:2.9.0-4c1e2a9     version + git SHA (traceable)
orders@sha256:9f86d0…    digest: content-addressed, truly immutable
orders:latest            ❌ mutable, unclear what's running
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Artifacts & Versioning.

## Hands-on: more code and commands

### Build once, promote

```text
CI builds orders@sha256:9f86… once
→ deploy to dev → test → staging → prod    (same digest everywhere)
config (URLs, secrets, flags) injected per environment
```
Rebuilding per environment risks "works in staging, breaks in prod" because dependencies or base images changed.

## Real project use

Every time someone merges a PR on a **production app**, this builds, tests, and ships the new version without manual SSH uploads.

## Common mistakes

- Store in registries; never deploy :latest.
- Skipping the basics of **Artifacts & Versioning** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Artifacts & Versioning** locally.

## Interview corner

<details><summary>Why avoid the latest tag in production?</summary>
It's mutable and ambiguous: you can't tell which version runs, rollbacks are unreliable, and nodes may pull different images.
</details>

<details><summary>What does "promote an artifact" mean?</summary>
Moving the exact same built artifact through environments (often by retagging or updating references) instead of rebuilding it.
</details>

<details><summary>What is an SBOM?</summary>
A machine-readable list of all components and dependencies in an artifact, used for vulnerability and licence management.
</details>

## Quick revision

- **What it is:** An artifact is the output of a build: a JAR, a Docker image, a Helm chart, a static bundle.
- Build once, version immutably (SHA/digest), promote.
- Store in registries; never deploy :latest.
- SBOM, signing and provenance secure the supply chain.
- Tags can be moved; **digests can't**. Deploy by digest (or immutable tags enforced by the registry).

<details><summary>Quick comparison table (extra reference)</summary>

| Artifact | Registry |
|---|---|
| JAR/WAR, npm, PyPI packages | Nexus, Artifactory, GitHub Packages, AWS CodeArtifact |
| Container images | Docker Hub, GHCR, Amazon ECR, Google Artifact Registry, Harbor |
| Helm charts | OCI registries, ChartMuseum |
| Static sites | S3, GitHub Pages artifact |

</details>
