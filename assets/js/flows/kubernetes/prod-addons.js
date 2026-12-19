FLOWS["kubernetes/prod-addons"] = {
  "title": "Pod accessing S3 with AWS IRSA (zero static keys)",
  "nodes": [
    {
      "id": "pod",
      "label": "invoice-pod",
      "sub": "ServiceAccount",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "sts",
      "label": "AWS STS",
      "sub": "OIDC verify",
      "icon": "🔑",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "s3",
      "label": "S3 Bucket",
      "sub": "invoices/",
      "icon": "🪣",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "kp",
      "label": "Karpenter",
      "sub": "adds Spot node",
      "icon": "⚡",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Keyless S3 upload",
      "steps": [
        {
          "from": "pod",
          "to": "sts",
          "label": "projected JWT",
          "note": "Pod sends its Kubernetes ServiceAccount OIDC token to AWS STS.",
          "vars": {
            "Static_Keys": "0"
          }
        },
        {
          "from": "sts",
          "to": "pod",
          "label": "temp creds (1h)",
          "kind": "ok",
          "note": "STS returns short-lived credentials scoped only to invoice-s3-role.",
          "vars": {
            "Auth": "IAM Role"
          }
        },
        {
          "from": "pod",
          "to": "s3",
          "label": "PUT receipt.pdf",
          "kind": "ok",
          "note": "Uploads receipt safely; no other pod on the node can access S3.",
          "vars": {
            "Upload": "200 OK"
          }
        }
      ]
    }
  ]
};
