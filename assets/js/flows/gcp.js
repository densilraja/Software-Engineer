FLOWS["gcp"] = {
  "title": "Deploying a Spring Boot container to GCP Cloud Run",
  "nodes": [
    {
      "id": "dev",
      "label": "gcloud / CI",
      "sub": "container image",
      "icon": "💻",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "ar",
      "label": "Artifact Registry",
      "sub": "order-api:1.0",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "cr",
      "label": "Cloud Run",
      "sub": "auto-HTTPS + scale",
      "icon": "☁️",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "sq",
      "label": "Cloud SQL",
      "sub": "managed Postgres",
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
      "name": "Deploy to Cloud Run",
      "steps": [
        {
          "from": "dev",
          "to": "ar",
          "label": "push image",
          "note": "Image pushed to GCP Artifact Registry.",
          "vars": {
            "Region": "asia-south1"
          }
        },
        {
          "from": "ar",
          "to": "cr",
          "label": "gcloud run deploy",
          "kind": "ok",
          "note": "Cloud Run starts container with managed TLS URL.",
          "vars": {
            "Instances": "0..20"
          }
        },
        {
          "from": "cr",
          "to": "sq",
          "label": "private SQL",
          "kind": "ok",
          "note": "Connects cleanly to Cloud SQL Postgres as its own service account through the Cloud SQL connector (no passwords in code).",
          "vars": {
            "Status": "Live"
          }
        }
      ]
    }
  ]
};
