FLOWS["gcp/compute-gke-run"] = {
  "title": "Choosing GCP compute",
  "nodes": [
    {
      "id": "w",
      "label": "Workload",
      "sub": "Docker image",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "cr",
      "label": "Cloud Run",
      "sub": "HTTP scale-to-0",
      "icon": "⚡",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 360
    },
    {
      "id": "gk",
      "label": "GKE",
      "sub": "full Kubernetes",
      "icon": "☸️",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    },
    {
      "id": "ce",
      "label": "Compute Engine",
      "sub": "Linux VM",
      "icon": "🖥️",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Pick compute",
      "steps": [
        {
          "from": "w",
          "to": "cr",
          "label": "stateless HTTP",
          "kind": "ok",
          "note": "Fastest ops-free option for REST APIs.",
          "vars": {
            "Ops": "Zero"
          }
        },
        {
          "from": "w",
          "to": "gk",
          "label": "microservices",
          "note": "Full K8s control for complex fleets.",
          "vars": {
            "Ops": "Managed"
          }
        },
        {
          "from": "w",
          "to": "ce",
          "label": "legacy VM",
          "note": "Full OS control when containers don't fit.",
          "vars": {
            "Ops": "Manual"
          }
        }
      ]
    }
  ]
};
