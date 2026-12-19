FLOWS["backend-patterns"] = {
  "title": "Production patterns protecting a live backend",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "browser/app",
      "icon": "💻",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 155
    },
    {
      "id": "api",
      "label": "Spring API",
      "sub": "flags + webhooks",
      "icon": "☕",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 155
    },
    {
      "id": "s3",
      "label": "S3 Direct",
      "sub": "presigned URL",
      "icon": "🪣",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 360
    },
    {
      "id": "lk",
      "label": "ShedLock",
      "sub": "1 pod runs cron",
      "icon": "🔒",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Safe production flow",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "request upload URL",
          "note": "API checks feature flag and signs a 5-minute S3 URL.",
          "vars": {
            "Flag": "ON"
          }
        },
        {
          "from": "c",
          "to": "s3",
          "label": "PUT 100MB direct",
          "kind": "ok",
          "note": "File bypasses API RAM completely.",
          "vars": {
            "API_RAM": "Flat"
          }
        },
        {
          "from": "api",
          "to": "lk",
          "label": "acquire cron lock",
          "kind": "ok",
          "note": "Only 1 of 5 pods runs the nightly invoice job.",
          "vars": {
            "Active_Cron": "1/5"
          }
        }
      ]
    }
  ]
};
