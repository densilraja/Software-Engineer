FLOWS["azure/aks-acr"] = {
  "title": "Image to running pod",
  "nodes": [
    {
      "id": "dev",
      "label": "CI / Dev",
      "sub": "docker build",
      "icon": "🧑‍💻",
      "x": 120,
      "y": 260
    },
    {
      "id": "acr",
      "label": "ACR",
      "sub": "private images",
      "icon": "📦",
      "x": 360,
      "y": 120
    },
    {
      "id": "api",
      "label": "AKS control plane",
      "sub": "managed",
      "icon": "☸️",
      "x": 360,
      "y": 400
    },
    {
      "id": "node1",
      "label": "Node pool",
      "sub": "VMSS",
      "icon": "🖥️",
      "x": 640,
      "y": 260
    },
    {
      "id": "lb",
      "label": "Azure LB",
      "sub": "public IP",
      "icon": "⚖️",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Deploy shop-api",
      "steps": [
        {
          "from": "dev",
          "to": "acr",
          "label": "docker push",
          "note": "The image is pushed with a version tag.",
          "vars": {
            "Image": "shop-api:1.4"
          }
        },
        {
          "from": "dev",
          "to": "api",
          "label": "kubectl apply",
          "note": "The deployment is sent to the managed API server.",
          "vars": {
            "Deployment": "sent"
          }
        },
        {
          "from": "api",
          "to": "node1",
          "label": "schedule pod",
          "note": "Pods are placed on nodes in the pool.",
          "vars": {
            "Pods": "3 scheduled"
          }
        },
        {
          "from": "node1",
          "to": "acr",
          "label": "pull image",
          "note": "Nodes pull from ACR using the attached identity.",
          "kind": "ok",
          "vars": {
            "Pulled": "from ACR"
          }
        },
        {
          "from": "lb",
          "to": "node1",
          "label": "Service LoadBalancer",
          "note": "An Azure LB sends traffic to the pods.",
          "kind": "ok",
          "code": "az aks get-credentials -g rg-demo -n aks-shop\nkubectl get pods -o wide",
          "lang": "bash",
          "vars": {
            "Public_IP": "Azure LB"
          }
        }
      ]
    }
  ]
};
