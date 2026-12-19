FLOWS["lld/abstract-factory"] = {
  "title": "Getting a matching family of payment objects",
  "nodes": [
    {
      "id": "client",
      "label": "CheckoutService",
      "sub": "uses interfaces only",
      "icon": "🛒",
      "x": 110,
      "y": 260,
      "w": 180
    },
    {
      "id": "cfg",
      "label": "Config",
      "sub": "provider=razorpay",
      "icon": "⚙️",
      "x": 110,
      "y": 450,
      "w": 160
    },
    {
      "id": "factory",
      "label": "PaymentProviderFactory",
      "sub": "interface",
      "icon": "🏭",
      "x": 430,
      "y": 260,
      "w": 220
    },
    {
      "id": "rz",
      "label": "RazorpayFactory",
      "sub": "family 1",
      "icon": "🟦",
      "x": 760,
      "y": 140,
      "w": 170
    },
    {
      "id": "st",
      "label": "StripeFactory",
      "sub": "family 2",
      "icon": "🟪",
      "x": 760,
      "y": 400,
      "w": 170
    },
    {
      "id": "prod",
      "label": "Client + Refunds + Webhook verifier",
      "sub": "all Razorpay",
      "icon": "📦",
      "x": 430,
      "y": 450,
      "w": 290
    }
  ],
  "scenarios": [
    {
      "name": "Build a family",
      "steps": [
        {
          "from": "cfg",
          "to": "client",
          "label": "provider = razorpay",
          "note": "At startup the config says which provider this deployment uses.",
          "vars": {
            "Provider": "Razorpay"
          }
        },
        {
          "from": "client",
          "to": "factory",
          "label": "factory for razorpay",
          "note": "The client asks for a factory through the interface."
        },
        {
          "from": "factory",
          "to": "rz",
          "label": "RazorpayFactory",
          "kind": "ok",
          "note": "The concrete factory for that family is chosen."
        },
        {
          "from": "rz",
          "to": "prod",
          "label": "createClient(), createRefunds(), createVerifier()",
          "kind": "ok",
          "note": "Every object it makes belongs to the same provider, so you can never mix a Razorpay client with a Stripe webhook verifier by mistake.",
          "vars": {
            "Family": "Razorpay client, refunds, verifier"
          }
        },
        {
          "from": "prod",
          "to": "client",
          "label": "use via interfaces",
          "kind": "ok",
          "note": "CheckoutService only sees PaymentClient, RefundClient and WebhookVerifier.",
          "vars": {
            "Checkout_knows": "interfaces only"
          }
        },
        {
          "from": "factory",
          "to": "st",
          "label": "switch to Stripe",
          "kind": "warn",
          "note": "Changing provider means changing one config value. CheckoutService code stays the same.",
          "vars": {
            "Provider": "Stripe (1 config change)"
          }
        }
      ]
    }
  ]
};
