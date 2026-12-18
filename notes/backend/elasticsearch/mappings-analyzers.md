# Mappings & Analyzers

> **Level:** Intermediate · The mapping defines each field's type, and analyzers decide how text is split and normalised, which decides what will match.

## In one line

Use `text` with the right analyzer for searching words, and `keyword` for exact values you filter, sort or aggregate on.

## Real-life analogy

Sorting a library. Book descriptions are cut into keywords for the subject catalogue (text, analyzed). ISBN numbers are stored exactly as printed (keyword): you'd never split an ISBN into pieces or lowercase it.

## Why it exists

- **Without an explicit mapping:** Elasticsearch guesses. A price might become text, an id becomes text plus keyword, and a field mistyped once is fixed forever for that index.
- **With it:** each field is stored the way you'll query it, and searches behave predictably.

## How it works

Each numbered step below matches one move in the animation above.

**Explicit mapping**

1. **Product JSON** → **Mapping** (`PUT products`): Define field types up front instead of trusting dynamic mapping.
2. **Mapping** → **title: text** (`english analyzer`): Text fields are split into words and stemmed for full-text search.
3. **Mapping** → **brand: keyword** (`not analyzed`): Keyword fields store the whole value: perfect for filters, sorting and aggregations.
4. **Mapping** → **price: scaled_float** (`numeric`): Numbers and dates support ranges and sorting.
5. **Queries** → **title: text** (`match: "running shoe"`): match analyzes the query, so 'shoe' finds 'Shoes'.
6. **Queries** → **brand: keyword** (`term: "Nike"`): term looks for the exact value, case included.

**Wrong field type**

7. **Queries** → **title: text** (`term: "Running Shoes"`): A term query on a text field finds nothing: the index only has lowercase single words.

## Small example

```bash
curl -XPUT localhost:9200/products -H 'Content-Type: application/json' -d '{
  "settings": {
    "analysis": {
      "analyzer": {
        "autocomplete": { "tokenizer": "standard", "filter": ["lowercase", "edge_ngram_2_15"] }
      },
      "filter": { "edge_ngram_2_15": { "type": "edge_ngram", "min_gram": 2, "max_gram": 15 } }
    }
  },
  "mappings": {
    "dynamic": "strict",
    "properties": {
      "title":    { "type": "text", "analyzer": "english",
                    "fields": { "raw": { "type": "keyword" },
                                "suggest": { "type": "text", "analyzer": "autocomplete", "search_analyzer": "standard" } } },
      "brand":    { "type": "keyword" },
      "price":    { "type": "scaled_float", "scaling_factor": 100 },
      "inStock":  { "type": "boolean" },
      "created":  { "type": "date" }
    }
  }
}'

curl -s -XPOST localhost:9200/products/_analyze -H 'Content-Type: application/json' \
  -d '{"field":"title","text":"Running Shoes"}' | jq -r '.tokens[].token'
```

**Expected output:**

```text
run
shoe
```

## Hands-on: more code and commands

### Common field types

| Type | Use for |
|---|---|
| `text` | full-text search (analyzed) |
| `keyword` | exact match, filters, sorting, aggregations, ids, enums |
| `long`, `integer`, `scaled_float` | numbers and ranges |
| `date` | timestamps and date ranges |
| `boolean` | flags |
| `nested` | arrays of objects queried independently (order items) |
| `geo_point` | location search ("restaurants within 3 km") |
| `dense_vector` | semantic / vector search |

### match vs term

```json
{"query": {"match": {"title": "running shoe"}}}   // analyzed: finds "Running Shoes"
{"query": {"term":  {"brand": "Nike"}}}           // exact: "nike" would NOT match
```

### Changing a mapping

You can add new fields, but you can't change an existing field's type. Create a new index with the new mapping and use `_reindex`, ideally behind an alias so the switch is instant:

```bash
curl -XPOST localhost:9200/_reindex -H 'Content-Type: application/json' \
  -d '{"source":{"index":"products_v1"},"dest":{"index":"products_v2"}}'
curl -XPOST localhost:9200/_aliases -H 'Content-Type: application/json' -d '{"actions":[
  {"remove":{"index":"products_v1","alias":"products"}},{"add":{"index":"products_v2","alias":"products"}}]}'
```

## Real project use

A grocery app maps product names as `text` with an Indian-English synonym list (brinjal = eggplant, curd = yogurt) plus an edge n-gram sub-field for autocomplete, brand and category as `keyword` for filters and facets, and price as a number. The app always queries the alias `products`, so the team can reindex into a new mapping without downtime.

## Common mistakes

- Running a `term` query on a `text` field and getting no results.
- Aggregating on a `text` field (needs fielddata, uses lots of memory); aggregate on a `keyword` sub-field.
- Leaving `dynamic: true` so a typo in one document adds a junk field forever.
- Using different analyzers at index and search time by accident.

## Interview corner

<details><summary>What is the difference between text and keyword fields?</summary>
text is analyzed into terms for full-text search. keyword stores the whole value unchanged for exact matches, sorting and aggregations. Many fields are mapped as both using multi-fields.
</details>

<details><summary>What does an analyzer consist of?</summary>
Optional character filters (for example strip HTML), one tokenizer (split into tokens) and token filters (lowercase, stop words, stemming, synonyms, n-grams).
</details>

<details><summary>How do you change the type of an existing field?</summary>
Create a new index with the corrected mapping, reindex the data into it, and switch an alias from the old index to the new one.
</details>

## Quick revision

- **text** for words (analyzed), **keyword** for exact values.
- **match** analyzes the query; **term** does not.
- **Analyzer** = char filters + tokenizer + token filters.
- **Mappings can't change types:** reindex behind an alias.
- **dynamic: strict** in production.
