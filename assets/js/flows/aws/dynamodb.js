FLOWS["aws/dynamodb"] = {
  "title": "Ravi's order history in DynamoDB",
  "nodes": [
    {
      "id": "app",
      "label": "Order service",
      "sub": "AWS SDK",
      "icon": "🖥️",
      "x": 100,
      "y": 230
    },
    {
      "id": "router",
      "label": "Request router",
      "sub": "hash(PK)",
      "icon": "#️⃣",
      "w": 170,
      "x": 330,
      "y": 230
    },
    {
      "id": "p1",
      "label": "Partition A",
      "sub": "USER#1..",
      "icon": "🗂️",
      "x": 590,
      "y": 70
    },
    {
      "id": "p2",
      "label": "Partition B",
      "sub": "USER#42 lives here",
      "icon": "🗂️",
      "w": 170,
      "x": 590,
      "y": 230
    },
    {
      "id": "p3",
      "label": "Partition C",
      "sub": "USER#9..",
      "icon": "🗂️",
      "x": 590,
      "y": 390
    },
    {
      "id": "stream",
      "label": "DynamoDB Stream",
      "sub": "change log",
      "icon": "🌊",
      "w": 170,
      "x": 840,
      "y": 150
    },
    {
      "id": "lambda",
      "label": "Lambda",
      "sub": "update search index",
      "icon": "λ",
      "w": 170,
      "x": 840,
      "y": 330
    }
  ],
  "scenarios": [
    {
      "name": "Write & query",
      "steps": [
        {
          "from": "app",
          "to": "router",
          "label": "PutItem USER#42 / ORDER#9002",
          "note": "The SDK sends the item with its full key.",
          "code": "PK = \"USER#42\", SK = \"ORDER#2026-12-15#9002\"",
          "vars": {
            "PK": "USER#ravi",
            "SK": "ORDER#48213"
          }
        },
        {
          "at": "router",
          "label": "hash(\"USER#42\") → B",
          "note": "The partition key is hashed to choose a partition; each is replicated across 3 AZs."
        },
        {
          "from": "router",
          "to": "p2",
          "label": "write (condition ok)",
          "kind": "ok",
          "note": "Attribute_not_exists(PK) prevents overwriting an existing order.",
          "vars": {
            "Write": "ok (no overwrite)"
          }
        },
        {
          "from": "app",
          "to": "router",
          "label": "Query PK=USER#42, SK begins_with ORDER#2026-12",
          "note": "One request fetches all December orders for the user.",
          "vars": {
            "Query": "December orders"
          }
        },
        {
          "from": "router",
          "to": "p2",
          "label": "range read on sorted SK",
          "kind": "ok",
          "note": "Items in a partition are stored sorted by SK, so ranges are cheap.",
          "vars": {
            "Items": "7"
          }
        }
      ]
    },
    {
      "name": "Hot key & Streams",
      "steps": [
        {
          "from": "router",
          "to": "p1",
          "label": "10k writes/s to COUNTER",
          "kind": "err",
          "note": "A single popular key overloads one partition and gets throttled.",
          "vars": {
            "Hot_key": "throttled"
          }
        },
        {
          "at": "app",
          "label": "shard: COUNTER#0..9",
          "kind": "warn",
          "note": "Write sharding spreads the key over 10 partitions; reads sum them.",
          "vars": {
            "Shards": "10"
          }
        },
        {
          "from": "p2",
          "to": "stream",
          "label": "INSERT event",
          "note": "Every change appears in the stream in order per key."
        },
        {
          "from": "stream",
          "to": "lambda",
          "label": "batch of records",
          "kind": "ok",
          "note": "Lambda consumes the stream to update OpenSearch, send emails or build aggregates.",
          "vars": {
            "Search_index": "updated"
          }
        }
      ]
    }
  ]
};
