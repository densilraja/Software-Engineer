# Backups, Restore Drills & GameDays

> **Level:** Intermediate · An untested backup is not a backup — automate point-in-time recovery (PITR), run monthly restore drills, and rehearse failures in GameDays.

## In one line

An untested backup is not a backup — automate point-in-time recovery (PITR), run monthly restore drills, and rehearse failures in GameDays.

## Real-life analogy

Having a fire extinguisher mounted on the wall means nothing if nobody ever checked whether the canister is actually full or knows how to pull the pin.

## Why it exists

- **Without it:** Someone runs `DELETE FROM orders` without a `WHERE` clause, and you discover your backup script has been silently failing for 4 months.
- **With it:** Point-in-time recovery rolls Postgres back to 10 seconds before the bad query, and monthly automated drills prove the restore works.

## How it works

Each numbered step below matches one move in the animation above.

1. **Prod DB** → **Backup Vault** (`WAL + snapshot`): Continuous encrypted backups stream to an isolated account.
2. **Backup Vault** → **Drill DB** (`PITR restore`): Automated job restores into an isolated drill instance.
3. **Drill DB** → **Verify & Delete** (`rows verified`): Sanity queries pass, RTO logged, temp DB destroyed.

## Small example

```bash
# Automated restore drill: spin up a temporary RDS restore from latest snapshot and verify row counts
aws rds restore-db-instance-to-point-in-time \
  --source-db-instance-identifier prod-orders \
  --target-db-instance-identifier drill-orders-$(date +%F) \
  --use-latest-restorable-time
```

**Expected output:** Creates a temporary clone in ~8 minutes; CI runs `SELECT count(*) FROM orders`, verifies integrity, measures RTO, and deletes the drill DB.

## Real project use

Our SRE team runs an automated monthly RDS restore drill that measures real RTO (11 min) and posts the green badge to `#platform-ops`.

## Common mistakes

- Assuming a green backup job means the restore will work — always test the **restore**, not just the backup.
- Keeping only daily snapshots without WAL/binlog archiving (leaving up to 24 hours of RPO!).
- Forgetting to encrypt backups or storing them in the same AWS account without S3 Object Lock.

## Interview corner

<details><summary>What is Point-in-Time Recovery (PITR)?</summary>
Combining periodic full snapshots with continuous transaction log (WAL/binlog) archiving so you can restore a database to any exact second (e.g. 14:32:05 before an accidental DROP).
</details>

<details><summary>What is the 3-2-1 backup rule?</summary>
Keep 3 copies of data, on 2 different storage media/systems, with 1 copy off-site (different region/account).
</details>

<details><summary>What is an SRE GameDay?</summary>
A scheduled team rehearsal where you intentionally simulate a real failure (e.g. kill a primary DB or region) in staging or prod to verify runbooks, alerts, and failover muscle memory.
</details>

## Quick revision

- **Test restores:** A backup is only real once you have restored from it and verified data.
- **PITR:** Full snapshots + continuous WAL/binlog logs let you recover to any exact second.
- **3-2-1 rule:** 3 copies, 2 systems, 1 off-site/separate account with immutability.
- **Measure real RTO:** Time your restore drills — don't guess how long 2 TB takes to restore.
- **GameDays:** Practice failover and incident roles during calm business hours.
