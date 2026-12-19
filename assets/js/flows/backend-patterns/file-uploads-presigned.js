FLOWS["backend-patterns/file-uploads-presigned"] = {
  "title": "Direct browser-to-S3 upload with Presigned URL",
  "nodes": [
    {
      "id": "br",
      "label": "Browser",
      "sub": "20MB photo",
      "icon": "💻",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 155
    },
    {
      "id": "api",
      "label": "Spring API",
      "sub": "signs URL (2ms)",
      "icon": "☕",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 155
    },
    {
      "id": "s3",
      "label": "Private S3",
      "sub": "foodapp-media",
      "icon": "🪣",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 360
    },
    {
      "id": "lm",
      "label": "Lambda",
      "sub": "make thumbnail",
      "icon": "⚡",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Presigned upload",
      "steps": [
        {
          "from": "br",
          "to": "api",
          "label": "POST /upload-url",
          "note": "Browser asks permission to upload dish.jpg.",
          "vars": {
            "API_RAM": "0 MB"
          }
        },
        {
          "from": "api",
          "to": "br",
          "label": "signed PUT URL (5m)",
          "kind": "ok",
          "note": "API returns temporary signed S3 URL in 2ms.",
          "vars": {
            "TTL": "5m"
          }
        },
        {
          "from": "br",
          "to": "s3",
          "label": "PUT 20MB direct",
          "kind": "ok",
          "note": "File uploads straight to S3 without touching API pods.",
          "vars": {
            "API_RAM": "0 MB"
          }
        },
        {
          "from": "s3",
          "to": "lm",
          "label": "ObjectCreated",
          "kind": "ok",
          "note": "Lambda creates WebP thumbnail and marks DB row READY.",
          "vars": {
            "Status": "READY"
          }
        }
      ]
    }
  ]
};
