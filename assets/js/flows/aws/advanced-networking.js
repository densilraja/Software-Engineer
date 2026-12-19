FLOWS["aws/advanced-networking"] = {
  "title": "Transit Gateway hub vs PrivateLink service window",
  "nodes": [
    {
      "id": "v1",
      "label": "Orders VPC",
      "sub": "10.1.0.0/16",
      "icon": "☁️",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "tgw",
      "label": "Transit Gateway",
      "sub": "central hub",
      "icon": "🔀",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "v2",
      "label": "Shared VPC",
      "sub": "10.2.0.0/16",
      "icon": "☁️",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "pl",
      "label": "PrivateLink",
      "sub": "1-way NLB",
      "icon": "🔒",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Private routing",
      "steps": [
        {
          "from": "v1",
          "to": "tgw",
          "label": "private IP",
          "note": "Orders VPC sends traffic to Transit Gateway hub.",
          "vars": {
            "Internet": "Bypassed"
          }
        },
        {
          "from": "tgw",
          "to": "v2",
          "label": "route to Shared",
          "kind": "ok",
          "note": "Transit Gateway routes across 15 VPCs cleanly.",
          "vars": {
            "Mesh": "Hub-spoke"
          }
        },
        {
          "from": "v1",
          "to": "pl",
          "label": "PrivateLink call",
          "kind": "ok",
          "note": "Calls partner payments NLB privately even if CIDRs overlap.",
          "vars": {
            "Exposure": "1 service"
          }
        }
      ]
    }
  ]
};
