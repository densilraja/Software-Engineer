FLOWS["zepto-architecture/api-reference"] = {
  "title": "Which role reaches which part of the API",
  "nodes": [
    {
      "id": "guest",
      "label": "Guest",
      "sub": "no token",
      "icon": "👤",
      "x": 100,
      "y": 90
    },
    {
      "id": "cust",
      "label": "Customer",
      "sub": "role USER",
      "icon": "🧑",
      "x": 100,
      "y": 210
    },
    {
      "id": "vend",
      "label": "Vendor",
      "sub": "role VENDOR",
      "icon": "🏪",
      "x": 100,
      "y": 330
    },
    {
      "id": "admin",
      "label": "Admin",
      "sub": "role ADMIN",
      "icon": "👑",
      "x": 100,
      "y": 450
    },
    {
      "id": "pub",
      "label": "/auth, /products",
      "sub": "public",
      "icon": "🌍",
      "x": 520,
      "y": 90
    },
    {
      "id": "me",
      "label": "/cart /orders /payments",
      "sub": "USER",
      "icon": "🛒",
      "x": 520,
      "y": 210,
      "w": 180
    },
    {
      "id": "manage",
      "label": "/manage/**",
      "sub": "VENDOR, ADMIN",
      "icon": "🧰",
      "x": 520,
      "y": 330
    },
    {
      "id": "adm",
      "label": "/admin/**",
      "sub": "ADMIN only",
      "icon": "🔐",
      "x": 520,
      "y": 450
    },
    {
      "id": "svc",
      "label": "Service checks",
      "sub": "ownership",
      "icon": "⚙️",
      "x": 860,
      "y": 270
    }
  ],
  "scenarios": [
    {
      "name": "Allowed",
      "steps": [
        {
          "from": "guest",
          "to": "pub",
          "label": "GET /products",
          "note": "Catalogue and auth endpoints need no token."
        },
        {
          "from": "cust",
          "to": "me",
          "label": "POST /orders",
          "note": "A customer token unlocks cart, orders, payments and tracking."
        },
        {
          "from": "vend",
          "to": "manage",
          "label": "PUT /manage/inventory",
          "note": "Vendors manage their own products and stock once approved."
        },
        {
          "from": "admin",
          "to": "adm",
          "label": "POST /admin/vendors/7/approve",
          "note": "Admin routes are protected twice: URL rule and @PreAuthorize."
        },
        {
          "from": "manage",
          "to": "svc",
          "label": "is it my product?",
          "note": "The service checks the product's vendor matches the caller. Not yours means 404.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Blocked",
      "steps": [
        {
          "from": "cust",
          "to": "adm",
          "label": "GET /admin/users",
          "note": "A customer token on an admin route gets 403 from the URL rule before any controller runs.",
          "kind": "err"
        },
        {
          "from": "guest",
          "to": "me",
          "label": "GET /cart",
          "note": "No token on a protected route returns 401 with a problem body.",
          "kind": "err"
        }
      ]
    }
  ]
};
