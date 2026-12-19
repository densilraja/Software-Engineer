FLOWS["zepto-platform/security-hardening"] = {
  "title": "Customer A tries to read Customer B's order",
  "nodes": [
    {
      "id": "a",
      "label": "Customer A",
      "sub": "valid token",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "url",
      "label": "URL rules",
      "sub": "authenticated",
      "icon": "🧱",
      "x": 330,
      "y": 260
    },
    {
      "id": "pre",
      "label": "@PreAuthorize",
      "sub": "role USER",
      "icon": "🛡️",
      "x": 540,
      "y": 260
    },
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "findByIdAndUserId",
      "icon": "⚙️",
      "x": 760,
      "y": 260,
      "w": 170
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "order 43 is B's",
      "icon": "🗄️",
      "x": 760,
      "y": 430
    },
    {
      "id": "adm",
      "label": "/admin/**",
      "sub": "ADMIN only",
      "icon": "🔐",
      "x": 330,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Guessing an id",
      "steps": [
        {
          "from": "a",
          "to": "url",
          "label": "GET /orders/43",
          "note": "A is logged in, so the URL rule passes."
        },
        {
          "from": "url",
          "to": "pre",
          "label": "role USER",
          "note": "Customers may call this endpoint, so the method rule passes too."
        },
        {
          "from": "pre",
          "to": "svc",
          "label": "getMine(A, 43)",
          "note": "The service always queries by id and owner together."
        },
        {
          "from": "svc",
          "to": "db",
          "label": "WHERE id=43 AND user_id=A",
          "note": "No row, because order 43 belongs to B."
        },
        {
          "from": "svc",
          "to": "a",
          "label": "404 RESOURCE_NOT_FOUND",
          "note": "Not 403: A cannot even tell that order 43 exists.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Wrong role",
      "steps": [
        {
          "from": "a",
          "to": "adm",
          "label": "GET /admin/users",
          "note": "A customer token on an admin route.",
          "kind": "err"
        },
        {
          "from": "adm",
          "to": "a",
          "label": "403 ACCESS_DENIED",
          "note": "Blocked by the URL rule before any controller code runs.",
          "kind": "warn"
        }
      ]
    }
  ]
};
