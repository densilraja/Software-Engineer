# SBOM, Image Signing (Cosign) & Distroless

> **Level:** Intermediate · Ship minimal distroless images, attach an SBOM listing every package inside, and sign the image digest with Cosign so Kubernetes only runs verified builds.

## In one line

Ship minimal distroless images, attach an SBOM listing every package inside, and sign the image digest with Cosign so Kubernetes only runs verified builds.

## Real-life analogy

Like a sealed medicine bottle: the ingredients list on the back is the **SBOM**, the tamper-proof hologram seal is the **Cosign signature**, and removing unnecessary cardboard filler is **Distroless**.

## Why it exists

- **Without it:** When a new critical library bug drops (like Log4j), you spend 3 days guessing which of your 40 microservices use it — and an attacker with registry write access could swap an image tag silently.
- **With it:** You query your SBOMs in 5 seconds, and Kyverno/OPA rejects any unsigned container image before it can start in Kubernetes.

## How it works

Each numbered step below matches one move in the animation above.

1. **CI Build** → **Syft + Cosign** (`digest @sha256`): Syft creates SBOM; Cosign signs the exact digest.
2. **Syft + Cosign** → **Kyverno** (`deploy pod`): Kubernetes admission controller checks Cosign signature.
3. **Kyverno** → **K8s Pod** (`allow start`): Only verified, non-root distroless images can run in prod.

## Small example

```bash
# 1. Generate a CycloneDX SBOM of every library inside the image
syft acme/order-api@sha256:9f8a... -o cyclonedx-json > sbom.json
# 2. Keyless-sign the exact image digest with Sigstore Cosign
cosign sign --yes acme/order-api@sha256:9f8a...
# 3. Verify signature before deploying
cosign verify acme/order-api@sha256:9f8a... --certificate-identity-regexp "github.com/acme"
```

**Expected output:** Produces `sbom.json` with all OS/JAR packages and prints `Verified OK` against the Rekor transparency log.

## Real project use

In our multi-stage Java Dockerfile, the runtime stage uses `gcr.io/distroless/java21-debian12:nonroot`, dropping image size from 480 MB to 190 MB and cutting CVEs by 80%.

## Common mistakes

- Signing a mutable tag (`:latest` or `:1.0`) instead of the immutable `@sha256:...` digest.
- Using full `openjdk:21` images (with curl, bash, apt) in production instead of slim/distroless.
- Signing images in CI without configuring an admission controller (Kyverno/OPA) in Kubernetes to verify them.

## Interview corner

<details><summary>What is an SBOM and why do enterprises require it?</summary>
A Software Bill of Materials (SPDX or CycloneDX) is a machine-readable inventory of every package and version inside your build, letting you answer 'are we affected by CVE-X?' in seconds.
</details>

<details><summary>Why should Cosign sign the `@sha256` digest instead of `:v1.2`?</summary>
Tags are mutable pointers that can be overwritten. The SHA-256 digest uniquely identifies the exact image layers.
</details>

<details><summary>What is a distroless image?</summary>
A minimal container image containing only your app and its runtime (e.g. JRE) — no shell (`sh`/`bash`), no `curl`, and no package manager — drastically reducing CVEs and post-exploit tools.
</details>

## Quick revision

- **SBOM (Syft):** Machine-readable ingredient list (CycloneDX/SPDX) of every dependency in a build.
- **Cosign:** Signs and verifies container image digests (`@sha256:...`), not mutable tags.
- **Distroless:** Runtime-only images with no shell or package manager — smaller and far fewer CVEs.
- **Admission check:** Kyverno or OPA Gatekeeper verifies Cosign signatures before pods start.
- **Pin by digest:** Deploy `image@sha256:...` in production manifests for strict immutability.
