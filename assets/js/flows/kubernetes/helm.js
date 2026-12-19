FLOWS["kubernetes/helm"] = {
  "title": "helm upgrade order-service to 1.5.0, then roll back",
  "nodes": [
    {
      "id": "chart",
      "label": "Chart orders",
      "sub": "templates/",
      "icon": "📦",
      "x": 110,
      "y": 110
    },
    {
      "id": "values",
      "label": "values-prod.yaml",
      "sub": "image.tag=1.5.0",
      "icon": "⚙️",
      "w": 170,
      "x": 110,
      "y": 300
    },
    {
      "id": "helm",
      "label": "helm",
      "sub": "template engine",
      "icon": "⛵",
      "x": 380,
      "y": 200
    },
    {
      "id": "api",
      "label": "API server",
      "sub": "apply manifests",
      "icon": "🚪",
      "x": 640,
      "y": 200
    },
    {
      "id": "rel",
      "label": "Release secret",
      "sub": "revision history",
      "icon": "📚",
      "x": 640,
      "y": 420
    },
    {
      "id": "deploy",
      "label": "Deployment etc.",
      "sub": "running in shop ns",
      "icon": "☸️",
      "w": 170,
      "x": 890,
      "y": 200
    }
  ],
  "scenarios": [
    {
      "name": "Upgrade",
      "steps": [
        {
          "from": "chart",
          "to": "helm",
          "label": "templates",
          "note": "Templates use Go templating ({{ .Values.x }})."
        },
        {
          "from": "values",
          "to": "helm",
          "label": "values",
          "note": "Environment-specific values override the defaults.",
          "code": "helm upgrade --install orders ./orders -n shop -f values-prod.yaml --atomic",
          "vars": {
            "Image": "1.5.0",
            "Replicas": "4"
          }
        },
        {
          "from": "helm",
          "to": "api",
          "label": "rendered YAML",
          "note": "Helm renders plain manifests and sends them to the cluster."
        },
        {
          "from": "api",
          "to": "deploy",
          "label": "rolling update",
          "kind": "ok",
          "note": "Kubernetes rolls out the changes."
        },
        {
          "from": "helm",
          "to": "rel",
          "label": "save revision 5",
          "note": "The release (manifests + values) is stored in the namespace.",
          "vars": {
            "Revision": "5"
          }
        }
      ]
    },
    {
      "name": "Rollback",
      "steps": [
        {
          "at": "deploy",
          "label": "v1.5.0 errors",
          "kind": "err",
          "note": "The new release misbehaves.",
          "vars": {
            "Errors": "12%"
          }
        },
        {
          "from": "rel",
          "to": "helm",
          "label": "load revision 4",
          "note": "Load revision 4",
          "code": "helm rollback orders 4 -n shop"
        },
        {
          "from": "helm",
          "to": "api",
          "label": "re-apply rev 4 as rev 6",
          "kind": "ok",
          "note": "The old manifests are applied again as a new revision.",
          "vars": {
            "Revision": "6 (copy of 4)"
          }
        },
        {
          "from": "api",
          "to": "deploy",
          "label": "back to 1.4.2",
          "kind": "ok",
          "note": "--atomic would have done this automatically on a failed upgrade.",
          "vars": {
            "Image": "1.4.2",
            "Errors": "0%"
          }
        }
      ]
    }
  ]
};
