FLOWS["zepto-platform/redis-caching"] = {
  "title": "GET /products/42 with Redis",
  "nodes": [
    {
      "id": "user",
      "label": "Shopper",
      "sub": "product page",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "svc",
      "label": "ProductService",
      "sub": "@Cacheable",
      "icon": "⚙️",
      "x": 360,
      "y": 260
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "zepto:products:byId::42",
      "icon": "⚡",
      "x": 680,
      "y": 120,
      "w": 190
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "products + images",
      "icon": "🗄️",
      "x": 680,
      "y": 400
    },
    {
      "id": "vendor",
      "label": "Vendor",
      "sub": "updates price",
      "icon": "🏪",
      "x": 360,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "First read (miss)",
      "steps": [
        {
          "from": "user",
          "to": "svc",
          "label": "GET /products/42",
          "note": "The first visitor after a deploy or TTL expiry."
        },
        {
          "from": "svc",
          "to": "redis",
          "label": "GET key",
          "note": "Not in Redis."
        },
        {
          "from": "svc",
          "to": "db",
          "label": "SELECT product",
          "note": "Loaded from MySQL with its images and mapped to a ProductResponse record."
        },
        {
          "from": "svc",
          "to": "redis",
          "label": "SET key, TTL 300s",
          "note": "The DTO is stored as JSON for 5 minutes.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Next reads (hit)",
      "steps": [
        {
          "from": "user",
          "to": "svc",
          "label": "GET /products/42",
          "note": "The next thousand shoppers."
        },
        {
          "from": "svc",
          "to": "redis",
          "label": "GET key: hit",
          "note": "Served from memory; MySQL is not touched.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Price change",
      "steps": [
        {
          "from": "vendor",
          "to": "svc",
          "label": "PUT /manage/products/42",
          "note": "The vendor changes the price."
        },
        {
          "from": "svc",
          "to": "db",
          "label": "UPDATE",
          "note": "Saved in MySQL first."
        },
        {
          "from": "svc",
          "to": "redis",
          "label": "evict products:byId",
          "note": "@CacheEvict(allEntries = true) clears the cache so nobody sees the old price.",
          "kind": "ok"
        }
      ]
    }
  ]
};
