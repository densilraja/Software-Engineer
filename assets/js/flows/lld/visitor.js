FLOWS["lld/visitor"] = {
  "title": "Adding a new operation without touching the item classes",
  "nodes": [
    {
      "id": "cart",
      "label": "Cart",
      "sub": "list of items",
      "icon": "🛒",
      "x": 110,
      "y": 260,
      "w": 140
    },
    {
      "id": "book",
      "label": "Book",
      "sub": "accept(v)",
      "icon": "📚",
      "x": 400,
      "y": 90,
      "w": 140
    },
    {
      "id": "elec",
      "label": "Electronics",
      "sub": "accept(v)",
      "icon": "📱",
      "x": 400,
      "y": 260,
      "w": 150
    },
    {
      "id": "food",
      "label": "Grocery",
      "sub": "accept(v)",
      "icon": "🥦",
      "x": 400,
      "y": 430,
      "w": 140
    },
    {
      "id": "gst",
      "label": "GstVisitor",
      "sub": "visit(Book) 0%, visit(Electronics) 18%…",
      "icon": "🧾",
      "x": 780,
      "y": 170,
      "w": 260
    },
    {
      "id": "ship",
      "label": "ShippingVisitor",
      "sub": "new operation, no item changes",
      "icon": "🚚",
      "x": 780,
      "y": 380,
      "w": 260
    }
  ],
  "scenarios": [
    {
      "name": "Compute GST",
      "steps": [
        {
          "from": "cart",
          "to": "book",
          "label": "accept(gst)",
          "note": "The cart walks its items and hands each one the same visitor."
        },
        {
          "from": "book",
          "to": "gst",
          "label": "v.visit(this)",
          "kind": "ok",
          "note": "The book calls visit with itself, so Java picks visit(Book). That second call is the double dispatch.",
          "vars": {
            "Book_GST": "0%"
          }
        },
        {
          "from": "elec",
          "to": "gst",
          "label": "v.visit(this)",
          "kind": "ok",
          "note": "Electronics gets 18% GST.",
          "vars": {
            "Electronics_GST": "18%"
          }
        },
        {
          "from": "food",
          "to": "gst",
          "label": "v.visit(this)",
          "kind": "ok",
          "note": "Fresh groceries get 0%.",
          "vars": {
            "Groceries_GST": "0%"
          }
        },
        {
          "from": "cart",
          "to": "ship",
          "label": "accept(shipping)",
          "note": "A new operation (shipping cost) is a new visitor class. Book, Electronics and Grocery don't change.",
          "vars": {
            "New_operation": "shipping, no item changes"
          }
        },
        {
          "at": "gst",
          "label": "new item type?",
          "kind": "warn",
          "note": "The trade-off: adding a new item type means adding a method to every visitor."
        }
      ]
    }
  ]
};
