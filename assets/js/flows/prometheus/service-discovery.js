FLOWS["prometheus/service-discovery"] = {
  "title": "Kubernetes discovery + relabeling keeps only annotated pods",
  "nodes": [
    {
      "id": "k8s",
      "label": "K8s API",
      "sub": "pods + metadata",
      "icon": "☸️",
      "x": 110,
      "y": 250
    },
    {
      "id": "sd",
      "label": "kubernetes_sd",
      "sub": "__meta_* labels",
      "icon": "🧭",
      "x": 350,
      "y": 250
    },
    {
      "id": "rl",
      "label": "relabel_configs",
      "sub": "keep · replace",
      "icon": "✂️",
      "w": 170,
      "x": 600,
      "y": 250
    },
    {
      "id": "a",
      "label": "orders pod",
      "sub": "scrape=true",
      "icon": "✅",
      "x": 870,
      "y": 100
    },
    {
      "id": "b",
      "label": "redis pod",
      "sub": "no annotation",
      "icon": "🚫",
      "x": 870,
      "y": 260
    },
    {
      "id": "sm",
      "label": "ServiceMonitor",
      "sub": "Prometheus Operator",
      "icon": "📄",
      "w": 170,
      "x": 350,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Discover",
      "steps": [
        {
          "from": "sd",
          "to": "k8s",
          "label": "watch pods",
          "note": "Prometheus watches the API server."
        },
        {
          "from": "sd",
          "to": "rl",
          "label": "target + __meta_kubernetes_*",
          "note": "Each pod arrives with namespace, labels and annotations as meta labels."
        },
        {
          "from": "rl",
          "to": "a",
          "label": "keep (annotation true) → namespace, app labels",
          "kind": "ok",
          "note": "Matching targets are kept; meta labels become real labels."
        },
        {
          "from": "rl",
          "to": "b",
          "label": "drop",
          "kind": "warn",
          "note": "Non-matching targets are never scraped."
        },
        {
          "from": "sm",
          "to": "sd",
          "label": "Operator generates config",
          "note": "With kube-prometheus-stack, a ServiceMonitor CRD produces this config for you."
        }
      ]
    }
  ]
};
