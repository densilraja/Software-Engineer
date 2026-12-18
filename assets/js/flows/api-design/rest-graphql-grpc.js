FLOWS["api-design/rest-graphql-grpc"] = {
  "title": "Hybrid API architecture",
  "nodes": [
    {
      "id": "mob",
      "label": "Mobile / Web",
      "sub": "external",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "gw",
      "label": "Gateway / BFF",
      "sub": "REST / GraphQL",
      "icon": "🔀",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "s1",
      "label": "Orders",
      "sub": "gRPC",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "s2",
      "label": "Users",
      "sub": "gRPC",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "External + internal",
      "steps": [
        {
          "from": "mob",
          "to": "gw",
          "label": "REST / GraphQL",
          "note": "Browser-friendly JSON contract at the edge."
        },
        {
          "from": "gw",
          "to": [
            "s1",
            "s2"
          ],
          "label": "gRPC fan-out",
          "kind": "ok",
          "note": "Fast binary HTTP/2 calls between internal services."
        }
      ]
    }
  ]
};
