FLOWS["zepto-flows/vendor-onboarding"] = {
  "title": "A new shop joins and lists a product",
  "nodes": [
    {
      "id": "shop",
      "label": "Shop owner",
      "sub": "applies",
      "icon": "🏪",
      "x": 100,
      "y": 260
    },
    {
      "id": "vsvc",
      "label": "VendorService",
      "sub": "register",
      "icon": "📝",
      "x": 330,
      "y": 120
    },
    {
      "id": "vrow",
      "label": "vendors",
      "sub": "PENDING",
      "icon": "🗄️",
      "x": 330,
      "y": 400
    },
    {
      "id": "admin",
      "label": "Admin",
      "sub": "reviews",
      "icon": "👑",
      "x": 600,
      "y": 120
    },
    {
      "id": "mail",
      "label": "Email",
      "sub": "after commit",
      "icon": "✉️",
      "x": 860,
      "y": 120
    },
    {
      "id": "psvc",
      "label": "ProductService",
      "sub": "owner check",
      "icon": "🧰",
      "x": 600,
      "y": 400
    },
    {
      "id": "cache",
      "label": "Redis cache",
      "sub": "products:byId",
      "icon": "⚡",
      "x": 860,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Apply and get approved",
      "steps": [
        {
          "from": "shop",
          "to": "vsvc",
          "label": "POST /vendors/register",
          "note": "User with role VENDOR plus a vendor row; GST and PAN must be unique."
        },
        {
          "from": "vsvc",
          "to": "vrow",
          "label": "status PENDING",
          "note": "The vendor exists but cannot log in yet."
        },
        {
          "from": "shop",
          "to": "vsvc",
          "label": "login",
          "note": "Rejected with 403 VENDOR_NOT_APPROVED.",
          "kind": "warn"
        },
        {
          "from": "admin",
          "to": "vrow",
          "label": "approve",
          "note": "Status APPROVED, approved_by and approved_at recorded.",
          "kind": "ok"
        },
        {
          "from": "admin",
          "to": "mail",
          "label": "vendor approved email",
          "note": "VendorStatusChangedEvent sends the email after commit."
        }
      ]
    },
    {
      "name": "List a product",
      "steps": [
        {
          "from": "shop",
          "to": "psvc",
          "label": "POST /manage/products",
          "note": "The vendor id comes from the token, not the request body."
        },
        {
          "from": "psvc",
          "to": "cache",
          "label": "evict products:byId",
          "note": "Any product write clears the cached copies so shoppers see fresh data.",
          "kind": "ok"
        }
      ]
    }
  ]
};
