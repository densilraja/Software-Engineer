FLOWS["zepto-architecture/code-structure"] = {
  "title": "Who may call whom inside the backend",
  "nodes": [
    {
      "id": "ctrl",
      "label": "OrderController",
      "sub": "HTTP",
      "icon": "🎛️",
      "x": 120,
      "y": 260
    },
    {
      "id": "osvc",
      "label": "OrderService",
      "sub": "interface",
      "icon": "⚙️",
      "x": 340,
      "y": 260
    },
    {
      "id": "inv",
      "label": "InventoryService",
      "sub": "reserve()",
      "icon": "📦",
      "x": 600,
      "y": 100
    },
    {
      "id": "cpn",
      "label": "CouponService",
      "sub": "redeem()",
      "icon": "🏷️",
      "x": 600,
      "y": 220
    },
    {
      "id": "cart",
      "label": "CartService",
      "sub": "requireNonEmptyCart",
      "icon": "🛒",
      "x": 600,
      "y": 340,
      "w": 170
    },
    {
      "id": "repo",
      "label": "OrderRepository",
      "sub": "Spring Data",
      "icon": "🗄️",
      "x": 340,
      "y": 440
    },
    {
      "id": "events",
      "label": "Event publisher",
      "sub": "Spring events",
      "icon": "📣",
      "x": 860,
      "y": 260
    },
    {
      "id": "invrepo",
      "label": "InventoryRepository",
      "sub": "owned by inventory",
      "icon": "🔒",
      "x": 860,
      "y": 100,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "The allowed paths",
      "steps": [
        {
          "from": "ctrl",
          "to": "osvc",
          "label": "placeOrder()",
          "note": "The controller only knows the service interface of its own feature."
        },
        {
          "from": "osvc",
          "to": "cart",
          "label": "cart for user",
          "note": "Order asks the cart feature for the cart through CartService, never CartRepository."
        },
        {
          "from": "osvc",
          "to": "inv",
          "label": "reserve(lines)",
          "note": "Inventory is another feature, so order calls its service. reserve() is MANDATORY propagation: it must run inside the caller's transaction."
        },
        {
          "from": "inv",
          "to": "invrepo",
          "label": "lockByProductIds",
          "note": "Only the inventory feature touches its own repository.",
          "kind": "ok"
        },
        {
          "from": "osvc",
          "to": "cpn",
          "label": "redeem(code)",
          "note": "Coupon usage is checked and incremented inside the same transaction."
        },
        {
          "from": "osvc",
          "to": "repo",
          "label": "save(order)",
          "note": "Order writes through its own repository.",
          "kind": "ok"
        },
        {
          "from": "osvc",
          "to": "events",
          "label": "OrderPlacedEvent",
          "note": "Other features (notification, stream) react to events instead of being called directly. Order does not know email exists."
        }
      ]
    },
    {
      "name": "A rule violation",
      "steps": [
        {
          "from": "osvc",
          "to": "invrepo",
          "label": "direct repo call?",
          "note": "Not allowed. It would skip the locking and status rules that live in InventoryService. Code review and package boundaries stop this.",
          "kind": "err"
        }
      ]
    }
  ]
};
