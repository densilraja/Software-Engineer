FLOWS["zepto-architecture"] = {
  "title": "The whole app in one picture",
  "nodes": [
    {
      "id": "user",
      "label": "Customer",
      "sub": "React SPA",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "nginx",
      "label": "nginx",
      "sub": "same origin proxy",
      "icon": "🌐",
      "x": 300,
      "y": 260
    },
    {
      "id": "api",
      "label": "Spring Boot API",
      "sub": "/api/v1",
      "icon": "🍃",
      "x": 500,
      "y": 260,
      "w": 170
    },
    {
      "id": "mysql",
      "label": "MySQL 8.4",
      "sub": "source of truth",
      "icon": "🗄️",
      "x": 760,
      "y": 100
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "cache + limits",
      "icon": "⚡",
      "x": 760,
      "y": 230
    },
    {
      "id": "rzp",
      "label": "Razorpay",
      "sub": "payments",
      "icon": "💳",
      "x": 760,
      "y": 360
    },
    {
      "id": "mail",
      "label": "SMTP / Mailpit",
      "sub": "emails",
      "icon": "✉️",
      "x": 760,
      "y": 470
    },
    {
      "id": "vendor",
      "label": "Vendor / Admin",
      "sub": "staff console",
      "icon": "🏪",
      "x": 300,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "A customer order",
      "steps": [
        {
          "from": "user",
          "to": "nginx",
          "label": "GET /products",
          "note": "The shopper opens the app. nginx serves the React build and forwards every /api call to the backend, so the browser only ever talks to one origin."
        },
        {
          "from": "nginx",
          "to": "api",
          "label": "proxy /api",
          "note": "nginx adds X-Forwarded-For and X-Forwarded-Proto so the backend sees the real client IP for rate limiting."
        },
        {
          "from": "api",
          "to": "redis",
          "label": "cache hit?",
          "note": "Product and category reads go through Spring Cache. With Redis enabled a hit skips MySQL completely."
        },
        {
          "from": "api",
          "to": "mysql",
          "label": "SELECT ... FOR UPDATE",
          "note": "When the order is placed, inventory rows are locked, stock is reserved and the order row is written in one transaction.",
          "kind": "ok"
        },
        {
          "from": "api",
          "to": "rzp",
          "label": "create order",
          "note": "The backend creates a Razorpay order for the server-computed amount. The browser never sends a price."
        },
        {
          "from": "rzp",
          "to": "api",
          "label": "webhook payment.captured",
          "note": "Razorpay confirms the payment. The signature is checked and the event id is stored so a retry is ignored.",
          "kind": "ok"
        },
        {
          "from": "api",
          "to": "mail",
          "label": "order + payment email",
          "note": "After the transaction commits, async listeners send emails. A mail failure can never roll back an order."
        }
      ]
    },
    {
      "name": "Staff side",
      "steps": [
        {
          "from": "vendor",
          "to": "nginx",
          "label": "PUT /manage/inventory",
          "note": "A vendor updates stock from the staff console. The same API serves every role; @PreAuthorize decides who may call what."
        },
        {
          "from": "nginx",
          "to": "api",
          "label": "JWT role = VENDOR",
          "note": "The JWT filter puts the user and role into the security context, then the service checks the vendor owns the product."
        },
        {
          "from": "api",
          "to": "mysql",
          "label": "lock + update",
          "note": "Stock updates also take the row lock, so a vendor edit cannot race a customer checkout.",
          "kind": "ok"
        }
      ]
    }
  ]
};
