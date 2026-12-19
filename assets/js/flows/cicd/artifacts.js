FLOWS["cicd/artifacts"] = {
  "title": "One image digest promoted from dev to prod",
  "nodes": [
    {
      "id": "ci",
      "label": "CI build",
      "sub": "once per commit",
      "icon": "🔨",
      "x": 100,
      "y": 250
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "orders@sha256:9f86…",
      "icon": "📦",
      "w": 190,
      "x": 370,
      "y": 250
    },
    {
      "id": "sign",
      "label": "cosign + SBOM",
      "sub": "signature, attestations",
      "icon": "✍️",
      "w": 190,
      "x": 370,
      "y": 80
    },
    {
      "id": "dev",
      "label": "dev",
      "sub": "config: dev",
      "icon": "🧪",
      "x": 680,
      "y": 80
    },
    {
      "id": "stg",
      "label": "staging",
      "sub": "config: staging",
      "icon": "🧫",
      "x": 680,
      "y": 250
    },
    {
      "id": "prod",
      "label": "prod",
      "sub": "config: prod",
      "icon": "🏭",
      "x": 680,
      "y": 420
    },
    {
      "id": "policy",
      "label": "Admission policy",
      "sub": "only signed images",
      "icon": "🛡️",
      "w": 180,
      "x": 900,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Promote",
      "steps": [
        {
          "from": "ci",
          "to": "reg",
          "label": "push image",
          "note": "Built exactly once; identified by content digest.",
          "vars": {
            "Digest": "9f86..."
          }
        },
        {
          "from": "reg",
          "to": "sign",
          "label": "sign + attach SBOM",
          "kind": "ok",
          "note": "Provenance: which commit, which pipeline."
        },
        {
          "from": "reg",
          "to": "dev",
          "label": "deploy digest 9f86…",
          "note": "Only configuration differs per environment."
        },
        {
          "from": "reg",
          "to": "stg",
          "label": "same digest",
          "note": "No rebuild: what was tested is what ships.",
          "vars": {
            "stage": "9f86..."
          }
        },
        {
          "from": "reg",
          "to": "prod",
          "label": "same digest",
          "note": "Promotion = pointing prod at the tested digest.",
          "vars": {
            "prod": "9f86..."
          }
        },
        {
          "from": "policy",
          "to": "prod",
          "label": "signature verified ✓",
          "kind": "ok",
          "note": "Unsigned or tampered images are rejected at deploy time."
        }
      ]
    },
    {
      "name": "Mutable tag problem",
      "steps": [
        {
          "from": "ci",
          "to": "reg",
          "label": "push orders:latest (again)",
          "kind": "warn",
          "note": "The tag now points to a new image."
        },
        {
          "from": "reg",
          "to": "prod",
          "label": "node restarts → pulls new :latest",
          "kind": "err",
          "note": "Prod silently runs untested code; rollback target unknown.",
          "vars": {
            "prod": "untested :latest"
          }
        }
      ]
    }
  ]
};
