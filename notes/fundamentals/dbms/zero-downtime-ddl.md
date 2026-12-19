# Zero-Downtime Schema Changes

> **Level:** Advanced · Change live database tables without locking out users or crashing old app pods during a rolling deploy using the Expand-and-Contract pattern.

## In one line

Change live database tables without locking out users or crashing old app pods during a rolling deploy using the Expand-and-Contract pattern.

## Real-life analogy

To rename a busy highway exit without stopping traffic, you first put up a sign showing BOTH the old and new names (Expand), wait until every GPS map updates (Migrate), and weeks later remove the old name (Contract).

## Why it exists

- **Without it:** Renaming `orders.total` to `orders.total_paise` in one deploy immediately crashes every still-running old pod with `PSQLException: column total does not exist` — and `CREATE INDEX` freezes writes for 10 minutes.
- **With it:** Old and new app pods run side by side safely while the schema evolves across 3 small, non-blocking steps.

## How it works

Each numbered step below matches one move in the animation above.

1. **orders table** (`1. Expand: add col`): Adds nullable new column; v1 pods keep running untouched.
2. **App v2 pods** → **orders table** (`2. Dual-write`): v2 writes both columns while v1 drains out.
3. **Backfill job** → **orders table** (`backfill old rows`): Copies historical rows in small 10k-row batches.
4. **orders table** (`3. Contract: drop old`): Once v1 is gone and reads use new col, drop old column safely.

## Small example

```sql
-- Phase 1 (EXPAND): add new nullable column + non-blocking index
ALTER TABLE orders ADD COLUMN total_paise BIGINT;
CREATE INDEX CONCURRENTLY idx_orders_paise ON orders (total_paise);

-- Phase 2 (MIGRATE): deploy app writing BOTH columns, backfill in 10k batches
-- Phase 3 (CONTRACT): once old pods are gone, add NOT NULL (NOT VALID -> VALIDATE) & drop old column
ALTER TABLE orders ADD CONSTRAINT chk_paise CHECK (total_paise IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT chk_paise;
```

**Expected output:** Zero table-wide write locks and zero 500 errors across the entire rolling deployment.

## Real project use

When migrating a 40-million-row `orders` table from floating-point rupees to integer paise, Expand-and-Contract kept checkout running at 1,500 orders/min with zero downtime.

## Common mistakes

- Running `CREATE INDEX` without `CONCURRENTLY` in PostgreSQL — it takes a `SHARE` lock that blocks all INSERT/UPDATE/DELETE until finished.
- Dropping or renaming a column in the exact same release as the code change — rolling deploys run old and new pods simultaneously!
- Running `ALTER TABLE ... SET NOT NULL` directly on a huge table instead of `CHECK ... NOT VALID` followed by `VALIDATE CONSTRAINT`.

## Interview corner

<details><summary>Explain the Expand-and-Contract pattern for renaming a column.</summary>
1) Expand: add the new column and dual-write both columns. 2) Migrate: backfill old rows in small batches, then switch reads to the new column. 3) Contract: stop writing the old column, then drop it in a later deploy.
</details>

<details><summary>Why use `CREATE INDEX CONCURRENTLY` in PostgreSQL?</summary>
A regular `CREATE INDEX` blocks all writes on the table while building. `CONCURRENTLY` builds the index in two passes without blocking live writes.
</details>

<details><summary>How do you safely add a `NOT NULL` constraint to a 50M-row Postgres table?</summary>
Add `CHECK (col IS NOT NULL) NOT VALID` (instant metadata lock, enforces on new rows), then run `VALIDATE CONSTRAINT` (scans table without blocking writes).
</details>

## Quick revision

- **Rolling deploy rule:** Every migration must stay compatible with BOTH the previous and next app version.
- **Expand → Migrate → Contract:** Add new column, dual-write & backfill in batches, drop old column later.
- **CONCURRENTLY:** Always use `CREATE INDEX CONCURRENTLY` on live Postgres tables to avoid write locks.
- **NOT VALID + VALIDATE:** Add constraints without long `ACCESS EXCLUSIVE` locks.
- **Batch backfills:** Update 5k–10k rows per transaction with brief pauses to avoid replication lag.
