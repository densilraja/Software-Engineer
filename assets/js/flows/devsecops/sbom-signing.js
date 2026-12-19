FLOWS["devsecops/sbom-signing"] = {
  "title": "Build distroless → SBOM → Cosign → verify in K8s",
  "nodes": [
    {
      "id": "ci",
      "label": "CI Build",
      "sub": "distroless JRE",
      "icon": "🐳",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "sg",
      "label": "Syft + Cosign",
      "sub": "SBOM + sign",
      "icon": "🔏",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "ky",
      "label": "Kyverno",
      "sub": "verify sig",
      "icon": "🛡️",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "pod",
      "label": "K8s Pod",
      "sub": "nonroot",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Verified deploy",
      "steps": [
        {
          "from": "ci",
          "to": "sg",
          "label": "digest @sha256",
          "note": "Syft creates SBOM; Cosign signs the exact digest.",
          "vars": {
            "Signed": "Yes",
            "Size": "190 MB"
          }
        },
        {
          "from": "sg",
          "to": "ky",
          "label": "deploy pod",
          "note": "Kubernetes admission controller checks Cosign signature.",
          "vars": {
            "Verified": "OK"
          }
        },
        {
          "from": "ky",
          "to": "pod",
          "label": "allow start",
          "kind": "ok",
          "note": "Only verified, non-root distroless images can run in prod.",
          "vars": {
            "Status": "Running"
          }
        }
      ]
    }
  ]
};
