FLOWS["aws/iam"] = {
  "title": "order-service on EC2 reads invoice PDFs from S3 with a role",
  "nodes": [
    {
      "id": "app",
      "label": "App on EC2",
      "sub": "AWS SDK",
      "icon": "🖥️",
      "w": 160,
      "x": 110,
      "y": 110
    },
    {
      "id": "imds",
      "label": "Instance metadata",
      "sub": "IMDSv2",
      "icon": "🔖",
      "w": 180,
      "x": 110,
      "y": 300
    },
    {
      "id": "sts",
      "label": "STS",
      "sub": "temporary credentials",
      "icon": "🎟️",
      "w": 180,
      "x": 110,
      "y": 460
    },
    {
      "id": "role",
      "label": "IAM role",
      "sub": "orders-app",
      "icon": "🎭",
      "w": 160,
      "x": 400,
      "y": 380
    },
    {
      "id": "s3api",
      "label": "S3 API",
      "sub": "GetObject",
      "icon": "🪣",
      "w": 150,
      "x": 400,
      "y": 110
    },
    {
      "id": "iam",
      "label": "IAM evaluation",
      "sub": "deny → SCP → allow",
      "icon": "⚖️",
      "w": 190,
      "x": 680,
      "y": 110
    },
    {
      "id": "policy",
      "label": "Role policy",
      "sub": "s3:GetObject on invoices/*",
      "icon": "📜",
      "w": 220,
      "x": 680,
      "y": 300
    },
    {
      "id": "bucket",
      "label": "Bucket policy",
      "sub": "deny non-TLS",
      "icon": "🧾",
      "w": 170,
      "x": 890,
      "y": 300
    },
    {
      "id": "data",
      "label": "invoice-42.pdf",
      "icon": "📄",
      "w": 160,
      "x": 880,
      "y": 460
    }
  ],
  "scenarios": [
    {
      "name": "Allowed call",
      "steps": [
        {
          "from": "app",
          "to": "imds",
          "label": "credentials?",
          "note": "The SDK's default credential chain asks the instance metadata service."
        },
        {
          "from": "imds",
          "to": "role",
          "label": "instance profile",
          "note": "The instance has an instance profile pointing to the role orders-app."
        },
        {
          "from": "role",
          "to": "sts",
          "label": "AssumeRole",
          "note": "STS issues temporary credentials (key, secret, session token) that expire and are rotated automatically."
        },
        {
          "from": "sts",
          "to": "app",
          "label": "temp creds (1h)",
          "kind": "ok",
          "note": "The SDK caches and refreshes them.",
          "vars": {
            "Creds": "temporary (1 h)"
          }
        },
        {
          "from": "app",
          "to": "s3api",
          "label": "GetObject invoices/42.pdf",
          "note": "Every AWS API call is signed with those credentials (SigV4)."
        },
        {
          "from": "s3api",
          "to": "iam",
          "label": "authorize?",
          "note": "IAM gathers every relevant policy: identity, resource, SCPs, boundaries."
        },
        {
          "from": "iam",
          "to": "bucket",
          "label": "explicit deny?",
          "note": "Any explicit Deny?"
        },
        {
          "from": "iam",
          "to": "policy",
          "label": "any allow?",
          "note": "Is there an Allow?"
        },
        {
          "from": "s3api",
          "to": "data",
          "label": "200 OK",
          "kind": "ok",
          "note": "Allowed: the object is returned.",
          "vars": {
            "Result": "200 OK"
          }
        }
      ]
    },
    {
      "name": "Denied call",
      "steps": [
        {
          "from": "app",
          "to": "s3api",
          "label": "DeleteObject invoices/42.pdf",
          "kind": "warn",
          "note": "A bug tries to delete an invoice.",
          "vars": {
            "Action": "DeleteObject"
          }
        },
        {
          "from": "s3api",
          "to": "iam",
          "label": "authorize?",
          "note": "Evaluation again."
        },
        {
          "from": "iam",
          "to": "policy",
          "label": "s3:DeleteObject?",
          "kind": "err",
          "note": "The role policy only allows GetObject."
        },
        {
          "from": "iam",
          "to": "app",
          "label": "403 AccessDenied",
          "kind": "err",
          "note": "Least privilege limited the blast radius of the bug.",
          "vars": {
            "Result": "403 AccessDenied"
          }
        }
      ]
    }
  ]
};
