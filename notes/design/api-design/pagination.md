# Pagination (Offset vs Cursor)

> Never return unbounded lists. Offset pagination is simple for tiny sets; cursor (keyset) pagination stays O(log N) and avoids duplicates/skips on live feeds.

## Comparison

| | Offset (`?page=50&size=20`) | Cursor (`?after=eyJpZCI6MTAwfQ&limit=20`) |
|---|---|---|
| SQL | `LIMIT 20 OFFSET 1000` (scans & discards 1000 rows) | `WHERE id < 100 ORDER BY id DESC LIMIT 20` |
| Speed on deep pages | Slow (`O(offset)`) | Constant (`O(log N)` with index) |
| New row inserted while browsing | **Duplicates or skipped items** | Consistent, no drift |
| Jump to page 7 | Easy | Not supported |

## Runnable example

```json
{
  "data": [ { "id": 102 }, { "id": 101 } ],
  "pageInfo": { "nextCursor": "eyJpZCI6MTAxfQ==", "hasNext": true }
}
```

## Common pitfalls (watch out)

- **Watch out:** Always enforce a maximum limit (e.g. max 100) so a caller can't request ?limit=9999999 and OOM your server.

## Interview questions

<details><summary>Why should cursors be opaque Base64 strings?</summary>
So clients don't hardcode internal sort columns or IDs, letting you change the cursor format later without breaking clients.
</details>

## Quick recap

- Offset = jump to page N, slow on deep pages, drifts on inserts.
- Cursor = fast keyset WHERE, zero drift, ideal for feeds & large tables.
