# Deadlocks

> **Level:** Advanced · A deadlock is a set of threads/processes each waiting for a resource held by another in the set, so none can ever proceed.

## In one line

A deadlock is a set of threads/processes each waiting for a resource held by another in the set, so none can ever proceed.

## Real-life analogy

A deadlock is two cars facing each other on a narrow single-lane lane where neither driver is willing to reverse. Both wait forever.

## Why it exists

- **Without it:** Without **Deadlocks**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A deadlock is a set of threads/processes each waiting for a resource held by another in the set, so none can ever proceed.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Lock ordering**

1. **Thread A** (`rule: lock lower id first`): Both threads lock account 101 (X) before 202 (Y), whatever the transfer direction.
2. **Thread A** → **Lock X** (`lock X ✓`): A gets X.
3. **Thread B** → **Lock X** (`lock X… wait`): B also wants X first, so it waits without holding anything.
4. **Thread A** → **Lock Y** (`lock Y ✓ → transfer → unlock`): A completes.
5. **Thread B** → **Lock Y** (`X ✓ then Y ✓`): No circular wait is possible, so no deadlock.

**Deadlock**

6. **Thread A** → **Lock X** (`lock X ✓`): A holds X.
7. **Thread B** → **Lock Y** (`lock Y ✓`): B holds Y.
8. **Thread A** → **Lock Y** (`lock Y… wait`): A holds X and waits for Y (hold and wait).
9. **Thread B** → **Lock X** (`lock X… wait`): B holds Y and waits for X: circular wait.
10. **Deadlock detector** → **Thread A** (`cycle A→B→A found`): A detector (e.g.
11. **Deadlock detector** → **Thread B** (`abort B (victim)`): B is rolled back, releasing Y; A finishes and B retries.

## Small example

```java
// Thread A                     // Thread B
synchronized (accountX) {       synchronized (accountY) {
  synchronized (accountY) {}      synchronized (accountX) {}
}                               }
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Banker's algorithm (idea)

Each process declares its **maximum** need. On a request, pretend to grant it and check whether there is some order in which every process can finish (`Need ≤ Available`, then release). If yes → safe → grant; else make it wait.

```text
Available = 3
P1: alloc 2, max 7, need 5
P2: alloc 3, max 5, need 2   ← can finish (2 ≤ 3) → releases 3 → Available 6
P1: need 5 ≤ 6 → can finish  → safe sequence <P2, P1>
```

## Real project use

When a **production Spring Boot server** suddenly hits 100% CPU or runs out of RAM at 2 AM, this explains what the kernel is doing.

## Common mistakes

- **Starvation**: a thread never gets the resource (unfair locks, low priority).
- Lock ordering, timeouts (`tryLock(100, ms)`), smaller critical sections, avoid calling unknown code while holding locks.
- Four conditions; break any one to prevent deadlock.

## Interview corner

<details><summary>How do you prevent deadlock in a money transfer?</summary>
Always lock the two accounts in a consistent order (e.g. by account id), or use a single database transaction with ordered updates and retry on deadlock errors.
</details>

<details><summary>Deadlock vs starvation?</summary>
Deadlock: a cycle where nobody can progress. Starvation: others progress but one thread is perpetually denied.
</details>

<details><summary>What does the Banker's algorithm need to know?</summary>
Each process's maximum resource demand in advance, which is why it's rarely used in general-purpose OSes.
</details>

## Quick revision

- **What it is:** A deadlock is a set of threads/processes each waiting for a resource held by another in the set, so none can ever proceed.
- Four conditions; break any one to prevent deadlock.
- Lock ordering is the most practical fix.
- Detection + victim rollback is common in databases.
- **Livelock**: threads keep reacting to each other and make no progress (both step aside forever).

<details><summary>Quick comparison table (extra reference)</summary>

| Condition | Meaning |
|---|---|
| **Mutual exclusion** | A resource can be held by only one at a time |
| **Hold and wait** | Holding one resource while waiting for another |
| **No preemption** | Resources can't be forcibly taken |
| **Circular wait** | T1 waits for T2, T2 waits for T1 (or a longer cycle) |

</details>
