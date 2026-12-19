FLOWS["gcp/storage-sql-iam"] = {
  "title": "Keyless GCP Cloud Run → Cloud Storage & Cloud SQL",
  "nodes": [
    {
      "id": "cr",
      "label": "Cloud Run",
      "sub": "Service Account",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "iam",
      "label": "GCP IAM",
      "sub": "predefined role",
      "icon": "🔑",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "gcs",
      "label": "Cloud Storage",
      "sub": "gs://receipts",
      "icon": "🪣",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "sql",
      "label": "Cloud SQL",
      "sub": "Auth Proxy",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Keyless access",
      "steps": [
        {
          "from": "cr",
          "to": "iam",
          "label": "attached SA",
          "note": "Cloud Run runs as orders@ SA with zero JSON keys.",
          "vars": {
            "JSON_Keys": "0"
          }
        },
        {
          "from": "iam",
          "to": [
            "gcs",
            "sql"
          ],
          "label": "authorized",
          "kind": "ok",
          "note": "Accesses bucket and Cloud SQL privately with least privilege.",
          "vars": {
            "Status": "200 OK"
          }
        }
      ]
    }
  ]
};
