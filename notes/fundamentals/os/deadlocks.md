# Deadlocks

> A **deadlock** is a set of threads/processes each waiting for a resource held by another in the set, so none can ever proceed.

## Coffman conditions (all four must hold)
| Condition | Meaning |
|---|---|
| **Mutual exclusion** | A resource can be held by only one at a time |
| **Hold and wait** | Holding one resource while waiting for another |
| **No preemption** | Resources can't be forcibly taken |
| **Circular wait** | T1 waits for T2, T2 waits for T1 (or a longer cycle) |

```java
// Thread A                     // Thread B
synchronized (accountX) {       synchronized (accountY) {
  synchronized (accountY) {}      synchronized (accountX) {}
}                               }
```

## Handling strategies
| Strategy | How |
|---|---|
| **Prevention** | Break a condition: e.g. **global lock ordering** (always lock lower id first) breaks circular wait; acquire all at once breaks hold-and-wait |
| **Avoidance** | Grant requests only if the system stays in a **safe state** (Banker's algorithm) |
| **Detection & recovery** | Build a wait-for graph, find cycles, abort/rollback a victim (databases do this) |
| Ignore (ostrich) | Rare in practice; reboot (most general-purpose OSes) |

## Banker's algorithm (idea)
Each process declares its **maximum** need. On a request, pretend to grant it and check whether there is some order in which every process can finish (`Need ≤ Available`, then release). If yes → safe → grant; else make it wait.

```text
Available = 3
P1: alloc 2, max 7, need 5
P2: alloc 3, max 5, need 2   ← can finish (2 ≤ 3) → releases 3 → Available 6
P1: need 5 ≤ 6 → can finish  → safe sequence <P2, P1>
```

## Related problems
- **Livelock**: threads keep reacting to each other and make no progress (both step aside forever).
- **Starvation**: a thread never gets the resource (unfair locks, low priority).
- **Priority inversion**: low-priority holder blocks a high-priority waiter; fix with priority inheritance.

## In practice
- Lock ordering, timeouts (`tryLock(100, ms)`), smaller critical sections, avoid calling unknown code while holding locks.
- Java: `jstack <pid>` prints "Found one Java-level deadlock".
- Databases detect deadlocks and kill one transaction (`ERROR: deadlock detected` in PostgreSQL) → app retries.

## Interview questions
<details><summary>How do you prevent deadlock in a money transfer?</summary>Always lock the two accounts in a consistent order (e.g. by account id), or use a single database transaction with ordered updates and retry on deadlock errors.</details>
<details><summary>Deadlock vs starvation?</summary>Deadlock: a cycle where nobody can progress. Starvation: others progress but one thread is perpetually denied.</details>
<details><summary>What does the Banker's algorithm need to know?</summary>Each process's maximum resource demand in advance, which is why it's rarely used in general-purpose OSes.</details>

## Quick recap
- Four conditions; break any one to prevent deadlock.
- Lock ordering is the most practical fix.
- Detection + victim rollback is common in databases.
