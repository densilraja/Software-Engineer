# Package Management

> Install, pin, update and remove OS packages cleanly across Debian/Ubuntu (apt), RHEL/Amazon Linux (dnf/yum) and Alpine (apk).

## Runnable example

```bash
# Debian / Ubuntu (apt)
sudo apt-get update && sudo apt-get install -y curl jq
# Alpine (Docker images — clean cache in same RUN layer!)
apk add --no-cache curl jq
# RHEL / Amazon Linux 2023
sudo dnf install -y htop
```

## Common pitfalls (watch out)

- **Watch out:** In Dockerfiles, always combine `apt-get update && apt-get install -y ... && rm -rf /var/lib/apt/lists/*` in one RUN instruction to avoid stale caches and bloated images.

## Interview questions

<details><summary>Why run `apt-get update` before `apt-get install`?</summary>
`update` refreshes the local index of available package versions; without it, install may try to fetch outdated/removed URLs.
</details>

## Quick recap

- Ubuntu/Debian = apt · Alpine = apk --no-cache · RHEL/AL2023 = dnf.
