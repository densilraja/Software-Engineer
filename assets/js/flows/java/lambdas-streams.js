FLOWS["java/lambdas-streams"] = {
  "title": "Tonight's orders: total of the first 2 paid ones, one element at a time",
  "nodes": [
    {
      "id": "src",
      "label": "orders.stream()",
      "sub": "source: 5 orders",
      "icon": "📚",
      "w": 180,
      "x": 110,
      "y": 260
    },
    {
      "id": "filter",
      "label": "filter",
      "sub": "status == PAID",
      "icon": "🧹",
      "w": 150,
      "x": 330,
      "y": 260
    },
    {
      "id": "map",
      "label": "map",
      "sub": "Order::total",
      "icon": "🔀",
      "w": 140,
      "x": 530,
      "y": 260
    },
    {
      "id": "limit",
      "label": "limit(2)",
      "sub": "short-circuit",
      "icon": "✂️",
      "w": 140,
      "x": 720,
      "y": 260
    },
    {
      "id": "collect",
      "label": "toList()",
      "sub": "terminal op",
      "icon": "📥",
      "w": 140,
      "x": 900,
      "y": 260
    },
    {
      "id": "trash",
      "label": "dropped",
      "sub": "not PAID",
      "icon": "🗑️",
      "w": 130,
      "x": 330,
      "y": 440
    },
    {
      "id": "lazy",
      "label": "Nothing runs yet",
      "sub": "until a terminal op",
      "icon": "😴",
      "w": 200,
      "x": 530,
      "y": 80
    }
  ],
  "scenarios": [
    {
      "name": "Lazy, element by element",
      "steps": [
        {
          "from": "src",
          "to": "lazy",
          "label": "build pipeline",
          "note": "Filter/map/limit only describe the work.",
          "code": "List<Double> r = orders.stream()\n    .filter(o -> o.status() == PAID)\n    .map(Order::total)\n    .limit(2)\n    .toList();",
          "vars": {
            "Ran": "nothing yet"
          }
        },
        {
          "at": "collect",
          "label": "toList() called",
          "note": "The terminal operation starts pulling elements through the pipeline."
        },
        {
          "from": "src",
          "to": "filter",
          "label": "#1 PAID ₹500",
          "note": "Element 1 enters filter… it's PAID.",
          "vars": {
            "Read": "#1 PAID ₹500"
          }
        },
        {
          "from": "filter",
          "to": "map",
          "label": "#1 passes",
          "note": "…goes straight on to map."
        },
        {
          "from": "map",
          "to": "limit",
          "label": "500.0",
          "note": "Mapped to its total."
        },
        {
          "from": "limit",
          "to": "collect",
          "label": "500.0",
          "kind": "ok",
          "note": "First result collected (1 of 2).",
          "vars": {
            "Collected": "1 of 2"
          }
        },
        {
          "from": "src",
          "to": "filter",
          "label": "#2 CANCELLED",
          "note": "Element 2…"
        },
        {
          "from": "filter",
          "to": "trash",
          "label": "rejected",
          "kind": "err",
          "note": "…fails the predicate and goes no further.",
          "vars": {
            "Dropped": "#2 CANCELLED"
          }
        },
        {
          "from": "src",
          "to": "filter",
          "label": "#3 PAID ₹1200",
          "note": "Element 3 is PAID."
        },
        {
          "from": "filter",
          "to": "map",
          "label": "#3 passes",
          "note": "→ map"
        },
        {
          "from": "map",
          "to": "limit",
          "label": "1200.0",
          "note": "→ limit"
        },
        {
          "from": "limit",
          "to": "collect",
          "label": "1200.0",
          "kind": "ok",
          "note": "Second result: limit(2) is satisfied.",
          "vars": {
            "Collected": "2 of 2"
          }
        },
        {
          "at": "limit",
          "label": "stop!",
          "kind": "warn",
          "note": "Short-circuit: elements #4 and #5 are never read.",
          "vars": {
            "Never_read": "#4, #5"
          }
        }
      ]
    },
    {
      "name": "Lambda = functional interface",
      "steps": [
        {
          "from": "filter",
          "to": "lazy",
          "label": "o -> o.status() == PAID",
          "note": "The lambda passed to filter IS an implementation of Predicate: one abstract method, boolean test(Order).",
          "code": "Predicate<Order> paid = o -> o.status() == PAID;"
        },
        {
          "from": "map",
          "to": "lazy",
          "label": "Order::total",
          "note": "A method reference is shorthand for o -> o.total(), a Function.",
          "code": "Function<Order, Double> total = Order::total;"
        },
        {
          "at": "lazy",
          "label": "effectively final",
          "note": "Lambdas may capture local variables only if they're never reassigned."
        }
      ]
    }
  ]
};
