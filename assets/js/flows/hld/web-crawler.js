FLOWS["hld/web-crawler"] = {
  "title": "Crawling a restaurant directory",
  "nodes": [
    {
      "id": "seed",
      "label": "Seeds",
      "sub": "start URLs",
      "icon": "🌱",
      "x": 110,
      "y": 260
    },
    {
      "id": "fr",
      "label": "Frontier",
      "sub": "per-host queues",
      "icon": "🗂️",
      "x": 330,
      "y": 260
    },
    {
      "id": "fetch",
      "label": "Fetcher",
      "sub": "robots, 1 req/s",
      "icon": "🕷️",
      "x": 560,
      "y": 120
    },
    {
      "id": "s3",
      "label": "Page store",
      "sub": "raw HTML",
      "icon": "🪣",
      "x": 800,
      "y": 120
    },
    {
      "id": "parse",
      "label": "Parser",
      "sub": "extract links",
      "icon": "🧩",
      "x": 560,
      "y": 400
    },
    {
      "id": "bloom",
      "label": "Dedup",
      "sub": "Bloom + store",
      "icon": "🧮",
      "x": 800,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Crawl one page",
      "steps": [
        {
          "from": "seed",
          "to": "fr",
          "label": "foodguide.example/blr",
          "note": "Seed added to that host's queue.",
          "vars": {
            "Frontier": "1 URL"
          }
        },
        {
          "from": "fr",
          "to": "fetch",
          "label": "next for host",
          "note": "Only one worker per host, 1 request per second.",
          "vars": {
            "Rate": "1 req/s for this host"
          }
        },
        {
          "from": "fetch",
          "to": "s3",
          "label": "200 OK, 98 KB",
          "note": "Raw HTML stored.",
          "vars": {
            "Pages_stored": "1"
          }
        },
        {
          "from": "fetch",
          "to": "parse",
          "label": "parse",
          "note": "300 links found.",
          "vars": {
            "Links": "300"
          }
        },
        {
          "from": "parse",
          "to": "bloom",
          "label": "seen?",
          "note": "40 already crawled.",
          "vars": {
            "Duplicates": "40"
          }
        },
        {
          "from": "bloom",
          "to": "fr",
          "label": "queue 260",
          "note": "New URLs go back into the frontier.",
          "kind": "ok",
          "vars": {
            "Frontier": "260 URLs"
          },
          "code": "if (seen.mightContain(url) && store.exists(url)) continue;\nseen.put(url);\nfrontier.add(url, priorityOf(url));",
          "lang": "java"
        }
      ]
    }
  ]
};
