FLOWS["java/completablefuture"] = {
  "title": "Ravi's order screen from three services",
  "nodes": [
    {
      "id": "api",
      "label": "Order screen API",
      "sub": "BFF",
      "icon": "📱",
      "x": 120,
      "y": 260
    },
    {
      "id": "ord",
      "label": "Order service",
      "sub": "120 ms",
      "icon": "🧾",
      "x": 450,
      "y": 90
    },
    {
      "id": "rider",
      "label": "Rider service",
      "sub": "150 ms",
      "icon": "🛵",
      "x": 450,
      "y": 260
    },
    {
      "id": "off",
      "label": "Offers service",
      "sub": "slow today",
      "icon": "🏷️",
      "x": 450,
      "y": 430
    },
    {
      "id": "comb",
      "label": "thenCombine",
      "sub": "merge",
      "icon": "🔗",
      "x": 800,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Parallel with a timeout",
      "steps": [
        {
          "from": "api",
          "to": "ord",
          "label": "supplyAsync",
          "note": "All three calls start at the same time on the io pool.",
          "vars": {
            "Started": "3 calls"
          }
        },
        {
          "from": "api",
          "to": "rider",
          "label": "supplyAsync",
          "note": "Independent of the order call."
        },
        {
          "from": "api",
          "to": "off",
          "label": "supplyAsync + 200 ms limit",
          "note": "completeOnTimeout gives a default.",
          "kind": "warn"
        },
        {
          "from": "ord",
          "to": "comb",
          "label": "order 48213",
          "note": "Done at 120 ms.",
          "vars": {
            "Order": "48213"
          }
        },
        {
          "from": "rider",
          "to": "comb",
          "label": "Suresh, 6 min",
          "note": "Done at 150 ms.",
          "vars": {
            "Rider": "Suresh, 6 min"
          }
        },
        {
          "from": "off",
          "to": "comb",
          "label": "\"no offers\" at 200 ms",
          "note": "Timed out, default used.",
          "vars": {
            "Offers": "default"
          }
        },
        {
          "from": "comb",
          "to": "api",
          "label": "screen ready",
          "note": "About 200 ms instead of 3.3 s.",
          "kind": "ok",
          "vars": {
            "Total_time": "200 ms"
          },
          "code": "var order  = CompletableFuture.supplyAsync(() -> orders.get(id), io);\nvar rider  = CompletableFuture.supplyAsync(() -> riders.forOrder(id), io);\nvar offers = CompletableFuture.supplyAsync(() -> offersApi.get(user), io)\n        .completeOnTimeout(Offers.none(), 200, TimeUnit.MILLISECONDS);\nreturn order.thenCombine(rider, Screen::of).thenCombine(offers, Screen::withOffers).join();",
          "lang": "java"
        }
      ]
    }
  ]
};
