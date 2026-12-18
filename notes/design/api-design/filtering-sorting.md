# Filtering & Sorting

> Expose predictable query parameters for filtering, multi-field sorting and sparse fieldsets — backed by strict allowlists and database indexes.

## Clean query syntax

```text
GET /v1/orders?status=PAID&total[gte]=50&sort=-createdAt,id&fields=id,status,total
```
- Prefix `-` for descending (`-createdAt`), no prefix for ascending.
- Always append a deterministic tie-breaker (e.g. `,id`) for stable pagination.

## Runnable example

```java
Set<String> ALLOWED_SORT = Set.of("createdAt", "total", "id");
if (!ALLOWED_SORT.contains(field)) throw new BadRequestException("Invalid sort field");
```

## Common pitfalls (watch out)

- **Watch out:** Never interpolate user-supplied sort column names directly into ORDER BY SQL — always validate against an explicit allowlist.

## Interview questions

<details><summary>Why add a tie-breaker like `id` when sorting by `createdAt`?</summary>
Two rows can share the exact same timestamp; without a unique tie-breaker, their order between pages is nondeterministic.
</details>

## Quick recap

- Filter with query params; sort with ?sort=-createdAt,id.
- Allowlist sortable/filterable columns and index the common ones.
