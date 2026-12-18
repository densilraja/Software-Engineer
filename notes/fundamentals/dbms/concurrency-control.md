# Locking & MVCC

> **Level:** Advanced · Databases run many transactions at once.

## In one line

Databases run many transactions at once.

## Real-life analogy

Think of a lock like the latch on a train washroom door. Only one person enters at a time; the next waits until it clicks open.

## Why it exists

- **Without it:** Without **Locking & MVCC**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Databases run many transactions at once.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **T-write (205)** → **Version v2** (`UPDATE creates new version`): The old version is kept; the row gets an exclusive lock.
2. **T-read** → **Version v1** (`SELECT → 10`): The reader's snapshot predates T205, so it reads v1 without waiting.
3. **T-write2** → **Version v2** (`UPDATE same row → waits`): Writers on the same row still conflict: T-write2 waits for the lock.
4. **T-write (205)** (`COMMIT`): New snapshots now see v2.
5. **VACUUM** → **Version v1** (`no snapshot needs v1`): Old versions are cleaned up later.
6. **T-write (205)** → **Version v1** (`read stock 10, version 3`): Two admins open the same product.

## Small example

```java
@Entity class Product { @Id Long id; int stock; @Version long version; }
// UPDATE product SET stock=?, version=version+1 WHERE id=? AND version=?
// 0 rows updated → OptimisticLockException → retry
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Flipkart-like order database**, this keeps user profiles, inventory counts, and payment rows fast to search and accurate under heavy load.

## Common mistakes

- **Readers never block writers and writers never block readers.**
- S/X locks and strict 2PL give serializability with deadlock risk.
- Skipping the basics of **Locking & MVCC** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>How does MVCC let readers avoid blocking?</summary>
Readers read the row version visible to their snapshot instead of waiting for the writer's lock; the writer creates a new version.
</details>

<details><summary>When prefer optimistic locking?</summary>
When conflicts are rare and transactions short, e.g. editing user profiles; it avoids holding locks while users think.
</details>

<details><summary>What does SKIP LOCKED do?</summary>
Skips rows locked by other transactions, letting many workers pull different rows from a queue table concurrently.
</details>

## Quick revision

- **What it is:** Databases run many transactions at once.
- S/X locks and strict 2PL give serializability with deadlock risk.
- MVCC: versions per write, snapshots per read, needs vacuum.
- Pessimistic for hot rows, optimistic for rare conflicts.
- **Readers never block writers and writers never block readers.**

<details><summary>Quick comparison table (extra reference)</summary>

| Lock | Allows others to… | Taken by |
|---|---|---|
| Shared (S) | read, not write | `SELECT … FOR SHARE` |
| Exclusive (X) | nothing | UPDATE, DELETE, `SELECT … FOR UPDATE` |
| Intention locks | — | Table-level markers for row locks |
| Gap / next-key (InnoDB) | — | Prevent inserts in a range (phantoms) |

</details>
