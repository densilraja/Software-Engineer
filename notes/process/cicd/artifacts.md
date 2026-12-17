# Artifacts & Versioning

> An **artifact** is the output of a build: a JAR, a Docker image, a Helm chart, a static bundle. Good pipelines **build once**, give the artifact an **immutable version**, store it in a **registry**, and **promote** the same artifact through environments.

## Artifact types and registries
| Artifact | Registry |
|---|---|
| JAR/WAR, npm, PyPI packages | Nexus, Artifactory, GitHub Packages, AWS CodeArtifact |
| Container images | Docker Hub, GHCR, Amazon ECR, Google Artifact Registry, Harbor |
| Helm charts | OCI registries, ChartMuseum |
| Static sites | S3, GitHub Pages artifact |

## Versioning
```text
orders:2.9.0             SemVer for releases
orders:2.9.0-4c1e2a9     version + git SHA (traceable)
orders@sha256:9f86d0…    digest: content-addressed, truly immutable
orders:latest            ❌ mutable, unclear what's running
```
- Tags can be moved; **digests can't**. Deploy by digest (or immutable tags enforced by the registry).
- Embed build info: git SHA, build time, version (Spring Boot `build-info`, `/actuator/info`).

## Build once, promote
```text
CI builds orders@sha256:9f86… once
→ deploy to dev → test → staging → prod    (same digest everywhere)
config (URLs, secrets, flags) injected per environment
```
Rebuilding per environment risks "works in staging, breaks in prod" because dependencies or base images changed.

## Supply chain security
- **SBOM** (Software Bill of Materials: CycloneDX/SPDX) generated per build.
- **Sign** images and verify on deploy (Sigstore cosign, Notation); admission policies (Kyverno).
- **Provenance** attestations (SLSA levels): who built what from which source.
- Scan artifacts in the registry continuously (new CVEs appear after build).
- Retention policies to delete old artifacts.

## Reproducible builds
Pinned dependency versions, lockfiles, pinned base image digests, deterministic packaging.

## Interview questions
<details><summary>Why avoid the latest tag in production?</summary>It's mutable and ambiguous: you can't tell which version runs, rollbacks are unreliable, and nodes may pull different images.</details>
<details><summary>What does "promote an artifact" mean?</summary>Moving the exact same built artifact through environments (often by retagging or updating references) instead of rebuilding it.</details>
<details><summary>What is an SBOM?</summary>A machine-readable list of all components and dependencies in an artifact, used for vulnerability and licence management.</details>

## Quick recap
- Build once, version immutably (SHA/digest), promote.
- Store in registries; never deploy :latest.
- SBOM, signing and provenance secure the supply chain.
