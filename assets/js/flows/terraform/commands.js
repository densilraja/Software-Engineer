FLOWS["terraform/commands"] = {
  "title": "Which Terraform command touches code, state or the cloud",
  "nodes": [
    {
      "id": "cli",
      "label": "terraform",
      "icon": "🟪",
      "x": 110,
      "y": 250
    },
    {
      "id": "code",
      "label": "*.tf code",
      "sub": "fmt · validate",
      "icon": "📄",
      "x": 420,
      "y": 80
    },
    {
      "id": "state",
      "label": "State (S3)",
      "sub": "state list/show/mv/rm",
      "icon": "🗄️",
      "w": 180,
      "x": 420,
      "y": 420
    },
    {
      "id": "plan",
      "label": "tfplan",
      "sub": "plan -out",
      "icon": "📝",
      "x": 420,
      "y": 250
    },
    {
      "id": "cloud",
      "label": "AWS",
      "sub": "real resources",
      "icon": "☁️",
      "x": 820,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Commands",
      "steps": [
        {
          "from": "cli",
          "to": "code",
          "label": "fmt -recursive, validate",
          "note": "Only reads/writes your files; no API calls."
        },
        {
          "from": "cli",
          "to": "plan",
          "label": "plan -out=tfplan",
          "note": "Reads state, refreshes from the cloud, writes a plan.",
          "vars": {
            "Plan": "saved to tfplan"
          }
        },
        {
          "from": "plan",
          "to": "cloud",
          "label": "apply tfplan",
          "kind": "ok",
          "note": "Changes real infrastructure…"
        },
        {
          "from": "cloud",
          "to": "state",
          "label": "state updated",
          "note": "…and records the result.",
          "vars": {
            "State": "updated"
          }
        },
        {
          "from": "cli",
          "to": "state",
          "label": "state mv / rm / import",
          "kind": "warn",
          "note": "State surgery changes what Terraform manages, not the cloud."
        },
        {
          "from": "cli",
          "to": "cloud",
          "label": "destroy",
          "kind": "err",
          "note": "Deletes everything in this state.",
          "vars": {
            "Resources": "0 (destroyed)"
          }
        }
      ]
    }
  ]
};
