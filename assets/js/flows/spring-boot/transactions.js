FLOWS["spring-boot/transactions"] = {
  "title": "The proxy commits, rolls back, and is bypassed by this.method()",
  "nodes": [
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "caller",
      "icon": "🌐",
      "x": 100,
      "y": 240
    },
    {
      "id": "proxy",
      "label": "Service proxy",
      "sub": "TransactionInterceptor",
      "icon": "🎭",
      "w": 200,
      "x": 350,
      "y": 240
    },
    {
      "id": "tm",
      "label": "TransactionManager",
      "sub": "JpaTransactionManager",
      "icon": "🧾",
      "w": 200,
      "x": 350,
      "y": 70
    },
    {
      "id": "svc",
      "label": "Real OrderService",
      "sub": "placeOrder()",
      "icon": "⚙️",
      "w": 180,
      "x": 640,
      "y": 240
    },
    {
      "id": "inv",
      "label": "InventoryService",
      "sub": "reserve()",
      "icon": "📦",
      "w": 170,
      "x": 640,
      "y": 420
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "connection",
      "icon": "🐘",
      "x": 880,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "Commit",
      "steps": [
        {
          "from": "ctrl",
          "to": "proxy",
          "label": "placeOrder(req)",
          "note": "The controller holds a reference to the proxy, not the real object.",
          "vars": {
            "Call": "placeOrder (Ravi, ₹598)"
          }
        },
        {
          "from": "proxy",
          "to": "tm",
          "label": "begin",
          "note": "A connection is taken from the pool, autocommit off."
        },
        {
          "from": "tm",
          "to": "db",
          "label": "BEGIN",
          "note": "Transaction starts.",
          "vars": {
            "Tx": "open"
          }
        },
        {
          "from": "proxy",
          "to": "svc",
          "label": "invoke real method",
          "note": "Your code runs inside the transaction."
        },
        {
          "from": "svc",
          "to": "inv",
          "label": "reserve() (joins: REQUIRED)",
          "kind": "ok",
          "note": "Inner @Transactional methods join the same transaction.",
          "vars": {
            "Reserved": "2 Chicken Biryani"
          }
        },
        {
          "from": "tm",
          "to": "db",
          "label": "COMMIT",
          "kind": "ok",
          "note": "Method returned normally, so everything is committed together.",
          "vars": {
            "Committed": "order + stock"
          }
        }
      ]
    },
    {
      "name": "Rollback",
      "steps": [
        {
          "from": "ctrl",
          "to": "proxy",
          "label": "placeOrder(req)",
          "note": "Same call.",
          "vars": {
            "Call": "placeOrder (Priya)"
          }
        },
        {
          "from": "proxy",
          "to": "svc",
          "label": "invoke",
          "note": "The order is inserted first.",
          "vars": {
            "Inserted": "order row"
          }
        },
        {
          "from": "inv",
          "to": "svc",
          "label": "throw OutOfStock (Runtime)",
          "kind": "err",
          "note": "An unchecked exception escapes.",
          "vars": {
            "Error": "Biryani out of stock"
          }
        },
        {
          "from": "tm",
          "to": "db",
          "label": "ROLLBACK",
          "kind": "warn",
          "note": "The interceptor rolls back: the order insert disappears too.",
          "vars": {
            "Order_row": "rolled back"
          }
        },
        {
          "from": "proxy",
          "to": "ctrl",
          "label": "exception rethrown",
          "note": "The caller still sees the exception (mapped to 409 by advice).",
          "vars": {
            "Response": "409"
          }
        }
      ]
    },
    {
      "name": "Self-invocation trap",
      "steps": [
        {
          "from": "ctrl",
          "to": "svc",
          "label": "service.bulkImport()",
          "note": "BulkImport() is not @Transactional and calls this.placeOrder().",
          "vars": {
            "Call": "bulkImport (50 orders)"
          }
        },
        {
          "at": "svc",
          "label": "this.placeOrder()",
          "kind": "err",
          "note": "This is the real object: the proxy is skipped, so no transaction is started.",
          "vars": {
            "Tx": "none (proxy skipped)"
          }
        },
        {
          "at": "proxy",
          "label": "fix: call via another bean",
          "kind": "ok",
          "note": "Move the method to a separate bean, or put @Transactional on the outer method."
        }
      ]
    }
  ]
};
