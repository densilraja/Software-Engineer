# Filtering & Sorting

> **Level:** Beginner · Expose predictable query parameters for filtering, multi-field sorting and sparse fieldsets: backed by strict allowlists and database indexes.

## In one line

Expose predictable query parameters for filtering, multi-field sorting and sparse fieldsets: backed by strict allowlists and database indexes.

## Real-life analogy

Think of an API like a clear restaurant menu: customers know exactly what to ask for and what they will receive, without stepping into the kitchen.

## Why it exists

- **Without it:** Without **Filtering & Sorting**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Expose predictable query parameters for filtering, multi-field sorting and sparse fieldsets: backed by strict allowlists and database indexes.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Ravi's app** → **API** (`?status=DELIVERED&sort=-createdAt`): Show only delivered orders, newest first.
2. **API** (`check allow list`): Only approved, indexed fields can be filtered or sorted. sort=password would be rejected.
3. **API** → **Database** (`SELECT ... ORDER BY created_at DESC`): Uses the (user_id, status, created_at) index. 12 ms.

## Small example

```java
// Minimal example: Filtering & Sorting
Set<String> ALLOWED_SORT = Set.of("createdAt", "total", "id");
if (!ALLOWED_SORT.contains(field)) throw new BadRequestException("Invalid sort field");
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Never interpolate user-supplied sort column names directly into ORDER BY SQL: always validate against an explicit allowlist.
- Skipping the basics of **Filtering & Sorting** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Filtering & Sorting** locally.

## Interview corner

<details><summary>Why add a tie-breaker like id when sorting by createdAt?</summary>
Two rows can share the exact same timestamp; without a unique tie-breaker, their order between pages is nondeterministic.
</details>

<details><summary>Explain Filtering & Sorting in simple words.</summary>
Expose predictable query parameters for filtering, multi-field sorting and sparse fieldsets: backed by strict allowlists and database indexes.
</details>

<details><summary>When would you use Filtering & Sorting in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Expose predictable query parameters for filtering, multi-field sorting and sparse fieldsets: backed by strict allowlists and database indexes.
- Filter with query params; sort with ?sort=-createdAt,id.
- Allowlist sortable/filterable columns and index the common ones.
- Prefix `-` for descending (`-createdAt`), no prefix for ascending.
- Always append a deterministic tie-breaker (e.g. `,id`) for stable pagination.
