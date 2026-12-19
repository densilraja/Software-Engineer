# Disaster Recovery (RPO, RTO & Strategies)

> **Level:** Beginner · RPO is the maximum data loss you can tolerate (minutes/hours); RTO is the maximum downtime you can tolerate. Together they pick your DR architecture.

## In one line

RPO is the maximum data loss you can tolerate (minutes/hours); RTO is the maximum downtime you can tolerate. Together they pick your DR architecture.

## Real-life analogy

If your shop's power goes out: **RPO** is how many recent bills you'd lose if you only copy your notebook every hour (1 hour). **RTO** is how long it takes to start the backup generator (5 minutes).

## Why it exists

- **Without it:** A single AWS region outage takes your business offline for days because nobody agreed whether 15 minutes of data loss is acceptable or tested failing over.
- **With it:** You pick the exact DR tier matching your business budget and verify it meets RPO and RTO.

## How it works

Each numbered step below matches one move in the animation above.

1. **ap-south-1** (`region outage`): Primary region loses connectivity.
2. **ap-southeast-1** → **DR Replica** (`promote replica`): DR replica promoted to writable primary; app pods scale up.
3. **Route 53** → **ap-southeast-1** (`shift DNS 100%`): Route 53 routes users to Singapore in under 15 minutes.

## Small example

```text
DR Strategy      | RPO        | RTO        | Cost  | How it works
-----------------|------------|------------|-------|---------------------------------------
Backup & Restore | Hours      | Hours      | $     | Snapshots in another region; rebuild on disaster
Pilot Light      | Minutes    | 10-30 min  | $$    | DB replicated live; app servers off until needed
Warm Standby     | Seconds    | Minutes    | $$$   | Scaled-down copy always running; scale up on failover
Multi-Region A/A | ~0 sec     | ~0 sec     | $$$$  | Both regions serve live traffic via Route 53
```

**Expected output:** Most startups pick **Pilot Light** or **Warm Standby** (minutes of RTO at reasonable cost) rather than expensive Multi-Region Active-Active.

## Real project use

For our food delivery app, we run Multi-AZ RDS (automatic 60s failover for AZ outages) plus cross-region Aurora read replica (Pilot Light) for rare full-region disasters.

## Common mistakes

- Confusing **High Availability (Multi-AZ)** with **Disaster Recovery (Multi-Region)** — Multi-AZ survives a datacenter fire; Multi-Region survives a regional outage.
- Storing backups in the exact same AWS account and region as production (ransomware or account deletion wipes both!).
- Promising 'zero RPO and zero RTO' without realizing Multi-Region Active-Active doubles cloud cost and adds cross-region write latency.

## Interview corner

<details><summary>What is the difference between RPO and RTO?</summary>
RPO (Recovery Point Objective) looks backward: max acceptable data loss (determines backup/replication frequency). RTO (Recovery Time Objective) looks forward: max acceptable downtime to restore service.
</details>

<details><summary>What is the difference between Pilot Light and Warm Standby?</summary>
In Pilot Light, only core data (DB replication) is live in the DR region and app compute is off. In Warm Standby, a scaled-down version of the entire stack is already running and ready to scale up.
</details>

<details><summary>Why aren't backups alone enough for a 5-minute RTO?</summary>
Restoring a 2 TB database snapshot and provisioning infrastructure from scratch takes 30–90+ minutes. A 5-minute RTO requires live cross-region replication.
</details>

## Quick revision

- **RPO (Recovery Point Objective):** Max acceptable data loss (e.g. 5 min → continuous WAL archiving).
- **RTO (Recovery Time Objective):** Max acceptable downtime to bring the system back online.
- **4 DR tiers:** Backup & Restore ($) → Pilot Light ($$) → Warm Standby ($$$) → Active-Active ($$$$).
- **Multi-AZ ≠ Multi-Region:** Multi-AZ handles single-datacenter failures; Multi-Region handles regional disasters.
- **Isolate backups:** Copy snapshots to a separate region and locked AWS backup account.
