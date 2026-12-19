FLOWS["kubernetes/kustomize"] = {
  "title": "Rendering dev vs prod from one Kustomize base",
  "nodes": [
    {
      "id": "b",
      "label": "base/",
      "sub": "Deployment + Svc",
      "icon": "📄",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "o",
      "label": "overlays/prod",
      "sub": "replicas=6, v2.4",
      "icon": "🧩",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "k",
      "label": "kubectl -k",
      "sub": "merges YAML",
      "icon": "⚙️",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "cl",
      "label": "Prod Cluster",
      "sub": "6 pods live",
      "icon": "☸️",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Apply prod overlay",
      "steps": [
        {
          "from": "b",
          "to": "k",
          "label": "load base",
          "note": "Reads the shared order-api Deployment and Service.",
          "vars": {
            "Replicas": "1 (base)"
          }
        },
        {
          "from": "o",
          "to": "k",
          "label": "apply patch",
          "note": "Overrides tag to v2.4.1 and replica count to 6.",
          "vars": {
            "Replicas": "6 (prod)",
            "Tag": "v2.4.1"
          }
        },
        {
          "from": "k",
          "to": "cl",
          "label": "kubectl apply -k",
          "kind": "ok",
          "note": "Applies merged manifests cleanly with zero copy-pasted YAML.",
          "vars": {
            "Status": "Synced"
          }
        }
      ]
    }
  ]
};
