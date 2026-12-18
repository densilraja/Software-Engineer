FLOWS["spring-cloud/openfeign"] = {
  "title": "An interface becomes an HTTP client",
  "nodes": [
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "calls interface",
      "icon": "☕",
      "x": 120,
      "y": 260
    },
    {
      "id": "feign",
      "label": "Feign proxy",
      "sub": "@FeignClient",
      "icon": "🪄",
      "x": 360,
      "y": 260
    },
    {
      "id": "lb",
      "label": "LoadBalancer",
      "sub": "picks instance",
      "icon": "⚖️",
      "x": 600,
      "y": 120
    },
    {
      "id": "pay",
      "label": "payment-service",
      "sub": "REST API",
      "icon": "💳",
      "x": 860,
      "y": 260,
      "w": 160
    },
    {
      "id": "decoder",
      "label": "ErrorDecoder",
      "sub": "maps 4xx/5xx",
      "icon": "🧯",
      "x": 600,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Successful call",
      "steps": [
        {
          "from": "svc",
          "to": "feign",
          "label": "payments.charge(req)",
          "note": "You call a Java method on an interface.",
          "code": "PaymentResponse r = paymentClient.charge(new ChargeRequest(orderId, amount));"
        },
        {
          "from": "feign",
          "to": "lb",
          "label": "name: payment-service",
          "note": "Feign builds the HTTP request from annotations and asks the load balancer for an instance."
        },
        {
          "from": "lb",
          "to": "pay",
          "label": "POST /payments",
          "note": "The JSON request goes to one instance."
        },
        {
          "from": "pay",
          "to": "feign",
          "label": "201 + JSON",
          "kind": "ok",
          "note": "The response body is decoded into PaymentResponse."
        }
      ]
    },
    {
      "name": "Error response",
      "steps": [
        {
          "from": "pay",
          "to": "feign",
          "label": "402 Payment Required",
          "kind": "warn",
          "note": "The service rejects the card."
        },
        {
          "from": "feign",
          "to": "decoder",
          "label": "decode error",
          "note": "A custom ErrorDecoder turns status codes into your own exceptions."
        },
        {
          "from": "decoder",
          "to": "svc",
          "label": "CardDeclinedException",
          "kind": "err",
          "note": "The caller handles a meaningful exception instead of a raw HTTP error."
        }
      ]
    }
  ]
};
