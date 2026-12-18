# Pagination (Offset vs Cursor)

> **Level:** Beginner · Never return unbounded lists.

## In one line

Never return unbounded lists.

## Real-life analogy

Offset pagination is saying 'skip the first 200 people in line, then give me 10.' Cursor pagination is saying 'give me the 10 people standing right after Ramesh.'

## Why it exists

- **Without it:** Without **Pagination (Offset vs Cursor)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Never return unbounded lists.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Client** → **API** (`GET ?after=100&limit=20`): Client passes opaque cursor from previous page.
2. **API** → **DB Index** (`index seek < 100`): B+ tree jumps directly to 100 and reads 21 rows (to compute hasNext).
3. **API** → **Client** (`20 items + nextCursor`): Constant speed whether on page 1 or page 10,000.

## Small example

```json
{
  "data": [ { "id": 102 }, { "id": 101 } ],
  "pageInfo": { "nextCursor": "eyJpZCI6MTAxfQ==", "hasNext": true }
}
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When your **Android app, iOS app, and web frontend** all call the same backend, this keeps the contract clean and prevents breaking older app versions.

## Common mistakes

- Offset = jump to page N, slow on deep pages, drifts on inserts.
- Skipping the basics of **Pagination (Offset vs Cursor)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Pagination (Offset vs Cursor)** locally.

## Interview corner

<details><summary>Why should cursors be opaque Base64 strings?</summary>
So clients don't hardcode internal sort columns or IDs, letting you change the cursor format later without breaking clients.
</details>

<details><summary>Explain Pagination (Offset vs Cursor) in simple words.</summary>
Never return unbounded lists. Think of it like this: Offset pagination is saying 'skip the first 200 people in line, then give me 10.' Cursor pagination is saying 'give me the 10 people standing right…
</details>

<details><summary>When would you use Pagination (Offset vs Cursor) in a real backend project?</summary>
When your Android app, iOS app, and web frontend all call the same backend, this keeps the contract clean and prevents breaking older app versions. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Never return unbounded lists.
- Offset = jump to page N, slow on deep pages, drifts on inserts.
- Cursor = fast keyset WHERE, zero drift, ideal for feeds & large tables.
- Always enforce a maximum limit (e.g. max 100) so a caller can't request ?limit=9999999 and OOM your server.
- **Watch out:** Offset = jump to page N, slow on deep pages, drifts on inserts.

<details><summary>Quick comparison table (extra reference)</summary>

| | Offset (`?page=50&size=20`) | Cursor (`?after=eyJpZCI6MTAwfQ&limit=20`) |
|---|---|---|
| SQL | `LIMIT 20 OFFSET 1000` (scans & discards 1000 rows) | `WHERE id < 100 ORDER BY id DESC LIMIT 20` |
| Speed on deep pages | Slow (`O(offset)`) | Constant (`O(log N)` with index) |
| New row inserted while browsing | **Duplicates or skipped items** | Consistent, no drift |
| Jump to page 7 | Easy | Not supported |

</details>
