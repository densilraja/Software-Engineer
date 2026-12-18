# Elasticsearch Commands Cheat Sheet

> **Level:** Beginner · The REST calls you use every day: cluster health, indices, documents, search, mappings, aliases and reindexing.

## In one line

Everything in Elasticsearch is a REST call, so `curl` (or Kibana Dev Tools) is your main tool.

## Real-life analogy

A TV remote with labelled buttons. You don't open the TV to change the channel; you press the button for what you want: health, list, add, search.

## Why it exists

- **Without these:** debugging search means guessing.
- **With them:** you can check health, see the mapping, run the exact query the app runs and explain its score in a minute.

## How it works

Each numbered step below matches one move in the animation above.

1. **You** → **Elasticsearch** (`GET _cat/indices?v`): List indices with doc counts and size.
2. **Elasticsearch** → **_cluster/health** (`GET _cluster/health`): Green means all primaries and replicas are allocated.
3. **You** → **products index** (`PUT products/_doc/1`): Index a document.
4. **You** → **products index** (`GET products/_search`): Search it.

## Small example

```bash
curl -s localhost:9200                                 # version info
curl -s 'localhost:9200/_cat/health?v'
curl -s 'localhost:9200/_cat/indices?v&s=store.size:desc'
```

**Expected output:**

```text
epoch      timestamp cluster status node.total node.data shards pri relo init unassign
1766080000 10:00:00  shop    green  3          3         12     6   0    0    0
health status index    pri rep docs.count store.size
green  open   products 1   1   48210      96.4mb
```

## Hands-on: more code and commands

### Cluster and nodes

```bash
curl -s 'localhost:9200/_cat/nodes?v&h=name,role,heap.percent,disk.used_percent,load_1m'
curl -s 'localhost:9200/_cat/shards?v' | grep UNASSIGNED
curl -s localhost:9200/_cluster/allocation/explain
```

### Index management

```bash
curl -XPUT    localhost:9200/products -H 'Content-Type: application/json' -d @mapping.json
curl -s       localhost:9200/products/_mapping | jq
curl -s       localhost:9200/products/_settings | jq
curl -XPUT    localhost:9200/products/_settings -H 'Content-Type: application/json' -d '{"index":{"number_of_replicas":2}}'
curl -XDELETE localhost:9200/products_old                       # careful
curl -XPOST   localhost:9200/products/_refresh
```

### Documents

```bash
curl -XPUT  localhost:9200/products/_doc/1 -H 'Content-Type: application/json' -d '{"title":"Nike Running Shoes","brand":"Nike","price":4999}'
curl -s     localhost:9200/products/_doc/1
curl -XPOST localhost:9200/products/_update/1 -H 'Content-Type: application/json' -d '{"doc":{"price":4499}}'
curl -XPOST localhost:9200/_bulk -H 'Content-Type: application/x-ndjson' --data-binary @products.ndjson
curl -s     localhost:9200/products/_count
```

### Search and debug

```bash
curl -s localhost:9200/products/_search -H 'Content-Type: application/json' -d '{"query":{"match":{"title":"shoes"}}}'
curl -s -XPOST localhost:9200/products/_analyze -H 'Content-Type: application/json' -d '{"field":"title","text":"Running Shoes"}'
curl -s localhost:9200/products/_validate/query?explain -H 'Content-Type: application/json' -d '{"query":{"match":{"title":"shoes"}}}'
curl -s 'localhost:9200/products/_search?explain=true' -H 'Content-Type: application/json' -d '{"query":{"match":{"title":"shoes"}}}'
```

### Aliases and reindex

```bash
curl -XPOST localhost:9200/_reindex -H 'Content-Type: application/json' -d '{"source":{"index":"products_v1"},"dest":{"index":"products_v2"}}'
curl -XPOST localhost:9200/_aliases -H 'Content-Type: application/json' -d '{"actions":[{"remove":{"index":"products_v1","alias":"products"}},{"add":{"index":"products_v2","alias":"products"}}]}'
curl -s 'localhost:9200/_cat/aliases?v'
```

## Real project use

When users report "search doesn't find Shoes", the engineer runs `_analyze` on the field to see the tokens, checks `_mapping` to confirm the field is `text` with the right analyzer, and replays the app's query with `explain=true` to see why a document scores low.

## Common mistakes

- `DELETE /products*` with a wildcard in production. Set `action.destructive_requires_name: true`.
- Forgetting `Content-Type: application/json`, which makes requests fail.
- Indexing one document per request in a loop instead of using `_bulk`.
- Reading `_cat` output in scripts instead of the JSON APIs with `format=json`.

## Interview corner

<details><summary>How do you debug why a document doesn't match a query?</summary>
Check the field mapping, run _analyze on the field with the document text and the query text to compare tokens, and use explain or the _validate API to see the rewritten query and scoring.
</details>

<details><summary>How do you load a lot of data quickly?</summary>
Use the _bulk API with batches of a few MB, temporarily set refresh_interval to -1 and replicas to 0 during the initial load, then restore them.
</details>

## Quick revision

- **Health:** `_cat/health`, `_cluster/health`, `_cluster/allocation/explain`.
- **Indices:** `_cat/indices`, `_mapping`, `_settings`, `_refresh`.
- **Docs:** `_doc`, `_update`, `_bulk`, `_count`.
- **Debug:** `_analyze`, `_validate/query?explain`, `explain=true`.
- **Zero-downtime changes:** `_reindex` + `_aliases`.
