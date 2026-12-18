# Elasticsearch

> **Level:** Intermediate · Elasticsearch is a distributed search engine that stores JSON documents in an inverted index so full-text search, filters and aggregations come back in milliseconds.

## In one line

Elasticsearch is the search box behind your app: a copy of your data organised for fast, relevance-ranked text search and analytics.

## Real-life analogy

The index at the back of a textbook. Instead of reading every page to find "photosynthesis", you look it up in the index and jump to pages 42, 77 and 103. Elasticsearch builds that kind of index for every word in every document, split across many books (shards) so many people can look things up at once.

## Why it exists

- **Without it:** search uses `LIKE '%shoe%'` in SQL, which scans every row, can't handle typos or word forms, and can't rank results by relevance.
- **With it:** search handles stemming, typos, synonyms and ranking, filters and facet counts in one request, and scales by adding nodes.

## How it works

Each numbered step below matches one move in the animation above.

**Index**

1. **PostgreSQL** → **catalog-service** (`product saved`): The database stays the source of truth. Search gets a copy.
2. **catalog-service** → **Coordinating node** (`PUT products/_doc/42`): The document is sent as JSON.
3. **Coordinating node** → **Shard 0** (`hash(id) % shards`): The document id decides which primary shard stores it.
4. **Shard 0** → **Replica 0** (`replicate`): The primary analyses the text into terms, updates its inverted index and copies the change to replicas.

**Search**

5. **catalog-service** → **Coordinating node** (`match: "running shoes"`): A full-text query goes to any node.
6. **Coordinating node** → **Shard 0** (`query phase`): Every shard (primary or replica) finds its best matches and scores them.
7. **Coordinating node** → **Shard 1** (`query phase`): Shards search in parallel.
8. **Coordinating node** → **catalog-service** (`top 10 by score`): The coordinating node merges results, fetches the top documents and returns them in milliseconds.

## Small example

```bash
docker run -d --name es -p 9200:9200 -e discovery.type=single-node -e xpack.security.enabled=false \
  docker.elastic.co/elasticsearch/elasticsearch:8.15.0

curl -XPUT localhost:9200/products/_doc/1 -H 'Content-Type: application/json' \
  -d '{"title":"Nike Running Shoes","brand":"Nike","price":4999}'
curl -s 'localhost:9200/products/_search?q=title:shoes' | jq '.hits.hits[]._source.title'
```

**Expected output:**

```text
"Nike Running Shoes"
```

The standard analyzer lowercased "Shoes" to "shoes", so the search matches even though the case is different. Searching for `shoe` would not match yet; the mappings lesson shows how the english analyzer fixes that.

## Hands-on: more code and commands

### SQL to Elasticsearch vocabulary

| SQL | Elasticsearch |
|---|---|
| database / table | cluster / index |
| row | document (JSON) |
| column | field |
| schema | mapping |
| index (B-tree) | inverted index, doc values, BKD trees |
| WHERE | query / filter (Query DSL) |
| GROUP BY | aggregations |

### The lessons in this topic

Inverted index, mappings and analyzers, Query DSL and aggregations, Spring Data Elasticsearch, shards and replicas, and a commands cheat sheet.

## Real project use

An online store keeps products in PostgreSQL and streams every change to Elasticsearch. The search page sends one query with the user's text, brand and price filters, sorting and facet aggregations, and gets results in about 20 ms. Logs from all services also go to a separate Elasticsearch cluster (the ELK stack) for searching and dashboards.

## Common mistakes

- Using Elasticsearch as the primary database for orders or payments. It is not transactional; keep a source of truth elsewhere.
- Relying on dynamic mapping in production, which guesses field types badly.
- Too many small shards, which waste memory and slow the cluster.
- Deep pagination with `from: 100000`. Use `search_after`.

## Interview corner

<details><summary>What is Elasticsearch and when would you use it?</summary>
A distributed search and analytics engine built on Apache Lucene. Use it for full-text search with relevance ranking, autocomplete, filtering with facets, and log or metric analytics, usually as a secondary store fed from a primary database.
</details>

<details><summary>Why is Elasticsearch fast at text search?</summary>
It stores an inverted index that maps each term to the documents containing it, so lookups don't scan documents, and it spreads data across shards that are searched in parallel.
</details>

<details><summary>Is Elasticsearch near real-time?</summary>
Yes. New documents become searchable after a refresh, by default every second, not instantly after indexing.
</details>

## Quick revision

- **Index = collection of JSON documents;** mapping = schema.
- **Inverted index** makes text search fast; BM25 ranks results.
- **Shards** spread data, **replicas** add redundancy and read capacity.
- **Near real-time:** searchable after refresh (1s default).
- **Secondary store:** keep the source of truth in a database.
