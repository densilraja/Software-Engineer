FLOWS["jpa-hibernate/transaction-propagation"] = {
  "title": "Ravi's payment fails but the audit log must still record the try",
  "nodes": [
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "placeOrder()",
      "icon": "🌐",
      "x": 100,
      "y": 260
    },
    {
      "id": "proxy",
      "label": "Spring proxy",
      "sub": "TransactionInterceptor",
      "icon": "🛡️",
      "x": 300,
      "y": 260
    },
    {
      "id": "order",
      "label": "OrderService",
      "sub": "REQUIRED",
      "icon": "☕",
      "x": 520,
      "y": 130
    },
    {
      "id": "audit",
      "label": "AuditService",
      "sub": "REQUIRES_NEW",
      "icon": "📝",
      "x": 520,
      "y": 400
    },
    {
      "id": "tx1",
      "label": "Tx 1",
      "sub": "order work",
      "icon": "🔒",
      "x": 790,
      "y": 130
    },
    {
      "id": "tx2",
      "label": "Tx 2",
      "sub": "audit row",
      "icon": "🔐",
      "x": 790,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Payment fails",
      "steps": [
        {
          "from": "ctrl",
          "to": "proxy",
          "label": "placeOrder()",
          "note": "Calls go through a proxy that starts or joins transactions.",
          "vars": {
            "Call": "placeOrder (₹598)"
          }
        },
        {
          "from": "proxy",
          "to": "order",
          "label": "REQUIRED: begin Tx 1",
          "note": "No transaction exists, so REQUIRED starts one.",
          "code": "@Transactional // propagation = REQUIRED\npublic void placeOrder(Cart c) { ... audit.log(\"attempt\"); pay(c); }",
          "vars": {
            "Tx_1": "open"
          }
        },
        {
          "from": "order",
          "to": "tx1",
          "label": "INSERT order",
          "note": "Order rows are written inside Tx 1.",
          "vars": {
            "Order_row": "written (not committed)"
          }
        },
        {
          "from": "order",
          "to": "audit",
          "label": "audit.log()",
          "note": "AuditService.log is REQUIRES_NEW.",
          "code": "@Transactional(propagation = Propagation.REQUIRES_NEW)\npublic void log(String msg) { auditRepo.save(new Audit(msg)); }",
          "vars": {
            "Audit": "REQUIRES_NEW"
          }
        },
        {
          "from": "audit",
          "to": "tx2",
          "label": "suspend Tx 1, begin Tx 2",
          "note": "Tx 1 is paused and a brand-new transaction runs.",
          "vars": {
            "Tx_1": "paused",
            "Tx_2": "open"
          }
        },
        {
          "at": "tx2",
          "label": "commit audit",
          "kind": "ok",
          "note": "Tx 2 commits on its own.",
          "vars": {
            "Audit_row": "committed"
          }
        },
        {
          "from": "order",
          "to": "tx1",
          "label": "RuntimeException",
          "kind": "err",
          "note": "Payment throws, so Tx 1 rolls back the order.",
          "vars": {
            "Payment": "declined",
            "Order_row": "rolled back"
          }
        },
        {
          "from": "tx2",
          "to": "ctrl",
          "label": "audit row survives",
          "kind": "ok",
          "note": "The audit row stays because it was committed in its own transaction.",
          "vars": {
            "Left_in_DB": "audit row only"
          }
        }
      ]
    },
    {
      "name": "Self-invocation trap",
      "steps": [
        {
          "at": "order",
          "label": "this.log()",
          "kind": "err",
          "note": "Calling a @Transactional method on this skips the proxy, so its propagation setting is ignored.",
          "vars": {
            "Audit": "no new tx (proxy skipped)"
          }
        },
        {
          "from": "ctrl",
          "to": "proxy",
          "label": "call via another bean",
          "kind": "ok",
          "note": "Move the method to another bean (or inject self) so the call goes through the proxy."
        }
      ]
    }
  ]
};
