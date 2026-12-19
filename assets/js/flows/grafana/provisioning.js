FLOWS["grafana/provisioning"] = {
  "title": "Dashboards as code: Git → review → CI → Grafana",
  "nodes": [
    {
      "id": "dev",
      "label": "Engineer",
      "sub": "edit orders.json",
      "icon": "👩‍💻",
      "x": 110,
      "y": 250
    },
    {
      "id": "git",
      "label": "Git repo",
      "sub": "dashboards/ + .tf",
      "icon": "🗃️",
      "x": 360,
      "y": 250
    },
    {
      "id": "pr",
      "label": "Pull request",
      "sub": "review + plan",
      "icon": "🔍",
      "x": 360,
      "y": 80
    },
    {
      "id": "ci",
      "label": "CI",
      "sub": "terraform apply",
      "icon": "⚙️",
      "x": 620,
      "y": 250
    },
    {
      "id": "graf",
      "label": "Grafana prod",
      "sub": "UI edits locked",
      "icon": "📊",
      "w": 160,
      "x": 880,
      "y": 250
    },
    {
      "id": "cm",
      "label": "ConfigMap",
      "sub": "grafana_dashboard=1",
      "icon": "☸️",
      "w": 170,
      "x": 620,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Kubernetes sidecar",
      "steps": [
        {
          "from": "git",
          "to": "cm",
          "label": "Argo CD syncs ConfigMap",
          "note": "In kube-prometheus-stack, dashboards can ship as ConfigMaps.",
          "vars": {
            "ConfigMap": "orders-dashboard"
          }
        },
        {
          "from": "cm",
          "to": "graf",
          "label": "sidecar loads it",
          "kind": "ok",
          "note": "A sidecar watches labelled ConfigMaps and provisions them.",
          "vars": {
            "Dashboard": "loaded"
          }
        },
        {
          "at": "graf",
          "label": "UI edit blocked → no drift",
          "kind": "warn",
          "note": "AllowUiUpdates: false keeps Git the source of truth.",
          "vars": {
            "UI_edits": "blocked"
          }
        }
      ]
    },
    {
      "name": "Terraform path",
      "steps": [
        {
          "from": "dev",
          "to": "git",
          "label": "commit dashboard JSON",
          "note": "Dashboards live in Git like code.",
          "vars": {
            "Commit": "orders.json"
          }
        },
        {
          "from": "git",
          "to": "pr",
          "label": "open PR",
          "note": "Reviewers see the diff; CI validates JSON and runs plan.",
          "vars": {
            "PR": "open, CI green"
          }
        },
        {
          "from": "pr",
          "to": "ci",
          "label": "merge",
          "note": "Merge"
        },
        {
          "from": "ci",
          "to": "graf",
          "label": "grafana_dashboard resource",
          "kind": "ok",
          "note": "The Terraform provider updates Grafana.",
          "vars": {
            "Grafana": "updated by Terraform"
          }
        }
      ]
    }
  ]
};
