FLOWS["kubernetes/rbac"] = {
  "title": "What the order-service pod may do in the cluster and on the network",
  "nodes": [
    {
      "id": "pod",
      "label": "orders pod",
      "sub": "SA: orders",
      "icon": "☕",
      "x": 110,
      "y": 130
    },
    {
      "id": "authn",
      "label": "Authentication",
      "sub": "SA token",
      "icon": "🪪",
      "x": 330,
      "y": 130
    },
    {
      "id": "rbac",
      "label": "RBAC",
      "sub": "Role + RoleBinding",
      "icon": "🛂",
      "x": 550,
      "y": 130
    },
    {
      "id": "adm",
      "label": "Admission",
      "sub": "Pod Security · Kyverno",
      "icon": "🧑‍⚖️",
      "w": 170,
      "x": 770,
      "y": 130
    },
    {
      "id": "etcd",
      "label": "Stored",
      "icon": "🗄️",
      "x": 920,
      "y": 300,
      "w": 120
    },
    {
      "id": "db",
      "label": "postgres",
      "sub": "app=postgres",
      "icon": "🐘",
      "x": 550,
      "y": 420
    },
    {
      "id": "np",
      "label": "NetworkPolicy",
      "sub": "allow app=orders :5432",
      "icon": "🧱",
      "w": 190,
      "x": 330,
      "y": 420
    },
    {
      "id": "bad",
      "label": "random pod",
      "sub": "app=debug",
      "icon": "👾",
      "x": 110,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "API access",
      "steps": [
        {
          "from": "pod",
          "to": "authn",
          "label": "GET configmaps (token)",
          "note": "The pod calls the API with its ServiceAccount token.",
          "vars": {
            "Identity": "sa orders"
          }
        },
        {
          "from": "authn",
          "to": "rbac",
          "label": "user = system:serviceaccount:shop:orders",
          "note": "Identity established."
        },
        {
          "from": "rbac",
          "to": "adm",
          "label": "get configmaps: allowed",
          "kind": "ok",
          "note": "A RoleBinding grants Role config-reader to this SA.",
          "vars": {
            "configmaps": "allowed"
          }
        },
        {
          "from": "adm",
          "to": "etcd",
          "label": "proceed",
          "kind": "ok",
          "note": "Reads pass; writes also go through admission policies."
        },
        {
          "from": "pod",
          "to": "rbac",
          "label": "GET secrets",
          "kind": "err",
          "note": "No rule allows it → 403 Forbidden.",
          "vars": {
            "secrets": "403"
          }
        }
      ]
    },
    {
      "name": "Network policy",
      "steps": [
        {
          "from": "pod",
          "to": "np",
          "label": "connect :5432",
          "note": "Orders → postgres."
        },
        {
          "from": "np",
          "to": "db",
          "label": "allowed",
          "kind": "ok",
          "note": "The policy allows ingress from app=orders.",
          "vars": {
            "DB_from_orders": "allowed"
          }
        },
        {
          "from": "bad",
          "to": "np",
          "label": "connect :5432",
          "kind": "err",
          "note": "Any other pod is dropped by the CNI (Calico/Cilium).",
          "vars": {
            "DB_from_other_pod": "blocked"
          }
        }
      ]
    }
  ]
};
