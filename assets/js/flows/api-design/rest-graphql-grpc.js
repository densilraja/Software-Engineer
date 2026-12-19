FLOWS["api-design/rest-graphql-grpc"] = {
  "title": "Which API style where, in the food app",
  "nodes": [
    {
      "id": "mob",
      "label": "Phones + web",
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
      "label": "order-service",
      "sub": "gRPC",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "s2",
      "label": "user-service",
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
      "name": "Outside and inside",
      "steps": [
        {
          "from": "mob",
          "to": "gw",
          "label": "REST / GraphQL",
          "note": "Clients use JSON over HTTPS that browsers and phones handle easily.",
          "vars": {
            "Outside": "REST/GraphQL",
            "Inside": "gRPC"
          }
        },
        {
          "from": "gw",
          "to": [
            "s1",
            "s2"
          ],
          "label": "gRPC fan out",
          "note": "Inside the data centre, services talk gRPC: binary, typed and fast.",
          "kind": "ok"
        }
      ]
    }
  ]
};
