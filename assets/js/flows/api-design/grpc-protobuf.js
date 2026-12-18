FLOWS["api-design/grpc-protobuf"] = {
  "title": "gRPC binary call over HTTP/2",
  "nodes": [
    {
      "id": "a",
      "label": "Order Svc",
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
      "label": "Inventory Svc",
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
          "label": "encode proto",
          "note": "Struct is serialized to compact binary using field tags 1, 2."
        },
        {
          "from": "h2",
          "to": "b",
          "label": "Reserve()",
          "note": "Multiplexed over a single persistent HTTP/2 stream."
        },
        {
          "from": "b",
          "to": "a",
          "label": "ok=true (2 ms)",
          "kind": "ok",
          "note": "Low latency and minimal CPU parsing overhead."
        }
      ]
    }
  ]
};
