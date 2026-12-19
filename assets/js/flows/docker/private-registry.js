FLOWS["docker/private-registry"] = {
  "title": "Push and pull through your registry",
  "nodes": [
    {
      "id": "ci",
      "label": "CI",
      "sub": "docker build",
      "icon": "🤵",
      "x": 140,
      "y": 260
    },
    {
      "id": "reg",
      "label": "registry:2",
      "sub": ":5000 TLS + auth",
      "icon": "📦",
      "x": 420,
      "y": 260
    },
    {
      "id": "vol",
      "label": "Volume",
      "sub": "/var/lib/registry",
      "icon": "💾",
      "x": 420,
      "y": 440
    },
    {
      "id": "srv",
      "label": "App server",
      "sub": "docker pull",
      "icon": "🖥️",
      "x": 700,
      "y": 120
    },
    {
      "id": "k8s",
      "label": "Kubernetes",
      "sub": "imagePullSecrets",
      "icon": "☸️",
      "x": 700,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Ship an image",
      "steps": [
        {
          "from": "ci",
          "to": "reg",
          "label": "docker push",
          "note": "CI logs in and pushes host:5000/shop-api:1.0.",
          "vars": {
            "Pushed": "shop-api:1.0"
          }
        },
        {
          "from": "reg",
          "to": "vol",
          "label": "store layers",
          "note": "Layers are saved on the volume.",
          "kind": "ok",
          "vars": {
            "Layers": "5 on volume"
          }
        },
        {
          "from": "srv",
          "to": "reg",
          "label": "docker pull",
          "note": "A server logs in and pulls the same tag.",
          "vars": {
            "Server": "pulled 1.0"
          }
        },
        {
          "from": "k8s",
          "to": "reg",
          "label": "pull with secret",
          "note": "The cluster pulls using a docker-registry secret.",
          "kind": "ok",
          "code": "docker tag shop-api:1.0 registry.example.com:5000/shop-api:1.0\ndocker push registry.example.com:5000/shop-api:1.0",
          "lang": "bash",
          "vars": {
            "Cluster": "pulled with secret"
          }
        }
      ]
    }
  ]
};
