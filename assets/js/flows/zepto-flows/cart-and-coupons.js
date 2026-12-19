FLOWS["zepto-flows/cart-and-coupons"] = {
  "title": "Cart, coupon and the race for its last use",
  "nodes": [
    {
      "id": "u1",
      "label": "Customer A",
      "sub": "cart ₹650",
      "icon": "🧑",
      "x": 100,
      "y": 130
    },
    {
      "id": "u2",
      "label": "Customer B",
      "sub": "cart ₹300",
      "icon": "👩",
      "x": 100,
      "y": 390
    },
    {
      "id": "cart",
      "label": "CartService",
      "sub": "evaluate",
      "icon": "🛒",
      "x": 360,
      "y": 130
    },
    {
      "id": "order",
      "label": "OrderService",
      "sub": "redeem",
      "icon": "📋",
      "x": 360,
      "y": 390
    },
    {
      "id": "coupon",
      "label": "coupons row",
      "sub": "times_used 99/100",
      "icon": "🏷️",
      "x": 680,
      "y": 260,
      "w": 170
    },
    {
      "id": "red",
      "label": "coupon_redemptions",
      "sub": "per user count",
      "icon": "🧾",
      "x": 900,
      "y": 390,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Apply in the cart",
      "steps": [
        {
          "from": "u1",
          "to": "cart",
          "label": "POST /cart/coupon SAVE20",
          "note": "The cart checks active, expiry, min order and per-user limit. 20% of 650 is 130, capped at 100."
        },
        {
          "from": "cart",
          "to": "coupon",
          "label": "read only",
          "note": "No lock and nothing used up; the code is saved on the cart.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Checkout race for the last use",
      "steps": [
        {
          "from": "u1",
          "to": "order",
          "label": "place order",
          "note": "Customer A checks out."
        },
        {
          "from": "order",
          "to": "coupon",
          "label": "FOR UPDATE: 99 -> 100",
          "note": "A's transaction locks the coupon row and uses the last redemption.",
          "kind": "ok"
        },
        {
          "from": "order",
          "to": "red",
          "label": "insert redemption",
          "note": "One row per order, unique on order_id."
        },
        {
          "from": "u2",
          "to": "order",
          "label": "place order",
          "note": "Customer B checks out a moment later and waits on the row lock."
        },
        {
          "from": "order",
          "to": "coupon",
          "label": "100/100 exhausted",
          "note": "B gets the lock after A commits and sees the limit is reached.",
          "kind": "err"
        },
        {
          "from": "order",
          "to": "u2",
          "label": "422 COUPON_NOT_APPLICABLE",
          "note": "B's whole transaction rolls back, including the stock reservation.",
          "kind": "warn"
        }
      ]
    }
  ]
};
