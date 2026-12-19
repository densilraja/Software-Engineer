FLOWS["zepto-flows/payment-razorpay"] = {
  "title": "Pay for order ZPT-20261219-01J",
  "nodes": [
    {
      "id": "spa",
      "label": "SPA",
      "sub": "Checkout widget",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "api",
      "label": "PaymentService",
      "sub": "/payments",
      "icon": "💳",
      "x": 360,
      "y": 260
    },
    {
      "id": "rzp",
      "label": "Razorpay",
      "sub": "gateway",
      "icon": "🏦",
      "x": 660,
      "y": 100
    },
    {
      "id": "pay",
      "label": "payments",
      "sub": "CREATED",
      "icon": "🗄️",
      "x": 660,
      "y": 260
    },
    {
      "id": "hook",
      "label": "webhook_events",
      "sub": "event_id unique",
      "icon": "🪝",
      "x": 660,
      "y": 420
    },
    {
      "id": "order",
      "label": "Order + stock",
      "sub": "commit",
      "icon": "📋",
      "x": 900,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Pay and verify",
      "steps": [
        {
          "from": "spa",
          "to": "api",
          "label": "POST /payments",
          "note": "The customer starts payment for their order. Ownership and PENDING_PAYMENT are checked in a short transaction."
        },
        {
          "from": "api",
          "to": "rzp",
          "label": "create order 44900 paise",
          "note": "The amount comes from the order row, never the browser. No DB transaction is open during this call."
        },
        {
          "from": "api",
          "to": "pay",
          "label": "save CREATED",
          "note": "A second short transaction saves the payment with the Razorpay order id."
        },
        {
          "from": "rzp",
          "to": "spa",
          "label": "payment_id + signature",
          "note": "The customer pays in the widget; Razorpay returns a signature to the browser."
        },
        {
          "from": "spa",
          "to": "api",
          "label": "POST /payments/verify",
          "note": "The browser forwards the ids and signature."
        },
        {
          "at": "api",
          "label": "HMAC(order|payment)",
          "note": "The server recomputes the HMAC with the key secret and compares in constant time.",
          "kind": "ok",
          "code": "boolean valid = gateway.isPaymentSignatureValid(\n    request.razorpayOrderId(), request.razorpayPaymentId(), request.razorpaySignature());\nif (!valid) {\n  fail(payment, \"Signature verification failed\");\n  throw new PaymentException(ErrorCode.PAYMENT_VERIFICATION_FAILED,\n      \"Payment signature could not be verified\");\n}\nsucceed(payment, request.razorpayPaymentId(), request.razorpaySignature(), null);"
        },
        {
          "from": "api",
          "to": "order",
          "label": "PAYMENT_SUCCESS",
          "note": "The order moves on and the reserved stock is committed.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Webhook arrives too",
      "steps": [
        {
          "from": "rzp",
          "to": "api",
          "label": "payment.captured",
          "note": "Razorpay sends a signed webhook, maybe more than once."
        },
        {
          "from": "api",
          "to": "hook",
          "label": "insert event_id",
          "note": "First time: stored. A retry finds the id and returns 200 without doing anything.",
          "kind": "ok"
        },
        {
          "at": "pay",
          "label": "already SUCCESS",
          "note": "Even a new event id would be ignored because the payment is no longer CREATED."
        }
      ]
    },
    {
      "name": "Forged webhook",
      "steps": [
        {
          "from": "spa",
          "to": "api",
          "label": "fake webhook body",
          "note": "Someone posts a made-up captured event.",
          "kind": "err"
        },
        {
          "at": "api",
          "label": "400 INVALID_WEBHOOK_SIGNATURE",
          "note": "The HMAC with the webhook secret does not match; nothing is changed.",
          "kind": "warn"
        }
      ]
    }
  ]
};
