FLOWS["aws/finops-cost"] = {
  "title": "Eliminating NAT Gateway charges with an S3 Gateway Endpoint",
  "nodes": [
    {
      "id": "pod",
      "label": "Private Pod",
      "sub": "10 TB/mo to S3",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "nat",
      "label": "NAT Gateway",
      "sub": "$450/mo fee!",
      "icon": "💸",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "s3",
      "label": "Amazon S3",
      "sub": "same region",
      "icon": "🪣",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "vpce",
      "label": "S3 VPC Endpoint",
      "sub": "$0/mo FREE",
      "icon": "⚡",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Via NAT ($$$)",
      "steps": [
        {
          "from": "pod",
          "to": "nat",
          "label": "10 TB traffic",
          "kind": "err",
          "note": "Private subnet routes S3 traffic out via NAT Gateway.",
          "vars": {
            "Monthly_Cost": "$450"
          }
        },
        {
          "from": "nat",
          "to": "s3",
          "label": "$0.045/GB",
          "kind": "err",
          "note": "Paying per-GB processing fee just to reach S3 in the same region.",
          "vars": {
            "Egress": "Paid"
          }
        }
      ]
    },
    {
      "name": "Via S3 Endpoint ($0)",
      "steps": [
        {
          "from": "pod",
          "to": "vpce",
          "label": "route table rule",
          "kind": "ok",
          "note": "S3 Gateway Endpoint routes privately inside AWS backbone.",
          "vars": {
            "Monthly_Cost": "$0"
          }
        },
        {
          "from": "vpce",
          "to": "s3",
          "label": "direct + free",
          "kind": "ok",
          "note": "Zero NAT fee, lower latency, and stays off public internet.",
          "vars": {
            "Savings": "100%"
          }
        }
      ]
    }
  ]
};
