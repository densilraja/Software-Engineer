FLOWS["kubernetes/architecture"] = {
  "title": "kubectl apply for order-service: every component reacts through the API server",
  "nodes": [
    {
      "id": "user",
      "label": "kubectl",
      "sub": "apply -f deploy.yaml",
      "icon": "👩‍💻",
      "x": 90,
      "y": 150
    },
    {
      "id": "api",
      "label": "API server",
      "sub": "authn · RBAC · admission",
      "icon": "🚪",
      "x": 330,
      "y": 100
    },
    {
      "id": "etcd",
      "label": "etcd",
      "sub": "desired + actual state",
      "icon": "🗄️",
      "x": 330,
      "y": 220
    },
    {
      "id": "ctrl",
      "label": "Controllers",
      "sub": "Deployment · ReplicaSet",
      "icon": "🔁",
      "x": 560,
      "y": 100
    },
    {
      "id": "sched",
      "label": "Scheduler",
      "sub": "filter → score → bind",
      "icon": "📐",
      "x": 700,
      "y": 220
    },
    {
      "id": "kubelet",
      "label": "kubelet",
      "sub": "node agent",
      "icon": "🤖",
      "x": 330,
      "y": 410
    },
    {
      "id": "runtime",
      "label": "containerd",
      "sub": "pull & run",
      "icon": "📦",
      "x": 520,
      "y": 410
    },
    {
      "id": "pod",
      "label": "Pod",
      "sub": "orders-7d9f8-x2k4p",
      "icon": "🟢",
      "x": 700,
      "y": 410
    },
    {
      "id": "proxy",
      "label": "kube-proxy",
      "sub": "Service routing",
      "icon": "🔀",
      "x": 900,
      "y": 410,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Apply a Deployment",
      "steps": [
        {
          "from": "user",
          "to": "api",
          "label": "POST Deployment",
          "note": "Kubectl sends the object; the API server authenticates, authorizes and validates it.",
          "code": "kubectl apply -f deploy.yaml",
          "vars": {
            "Desired": "3",
            "Running": "0"
          }
        },
        {
          "from": "api",
          "to": "etcd",
          "label": "persist",
          "note": "The desired state is stored in etcd."
        },
        {
          "from": "ctrl",
          "to": "api",
          "label": "watch → create RS + 3 Pods",
          "note": "Deployment and ReplicaSet controllers see the new object and create Pod objects (no node yet).",
          "vars": {
            "Pods_created": "3"
          }
        },
        {
          "from": "sched",
          "to": "api",
          "label": "bind pod → node-1",
          "note": "The scheduler watches unscheduled pods and binds each to a node.",
          "vars": {
            "Scheduled": "1 to node-1"
          }
        },
        {
          "from": "kubelet",
          "to": "api",
          "label": "watch: pod for me",
          "note": "Kubelet on node-1 sees a pod assigned to it."
        },
        {
          "from": "kubelet",
          "to": "runtime",
          "label": "CRI: run containers",
          "note": "Kubelet asks containerd to pull the image and start containers."
        },
        {
          "from": "runtime",
          "to": "pod",
          "label": "Running",
          "kind": "ok",
          "note": "The pod is running and kubelet reports status back.",
          "vars": {
            "Running": "1"
          }
        },
        {
          "from": "proxy",
          "to": "pod",
          "label": "add to Service routing",
          "kind": "ok",
          "note": "Once Ready, the pod IP joins Service endpoints and kube-proxy routes traffic to it.",
          "vars": {
            "In_service": "yes"
          }
        }
      ]
    },
    {
      "name": "Self-healing",
      "steps": [
        {
          "at": "pod",
          "label": "node crashes",
          "kind": "err",
          "note": "node-2 has a hardware fault at 9 PM and its order-service pod is gone.",
          "vars": {
            "Running": "2 (node lost)"
          }
        },
        {
          "from": "ctrl",
          "to": "api",
          "label": "observed 2 < desired 3",
          "kind": "warn",
          "note": "The ReplicaSet controller notices fewer pods than desired…"
        },
        {
          "from": "ctrl",
          "to": "api",
          "label": "create replacement pod",
          "note": "…and creates a new Pod object."
        },
        {
          "from": "sched",
          "to": "api",
          "label": "bind to healthy node",
          "kind": "ok",
          "note": "The scheduler places it on another node; kubelet there starts it.",
          "vars": {
            "Running": "3"
          }
        }
      ]
    }
  ]
};
