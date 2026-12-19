FLOWS["backend-patterns/multi-tenancy"] = {
  "title": "PostgreSQL RLS enforcing tenant isolation",
  "nodes": [
    {
      "id": "ta",
      "label": "Tenant A JWT",
      "sub": "tenant=acme",
      "icon": "🏢",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "api",
      "label": "SaaS API",
      "sub": "SET LOCAL tenant",
      "icon": "☕",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "rls",
      "label": "Postgres RLS",
      "sub": "auto WHERE filter",
      "icon": "🛡️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "tb",
      "label": "Tenant B rows",
      "sub": "hidden!",
      "icon": "🔒",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Enforce RLS",
      "steps": [
        {
          "from": "ta",
          "to": "api",
          "label": "GET /invoices",
          "note": "JWT carries tenant_id = acme.",
          "vars": {
            "Tenant": "acme"
          }
        },
        {
          "from": "api",
          "to": "rls",
          "label": "SET LOCAL + SELECT",
          "note": "App sets transaction tenant before running SQL.",
          "vars": {
            "RLS": "Active"
          }
        },
        {
          "at": "rls",
          "label": "return acme only",
          "kind": "ok",
          "note": "Tenant B rows are invisible even without a manual WHERE clause.",
          "vars": {
            "Leaked_Rows": "0"
          }
        }
      ]
    }
  ]
};
