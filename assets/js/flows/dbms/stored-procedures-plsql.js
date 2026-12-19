FLOWS["dbms/stored-procedures-plsql"] = {
  "title": "Moving ₹500 between food app wallets with one procedure call",
  "nodes": [
    {
      "id": "app",
      "label": "Java app",
      "sub": "SimpleJdbcCall",
      "icon": "☕",
      "x": 110,
      "y": 250
    },
    {
      "id": "proc",
      "label": "transfer_funds",
      "sub": "PL/SQL procedure",
      "icon": "📜",
      "w": 180,
      "x": 420,
      "y": 250
    },
    {
      "id": "a1",
      "label": "account 1",
      "sub": "balance 2000",
      "icon": "💰",
      "x": 780,
      "y": 80
    },
    {
      "id": "a2",
      "label": "account 2",
      "sub": "balance 300",
      "icon": "💰",
      "x": 780,
      "y": 250
    },
    {
      "id": "ledger",
      "label": "ledger",
      "sub": "audit rows",
      "icon": "📒",
      "x": 780,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Success",
      "steps": [
        {
          "from": "app",
          "to": "proc",
          "label": "CALL transfer_funds(1, 2, 500)",
          "note": "One network call starts the whole operation.",
          "code": "call.execute(Map.of(\"p_from\",1,\"p_to\",2,\"p_amount\",500));",
          "vars": {
            "Wallet_1": "₹2000",
            "Wallet_2": "₹300"
          }
        },
        {
          "from": "proc",
          "to": "a1",
          "label": "SELECT … FOR UPDATE; check balance",
          "note": "Logic runs inside the database, next to the data."
        },
        {
          "from": "proc",
          "to": "a1",
          "label": "balance − 500",
          "note": "Balance − 500",
          "vars": {
            "Wallet_1": "₹1500"
          }
        },
        {
          "from": "proc",
          "to": "a2",
          "label": "balance + 500",
          "note": "Balance + 500",
          "vars": {
            "Wallet_2": "₹800"
          }
        },
        {
          "from": "proc",
          "to": "ledger",
          "label": "INSERT ledger row",
          "note": "INSERT ledger row",
          "vars": {
            "Ledger": "1 row"
          }
        },
        {
          "from": "proc",
          "to": "app",
          "label": "COMMIT; p_status = 'OK'",
          "kind": "ok",
          "note": "OUT parameter returns the result.",
          "vars": {
            "Status": "OK"
          }
        }
      ]
    },
    {
      "name": "Exception",
      "steps": [
        {
          "from": "app",
          "to": "proc",
          "label": "CALL transfer_funds(2, 1, 9000)",
          "note": "CALL transfer_funds(2, 1, 9000)"
        },
        {
          "from": "proc",
          "to": "a2",
          "label": "balance 300 < 9000",
          "kind": "err",
          "note": "RAISE insufficient_funds.",
          "vars": {
            "Need": "₹9000",
            "Have": "₹300"
          }
        },
        {
          "at": "proc",
          "label": "EXCEPTION WHEN insufficient_funds → ROLLBACK",
          "kind": "warn",
          "note": "The handler undoes any partial work.",
          "vars": {
            "Changes": "rolled back"
          }
        },
        {
          "from": "proc",
          "to": "app",
          "label": "p_status = 'INSUFFICIENT_FUNDS'",
          "kind": "ok",
          "note": "The app gets a clean business error.",
          "vars": {
            "Status": "INSUFFICIENT_FUNDS"
          }
        }
      ]
    }
  ]
};
