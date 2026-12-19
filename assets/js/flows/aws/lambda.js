FLOWS["aws/lambda"] = {
  "title": "Resizing dish photos with Lambda",
  "nodes": [
    {
      "id": "s3",
      "label": "S3 upload",
      "sub": "ObjectCreated",
      "icon": "🪣",
      "x": 90,
      "y": 110
    },
    {
      "id": "apigw",
      "label": "API Gateway",
      "sub": "sync call",
      "icon": "🚪",
      "x": 90,
      "y": 360
    },
    {
      "id": "svc",
      "label": "Lambda service",
      "sub": "router",
      "icon": "λ",
      "w": 160,
      "x": 340,
      "y": 240
    },
    {
      "id": "env1",
      "label": "Environment 1",
      "sub": "warm after init",
      "icon": "📦",
      "w": 160,
      "x": 620,
      "y": 90
    },
    {
      "id": "env2",
      "label": "Environment 2",
      "sub": "new (cold)",
      "icon": "📦",
      "w": 160,
      "x": 620,
      "y": 240
    },
    {
      "id": "env3",
      "label": "Environment 3",
      "sub": "new (cold)",
      "icon": "📦",
      "w": 160,
      "x": 620,
      "y": 390
    },
    {
      "id": "cw",
      "label": "CloudWatch Logs",
      "sub": "per env stream",
      "icon": "📜",
      "w": 170,
      "x": 880,
      "y": 240
    }
  ],
  "scenarios": [
    {
      "name": "Cold vs warm",
      "steps": [
        {
          "from": "s3",
          "to": "svc",
          "label": "event: cat.jpg",
          "note": "An async event invokes the function."
        },
        {
          "from": "svc",
          "to": "env1",
          "label": "no warm env → create",
          "kind": "warn",
          "note": "Cold start: download code, start JVM, run static init (~1–3 s for Java without SnapStart).",
          "code": "static final S3Client s3 = S3Client.create(); // runs once",
          "vars": {
            "Cold_start": "1.8 s"
          }
        },
        {
          "at": "env1",
          "label": "handler() 120 ms",
          "kind": "ok",
          "note": "The handler resizes the image.",
          "vars": {
            "Handler": "120 ms"
          }
        },
        {
          "from": "env1",
          "to": "cw",
          "label": "logs",
          "note": "Each environment writes its own log stream."
        },
        {
          "from": "s3",
          "to": "svc",
          "label": "event: dog.jpg",
          "note": "Another event arrives a few seconds later."
        },
        {
          "from": "svc",
          "to": "env1",
          "label": "reuse warm env",
          "kind": "ok",
          "note": "No init this time: the S3 client and other statics are already there.",
          "vars": {
            "Cold_start": "none (warm)"
          }
        }
      ]
    },
    {
      "name": "Scale out",
      "steps": [
        {
          "from": "apigw",
          "to": "svc",
          "label": "3 concurrent requests",
          "note": "Each environment handles one request at a time."
        },
        {
          "from": "svc",
          "to": "env1",
          "label": "request A",
          "note": "The warm environment takes one."
        },
        {
          "from": "svc",
          "to": [
            "env2",
            "env3"
          ],
          "label": "requests B, C (cold)",
          "kind": "warn",
          "note": "Two new environments are created in parallel.",
          "vars": {
            "Environments": "3"
          }
        },
        {
          "from": "svc",
          "to": "apigw",
          "label": "3 responses",
          "kind": "ok",
          "note": "Concurrency = 3.",
          "vars": {
            "Concurrency": "3"
          }
        }
      ]
    }
  ]
};
