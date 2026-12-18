# The Inverted Index

> **Level:** Beginner · An inverted index maps each word to the list of documents that contain it, which is why text search is fast.

## In one line

Instead of "document → words", Elasticsearch stores "word → documents", so finding a word is a lookup, not a scan.

## Real-life analogy

A textbook's back index. You don't flip through 600 pages to find "mitochondria"; you look up the word and see "pages 41, 88". The book was processed once, ahead of time, so every later lookup is instant.

## Why it exists

- **Without it:** finding documents that contain "running" means reading every document, which gets slower as data grows.
- **With it:** each term points straight at matching documents, and combining terms is fast set maths on sorted lists.

## How it works

Each numbered step below matches one move in the animation above.

**Build and use the index**

1. **Documents** → **Analyzer** (`"Nike Running Shoes"`): Each text field goes through an analyzer.
2. **Analyzer** → **Inverted index** (`nike, running, shoes`): Tokens are lowercased (and optionally stemmed: running → run) and stored with the ids of documents that contain them.
3. **Query** → **Analyzer** (`same analyzer`): The query text is analyzed the same way.
4. **Analyzer** → **Inverted index** (`look up running, shoes`): Each term is a direct lookup in a sorted dictionary, not a scan of every document.
5. **Inverted index** → **Results** (`intersect + score (BM25)`): Matching doc ids are combined and ranked by relevance.

**Why SQL LIKE is slow**

6. **Query** → **Documents** (`LIKE '%shoes%'`): A leading wildcard can't use a B-tree index, so the database scans every row and can't rank by relevance.

## Small example

```text
Doc 1: "Nike Running Shoes"
Doc 2: "Puma Walking Sandals"
Doc 3: "Adidas Running Jacket"

Inverted index (after lowercase tokenizing):
adidas  -> [3]
jacket  -> [3]
nike    -> [1]
puma    -> [2]
running -> [1, 3]
sandals -> [2]
shoes   -> [1]
walking -> [2]

Query "running shoes" -> running [1,3] OR shoes [1] -> doc 1 scores highest (both terms), then doc 3
```

```bash
curl -s -XPOST localhost:9200/_analyze -H 'Content-Type: application/json' \
  -d '{"analyzer":"standard","text":"Nike Running Shoes"}' | jq -r '.tokens[].token'
```

**Expected output:**

```text
nike
running
shoes
```

## Hands-on: more code and commands

### What else is stored

| Structure | Used for |
|---|---|
| Inverted index (term dictionary + postings) | full-text and term queries |
| Positions | phrase queries ("running shoes" in that order) |
| Doc values (columnar) | sorting and aggregations on keyword/numeric fields |
| BKD trees | numeric, date and geo ranges |
| `_source` | the original JSON returned in results |

### Relevance scoring (BM25), in plain words

A document scores higher when the term appears more often in it (with diminishing returns), when the term is rare across all documents (so "the" counts little and "sneakers" counts a lot), and when the field is shorter.

```bash
curl -s 'localhost:9200/products/_search?explain=true' -H 'Content-Type: application/json' \
  -d '{"query":{"match":{"title":"running shoes"}}}' | jq '.hits.hits[0]._explanation.description'
```

### Segments

Data is written to immutable segments. New documents go into new segments (searchable after refresh), deletes are just marked, and background merges combine segments and drop deleted docs. That's why updates are really delete + reindex.

## Real project use

A job portal indexes job titles and descriptions. A search for "java developer" looks up both terms, ranks jobs that mention both (and mention them in the short title) highest, and returns results in milliseconds across millions of postings.

## Common mistakes

- Thinking updates are cheap. Each update writes a new version of the document and marks the old one deleted.
- Searching a keyword field with full-text expectations (case, partial words).
- Expecting SQL-style `LIKE '%abc%'` behaviour; use n-grams or wildcard fields if you really need substring search.

## Interview corner

<details><summary>What is an inverted index?</summary>
A data structure that maps each term to the list of documents (and positions) where it appears. Search looks up the query terms and combines their posting lists instead of scanning documents.
</details>

<details><summary>How does Elasticsearch rank results?</summary>
By default with BM25: term frequency in the document (saturating), inverse document frequency across the index, and field length normalisation.
</details>

<details><summary>Why are document updates expensive?</summary>
Segments are immutable, so an update writes a new document and marks the old one deleted; space is reclaimed later by segment merges.
</details>

## Quick revision

- **Inverted index:** term → list of document ids (+ positions).
- **Analyzers** produce the terms at index time and query time.
- **BM25:** frequent in doc, rare overall, short field → higher score.
- **Doc values** power sorting and aggregations.
- **Segments** are immutable; updates are delete + add.
