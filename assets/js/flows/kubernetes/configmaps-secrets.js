FLOWS["kubernetes/configmaps-secrets"] = {
  "title": "Feeding settings and the DB password to order-service pods",
  "nodes": [
    {
      "id": "dev",
      "label": "kubectl / GitOps",
      "sub": "apply config",
      "icon": "👩‍💻",
      "x": 110,
      "y": 100,
      "w": 160
    },
    {
      "id": "cm",
      "label": "ConfigMap",
      "sub": "orders-config",
      "icon": "🧾",
      "x": 380,
      "y": 100
    },
    {
      "id": "sec",
      "label": "Secret",
      "sub": "orders-db",
      "icon": "🔑",
      "x": 380,
      "y": 260
    },
    {
      "id": "vault",
      "label": "Secrets Manager",
      "sub": "via External Secrets",
      "icon": "🏦",
      "w": 170,
      "x": 110,
      "y": 260
    },
    {
      "id": "kubelet",
      "label": "kubelet",
      "sub": "builds container",
      "icon": "🤖",
      "x": 380,
      "y": 420
    },
    {
      "id": "env",
      "label": "Env vars",
      "sub": "set at start",
      "icon": "🔤",
      "x": 720,
      "y": 150
    },
    {
      "id": "file",
      "label": "/config/app.yaml",
      "sub": "mounted volume",
      "icon": "📄",
      "x": 720,
      "y": 330,
      "w": 170
    },
    {
      "id": "app",
      "label": "orders app",
      "icon": "☕",
      "x": 900,
      "y": 240,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Inject at start",
      "steps": [
        {
          "from": "dev",
          "to": "cm",
          "label": "apply ConfigMap",
          "note": "Non-sensitive settings live in a ConfigMap.",
          "vars": {
            "max_cart_items": "50"
          }
        },
        {
          "from": "vault",
          "to": "sec",
          "label": "sync secret",
          "note": "External Secrets Operator copies DB_PASSWORD from the cloud vault into a Secret.",
          "vars": {
            "DB_PASSWORD": "from cloud secret store"
          }
        },
        {
          "from": "cm",
          "to": "kubelet",
          "label": "envFrom",
          "note": "Kubelet reads referenced ConfigMaps/Secrets when starting the pod."
        },
        {
          "from": "sec",
          "to": "kubelet",
          "label": "secretKeyRef",
          "note": "SecretKeyRef"
        },
        {
          "from": "kubelet",
          "to": "env",
          "label": "SPRING_PROFILES_ACTIVE, DB_PASSWORD",
          "note": "Values become environment variables…"
        },
        {
          "from": "kubelet",
          "to": "file",
          "label": "mount files",
          "note": "…or files in a volume."
        },
        {
          "from": "env",
          "to": "app",
          "label": "read config",
          "kind": "ok",
          "note": "The app starts with its configuration; the image stays the same across environments.",
          "vars": {
            "App": "started"
          }
        }
      ]
    },
    {
      "name": "Change a value",
      "steps": [
        {
          "from": "dev",
          "to": "cm",
          "label": "max-items: 50 → 80",
          "note": "For a festival sale the team raises max cart items from 50 to 80.",
          "vars": {
            "max_cart_items": "80 in ConfigMap"
          }
        },
        {
          "from": "cm",
          "to": "file",
          "label": "file refreshed (~60s)",
          "kind": "ok",
          "note": "Mounted files are updated by kubelet; the app can hot-reload.",
          "vars": {
            "Mounted_file": "80"
          }
        },
        {
          "at": "env",
          "label": "env var still old",
          "kind": "warn",
          "note": "Environment variables never change in a running container.",
          "vars": {
            "Env_var": "still 50"
          }
        },
        {
          "from": "dev",
          "to": "app",
          "label": "rollout restart",
          "kind": "ok",
          "note": "Restart pods (or use a config checksum annotation) to pick up env changes.",
          "code": "kubectl rollout restart deploy/orders",
          "vars": {
            "Env_var": "80 after restart"
          }
        }
      ]
    }
  ]
};
