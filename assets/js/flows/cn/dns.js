FLOWS["cn/dns"] = {
  "title": "Resolving api.acme.com from scratch, then from cache",
  "nodes": [
    {
      "id": "browser",
      "label": "Browser",
      "sub": "needs IP",
      "icon": "🧑‍💻",
      "x": 100,
      "y": 120
    },
    {
      "id": "os",
      "label": "OS stub resolver",
      "sub": "/etc/hosts, cache",
      "icon": "🖥️",
      "w": 170,
      "x": 100,
      "y": 380
    },
    {
      "id": "resolver",
      "label": "Recursive resolver",
      "sub": "1.1.1.1 · cache",
      "icon": "🗄️",
      "w": 180,
      "x": 400,
      "y": 250
    },
    {
      "id": "root",
      "label": "Root server",
      "sub": ".",
      "icon": "🌳",
      "x": 760,
      "y": 70
    },
    {
      "id": "tld",
      "label": ".com TLD",
      "sub": "gtld-servers",
      "icon": "🏷️",
      "x": 760,
      "y": 250
    },
    {
      "id": "auth",
      "label": "Authoritative",
      "sub": "Route 53: acme.com",
      "icon": "📜",
      "w": 170,
      "x": 760,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Cold lookup",
      "steps": [
        {
          "from": "browser",
          "to": "os",
          "label": "getaddrinfo(api.acme.com)",
          "note": "Browser cache miss; ask the OS.",
          "vars": {
            "Browser_cache": "miss"
          }
        },
        {
          "from": "os",
          "to": "resolver",
          "label": "recursive query (UDP 53)",
          "note": "OS cache miss; ask the configured resolver to do the full job.",
          "vars": {
            "OS_cache": "miss"
          }
        },
        {
          "from": "resolver",
          "to": "root",
          "label": "api.acme.com?",
          "note": "The resolver starts at the root (whose addresses it knows)."
        },
        {
          "from": "root",
          "to": "resolver",
          "label": "referral: .com NS",
          "note": "The root only knows who handles .com.",
          "vars": {
            "Next": ".com"
          }
        },
        {
          "from": "resolver",
          "to": "tld",
          "label": "api.acme.com?",
          "note": "Iterative query to the TLD."
        },
        {
          "from": "tld",
          "to": "resolver",
          "label": "referral: ns-1.awsdns…",
          "note": "The TLD knows acme.com's name servers.",
          "vars": {
            "Next": "awsdns"
          }
        },
        {
          "from": "resolver",
          "to": "auth",
          "label": "api.acme.com?",
          "note": "Ask the authoritative server."
        },
        {
          "from": "auth",
          "to": "resolver",
          "label": "A 13.234.1.10 TTL 60",
          "kind": "ok",
          "note": "The final answer, cached by the resolver for 60 s.",
          "vars": {
            "IP": "13.234.1.10",
            "TTL": "60s"
          }
        },
        {
          "from": "resolver",
          "to": "browser",
          "label": "13.234.1.10",
          "kind": "ok",
          "note": "Total maybe 50–150 ms.",
          "vars": {
            "Took": "about 100 ms"
          }
        }
      ]
    },
    {
      "name": "Cached",
      "steps": [
        {
          "from": "browser",
          "to": "os",
          "label": "same name, 20 s later",
          "note": "Another tab asks.",
          "vars": {
            "Time": "20s later"
          }
        },
        {
          "from": "os",
          "to": "resolver",
          "label": "query",
          "note": "Even if the OS cache missed…"
        },
        {
          "from": "resolver",
          "to": "browser",
          "label": "cache hit (TTL 40 s left)",
          "kind": "ok",
          "note": "…the resolver answers in ~1 ms without contacting root, TLD or authoritative servers.",
          "vars": {
            "Answer": "cached, 1 ms, TTL 40s left"
          }
        }
      ]
    }
  ]
};
