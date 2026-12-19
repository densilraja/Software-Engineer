FLOWS["lld/adapter"] = {
  "title": "Our PaymentGateway interface adapted to a vendor SDK",
  "nodes": [
    {
      "id": "checkout",
      "label": "CheckoutService",
      "sub": "uses PaymentGateway",
      "icon": "🛒",
      "w": 190,
      "x": 130,
      "y": 250
    },
    {
      "id": "iface",
      "label": "PaymentGateway",
      "sub": "charge(Money, token)",
      "icon": "🔌",
      "w": 190,
      "x": 440,
      "y": 100
    },
    {
      "id": "adapter",
      "label": "StripePaymentAdapter",
      "sub": "translates",
      "icon": "🔁",
      "w": 210,
      "x": 440,
      "y": 380
    },
    {
      "id": "sdk",
      "label": "StripeClient SDK",
      "sub": "createCharge(paise, cur, src, meta)",
      "icon": "📦",
      "w": 240,
      "x": 820,
      "y": 380
    },
    {
      "id": "rzp",
      "label": "RazorpayAdapter",
      "sub": "future swap",
      "icon": "🔁",
      "w": 180,
      "x": 820,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "Charge",
      "steps": [
        {
          "from": "checkout",
          "to": "iface",
          "label": "charge(₹499, tok_123)",
          "note": "The service speaks our domain language.",
          "vars": {
            "Amount": "₹499"
          }
        },
        {
          "from": "iface",
          "to": "adapter",
          "label": "implemented by",
          "note": "The adapter implements our interface."
        },
        {
          "from": "adapter",
          "to": "sdk",
          "label": "createCharge(49900, \"INR\", tok_123, {})",
          "note": "It converts Money to paise and fills vendor-specific arguments.",
          "vars": {
            "Vendor_amount": "49900 paise"
          }
        },
        {
          "from": "sdk",
          "to": "adapter",
          "label": "StripeCharge{succeeded}",
          "kind": "ok",
          "note": "The vendor returns its own type."
        },
        {
          "from": "adapter",
          "to": "checkout",
          "label": "PaymentResult.ok(id)",
          "kind": "ok",
          "note": "Translated back; no Stripe types leak into the domain.",
          "vars": {
            "Result": "ok, charge id returned"
          }
        }
      ]
    },
    {
      "name": "Swap vendor",
      "steps": [
        {
          "from": "rzp",
          "to": "iface",
          "label": "implements PaymentGateway",
          "note": "A new adapter for another provider."
        },
        {
          "from": "checkout",
          "to": "rzp",
          "label": "same calls",
          "kind": "ok",
          "note": "CheckoutService code doesn't change; only configuration selects the adapter.",
          "vars": {
            "Checkout_changes": "0 lines"
          }
        }
      ]
    }
  ]
};
