FLOWS["spring-cloud/openfeign"] = {
  "title": "order-service charges Ravi with a Feign client",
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
          "label": "payments.charge(₹598, #48213)",
          "note": "A normal Java method call on an interface.",
          "vars": {
            "Result": "-"
          },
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
          "note": "JSON goes to one instance."
        },
        {
          "from": "pay",
          "to": "feign",
          "label": "201 + JSON",
          "note": "The response becomes a PaymentResponse object.",
          "kind": "ok",
          "vars": {
            "Result": "PAID"
          }
        }
      ]
    },
    {
      "name": "Card declined",
      "steps": [
        {
          "from": "pay",
          "to": "feign",
          "label": "402 Payment Required",
          "note": "Ravi's card is declined.",
          "vars": {
            "Result": "-"
          }
        },
        {
          "from": "feign",
          "to": "decoder",
          "label": "decode error",
          "note": "A custom ErrorDecoder maps 402 to a business exception."
        },
        {
          "from": "decoder",
          "to": "svc",
          "label": "CardDeclinedException",
          "note": "The service shows \"Card declined, try UPI\" instead of a raw HTTP error.",
          "kind": "ok",
          "vars": {
            "Result": "CARD_DECLINED"
          }
        }
      ]
    }
  ]
};
