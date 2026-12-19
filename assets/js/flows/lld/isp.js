FLOWS["lld/isp"] = {
  "title": "A fat Machine interface vs role interfaces",
  "nodes": [
    {
      "id": "fat",
      "label": "interface Machine",
      "sub": "print · scan · fax",
      "icon": "🧱",
      "w": 200,
      "x": 150,
      "y": 110
    },
    {
      "id": "basic",
      "label": "BasicPrinter",
      "sub": "forced to implement all",
      "icon": "🖨️",
      "w": 190,
      "x": 150,
      "y": 330
    },
    {
      "id": "client",
      "label": "PayslipService",
      "sub": "only prints",
      "icon": "🧾",
      "w": 170,
      "x": 500,
      "y": 220
    },
    {
      "id": "printer",
      "label": "Printer",
      "sub": "print()",
      "icon": "🖨️",
      "x": 830,
      "y": 80
    },
    {
      "id": "scanner",
      "label": "Scanner",
      "sub": "scan()",
      "icon": "📠",
      "x": 830,
      "y": 220
    },
    {
      "id": "office",
      "label": "OfficeMachine",
      "sub": "Printer+Scanner+Fax",
      "icon": "🏢",
      "w": 190,
      "x": 830,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Fat interface",
      "steps": [
        {
          "from": "basic",
          "to": "fat",
          "label": "implements Machine",
          "note": "A simple printer must implement scan() and fax()."
        },
        {
          "at": "basic",
          "label": "scan() → UnsupportedOperation",
          "kind": "err",
          "note": "Fake methods that throw at runtime.",
          "vars": {
            "Fake_methods": "2 (scan, fax)"
          }
        },
        {
          "from": "client",
          "to": "fat",
          "label": "depends on whole Machine",
          "kind": "warn",
          "note": "A change to fax() forces PayslipService to rebuild and its mocks to grow.",
          "vars": {
            "Rebuilds": "on every fax change"
          }
        }
      ]
    },
    {
      "name": "Segregated",
      "steps": [
        {
          "from": "client",
          "to": "printer",
          "label": "depends on Printer only",
          "kind": "ok",
          "note": "The client sees exactly what it needs.",
          "vars": {
            "Client_needs": "print only"
          }
        },
        {
          "from": "basic",
          "to": "printer",
          "label": "implements Printer",
          "kind": "ok",
          "note": "No fake methods."
        },
        {
          "from": "office",
          "to": "scanner",
          "label": "implements Printer, Scanner, Fax",
          "note": "Richer devices implement several roles.",
          "vars": {
            "Office_roles": "Printer, Scanner, Fax"
          }
        },
        {
          "from": "client",
          "to": "office",
          "label": "also works (it's a Printer)",
          "kind": "ok",
          "note": "Any Printer can be injected."
        }
      ]
    }
  ]
};
