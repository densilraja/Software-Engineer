FLOWS["grafana/variables"] = {
  "title": "Chained variables: one dashboard for every namespace and service",
  "nodes": [
    {
      "id": "ns",
      "label": "$namespace",
      "sub": "shop",
      "icon": "📂",
      "x": 130,
      "y": 90
    },
    {
      "id": "svc",
      "label": "$service",
      "sub": "orders",
      "icon": "🧩",
      "x": 130,
      "y": 250
    },
    {
      "id": "pod",
      "label": "$pod",
      "sub": "All",
      "icon": "🟢",
      "x": 130,
      "y": 410
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "label_values()",
      "icon": "🔥",
      "x": 450,
      "y": 250
    },
    {
      "id": "panel",
      "label": "Panels",
      "sub": "{namespace=\"$namespace\", …}",
      "icon": "📊",
      "w": 220,
      "x": 800,
      "y": 250
    },
    {
      "id": "url",
      "label": "URL",
      "sub": "?var-service=orders",
      "icon": "🔗",
      "x": 800,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Select",
      "steps": [
        {
          "from": "ns",
          "to": "prom",
          "label": "label_values(kube_pod_info, namespace)",
          "note": "Options are loaded from metric labels.",
          "vars": {
            "namespace": "shop"
          }
        },
        {
          "from": "svc",
          "to": "prom",
          "label": "…{namespace=\"$namespace\"}",
          "note": "Service options depend on the chosen namespace (chained).",
          "vars": {
            "service": "order-service"
          }
        },
        {
          "from": "pod",
          "to": "prom",
          "label": "pods of $service",
          "note": "Multi-value 'All' becomes a regex.",
          "vars": {
            "pod": "All"
          }
        },
        {
          "from": "pod",
          "to": "panel",
          "label": "pod=~\"$pod\"",
          "note": "Panels substitute the selections into their queries.",
          "vars": {
            "Panels": "filtered"
          }
        },
        {
          "from": "panel",
          "to": "url",
          "label": "state in URL",
          "kind": "ok",
          "note": "Share or link from alerts to the exact view.",
          "vars": {
            "URL": "shareable view"
          }
        }
      ]
    }
  ]
};
