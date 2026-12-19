FLOWS["gcp/commands"] = {
  "title": "From a fresh laptop to a deployed service",
  "nodes": [
    {
      "id": "you",
      "label": "You",
      "sub": "gcloud",
      "icon": "💻",
      "x": 110,
      "y": 260
    },
    {
      "id": "cfg",
      "label": "Config",
      "sub": "project + region",
      "icon": "⚙️",
      "x": 340,
      "y": 120
    },
    {
      "id": "ar",
      "label": "Artifact Registry",
      "sub": "image",
      "icon": "📦",
      "x": 340,
      "y": 400
    },
    {
      "id": "run",
      "label": "Cloud Run",
      "sub": "order-api",
      "icon": "🚀",
      "x": 600,
      "y": 260
    },
    {
      "id": "logs",
      "label": "Cloud Logging",
      "sub": "errors",
      "icon": "📜",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Deploy and check",
      "steps": [
        {
          "from": "you",
          "to": "cfg",
          "label": "config set project",
          "note": "Point every command at foodapp-prod.",
          "vars": {
            "Project": "foodapp-prod",
            "Region": "asia-south1"
          }
        },
        {
          "from": "you",
          "to": "ar",
          "label": "docker push",
          "note": "After configure-docker.",
          "vars": {
            "Image": "order-api:1.4"
          }
        },
        {
          "from": "ar",
          "to": "run",
          "label": "gcloud run deploy",
          "note": "New revision with its own service account.",
          "vars": {
            "Revision": "order-api-00012"
          }
        },
        {
          "from": "run",
          "to": "logs",
          "label": "logging read",
          "note": "No ERROR lines in the last hour.",
          "kind": "ok",
          "vars": {
            "Errors": "0"
          },
          "code": "gcloud config set project foodapp-prod\ngcloud run deploy order-api --image=asia-south1-docker.pkg.dev/foodapp-prod/apps/order-api:1.4 --region=asia-south1\ngcloud logging read 'severity>=ERROR' --limit=20 --freshness=1h",
          "lang": "bash"
        }
      ]
    }
  ]
};
