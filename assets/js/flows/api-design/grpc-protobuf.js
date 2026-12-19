FLOWS["api-design/grpc-protobuf"] = {
  "title": "order-service asks restaurant-service to hold portions over gRPC",
  "nodes": [
    {
      "id": "a",
      "label": "order-service",
      "sub": "generated stub",
      "icon": "☕",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "h2",
      "label": "HTTP/2",
      "sub": "Protobuf bytes",
      "icon": "⚡",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "b",
      "label": "restaurant-service",
      "sub": "gRPC server",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Unary RPC",
      "steps": [
        {
          "from": "a",
          "to": "h2",
          "label": "encode HoldRequest",
          "note": "{restaurant 101, dish 9031, qty 2} becomes about 12 bytes of binary.",
          "vars": {
            "Size": "12 bytes",
            "Latency": "-"
          }
        },
        {
          "from": "h2",
          "to": "b",
          "label": "Hold()",
          "note": "Sent over one long lived HTTP/2 connection with many calls multiplexed."
        },
        {
          "from": "b",
          "to": "a",
          "label": "ok=true, 2 ms",
          "note": "Fast and cheap to parse. Good for busy internal calls.",
          "kind": "ok",
          "vars": {
            "Latency": "2 ms"
          }
        }
      ]
    }
  ]
};
