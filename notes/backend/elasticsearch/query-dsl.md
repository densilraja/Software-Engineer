# Query DSL & Aggregations

> **Level:** Intermediate · Combine full-text matching, exact filters, sorting, pagination and facet counts in one JSON search request.

## In one line

Use `bool` with `must` for scored text matching and `filter` for yes/no conditions, and add `aggs` to get facet counts in the same call.

## Real-life analogy

Shopping in a big store with a helpful assistant. You say "comfortable running shoes" (scored match), "only Nike, under 5,000 rupees, in my size" (filters, no opinion needed), and you also want to see how many options each brand has (aggregations), all in one conversation.

## Why it exists

- **Without it:** separate queries for results and counts, and filters that wastefully affect scoring.
- **With it:** one request returns ranked hits plus all facet counts, and filters are cached for speed.

## How it works

Each numbered step below matches one move in the animation above.

1. **Search page** → **bool query** (`"running shoes", Nike, < ₹5000`): The UI sends free text and filters.
2. **bool query** → **must: match** (`match title`): Full-text clauses go in must (or should) and affect the score.
3. **bool query** → **filter: term/range** (`brand=Nike, price<5000`): Yes/no conditions go in filter: faster, cacheable and not scored.
4. **bool query** → **aggregations** (`terms: brand, range: price`): Aggregations compute facet counts over the matching documents in the same request.
5. **must: match** → **Response** (`top hits by _score`): Hits come back sorted by relevance.
6. **aggregations** → **Response** (`brand counts`): The facet sidebar shows counts like Nike (120), Puma (85).

## Small example

```bash
curl -s localhost:9200/products/_search -H 'Content-Type: application/json' -d '{
  "query": {
    "bool": {
      "must":   [ { "match": { "title": { "query": "running shoes", "fuzziness": "AUTO" } } } ],
      "filter": [ { "term":  { "brand": "Nike" } },
                  { "range": { "price": { "lte": 5000 } } },
                  { "term":  { "inStock": true } } ],
      "should": [ { "match_phrase": { "title": "running shoes" } } ]
    }
  },
  "sort": [ "_score", { "price": "asc" } ],
  "size": 10,
  "aggs": {
    "brands": { "terms": { "field": "brand", "size": 10 } },
    "price_bands": { "range": { "field": "price",
       "ranges": [ { "to": 2000 }, { "from": 2000, "to": 5000 }, { "from": 5000 } ] } }
  }
}' | jq '{hits: [.hits.hits[]._source.title], brands: .aggregations.brands.buckets}'
```

**Expected output:**

```json
{
  "hits": ["Nike Running Shoes", "Nike Revolution Running Shoe"],
  "brands": [{"key": "Nike", "doc_count": 2}]
}
```

## Hands-on: more code and commands

### Clause cheat sheet

| Clause | Scored? | Use |
|---|---|---|
| `must` | yes | text that must match |
| `should` | yes | boosts (or "at least one" with `minimum_should_match`) |
| `filter` | no, cached | exact conditions: brand, status, ranges |
| `must_not` | no | exclusions |

### Useful queries

```json
{"multi_match": {"query": "iphone case", "fields": ["title^3", "description"]}}
{"match_phrase_prefix": {"title.suggest": "runn"}}
{"terms": {"category": ["shoes", "sandals"]}}
{"exists": {"field": "discount"}}
{"geo_distance": {"distance": "3km", "location": {"lat": 12.97, "lon": 77.59}}}
```

### Deep pagination: use search_after

```json
{ "size": 20, "sort": [{"created": "desc"}, {"id": "asc"}],
  "search_after": ["2026-12-01T10:00:00Z", "p-981"] }
```

### Aggregation types

| Aggregation | Example |
|---|---|
| `terms` | count per brand |
| `range` / `histogram` / `date_histogram` | price bands, orders per day |
| `avg`, `sum`, `min`, `max`, `percentiles` | average rating, p95 latency |
| `cardinality` | approximate distinct users |
| nested sub-aggs | per brand, average price |

## Real project use

A travel site's hotel search sends one request with the city as a filter, the free text "pool near beach" as a scored match, guest rating and price ranges as filters, distance sorting with `geo_distance`, and aggregations for star rating and amenities to fill the sidebar.

## Common mistakes

- Putting exact filters in `must`, which slows queries and distorts scores.
- Using `from`/`size` for deep pages (`from` over 10,000 fails by default).
- Aggregating on high-cardinality fields with huge `size` values.
- Wildcard queries with a leading `*`, which scan the term dictionary.

## Interview corner

<details><summary>What is the difference between query context and filter context?</summary>
Query context (must, should) calculates a relevance score. Filter context (filter, must_not) only answers yes or no, is cheaper and can be cached.
</details>

<details><summary>How do you paginate deep results efficiently?</summary>
Use search_after with a sort that includes a unique tiebreaker, or a point-in-time with search_after for consistent results, instead of large from values.
</details>

<details><summary>How do you build facet counts?</summary>
Add terms or range aggregations to the search request. They are computed over the documents matching the query, so counts match the current filters.
</details>

## Quick revision

- **bool:** must (scored), filter (cached), should (boost), must_not.
- **match** for text, **term/range** for exact values in filter.
- **aggs** give facets in the same request.
- **search_after** instead of deep `from`.
- **multi_match with ^boost** to weight fields.
