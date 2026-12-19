FLOWS["kubernetes"] = {
  "title": "Running the food app's order-service on Kubernetes through a dinner rush",
  "nodes": [
    {
      "id": "kubectl",
      "label": "kubectl",
      "sub": "apply -f deploy.yaml",
      "icon": "⌨️",
      "x": 90,
      "y": 120,
      "w": 150
    },
    {
      "id": "api",
      "label": "kube-apiserver",
      "sub": "auth · validate",
      "icon": "🚪",
      "w": 160,
      "x": 300,
      "y": 90
    },
    {
      "id": "etcd",
      "label": "etcd",
      "sub": "cluster state",
      "icon": "🗝️",
      "x": 420,
      "y": 170,
      "w": 120,
      "h": 50
    },
    {
      "id": "ctrl",
      "label": "Controller mgr",
      "sub": "Deployment → RS",
      "icon": "🔁",
      "w": 160,
      "x": 500,
      "y": 90
    },
    {
      "id": "sched",
      "label": "Scheduler",
      "sub": "pick a node",
      "icon": "🎯",
      "x": 700,
      "y": 90
    },
    {
      "id": "kubelet",
      "label": "kubelet",
      "sub": "node agent",
      "icon": "🤖",
      "x": 320,
      "y": 310
    },
    {
      "id": "pod1",
      "label": "Pod 1",
      "sub": "orders:2.1",
      "icon": "📦",
      "x": 560,
      "y": 310,
      "w": 130
    },
    {
      "id": "pod2",
      "label": "Pod 2",
      "sub": "orders:2.1",
      "icon": "📦",
      "x": 560,
      "y": 440,
      "w": 130
    },
    {
      "id": "svc",
      "label": "Service",
      "sub": "ClusterIP + kube-proxy",
      "icon": "🔀",
      "w": 175,
      "x": 790,
      "y": 310
    },
    {
      "id": "ingress",
      "label": "Ingress",
      "sub": "nginx / ALB",
      "icon": "🌐",
      "x": 790,
      "y": 440
    },
    {
      "id": "user",
      "label": "User",
      "icon": "🧑",
      "x": 90,
      "y": 440,
      "w": 120
    },
    {
      "id": "hpa",
      "label": "HPA",
      "sub": "CPU > 70%",
      "icon": "📈",
      "x": 920,
      "y": 120,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Deploy",
      "steps": [
        {
          "from": "kubectl",
          "to": "api",
          "label": "Deployment replicas: 2",
          "note": "The team declares \"I want 2 copies of order-service running\". Nothing starts yet; this is just the wish.",
          "vars": {
            "Desired": "2 pods",
            "Running": "0"
          }
        },
        {
          "from": "api",
          "to": "etcd",
          "label": "persist",
          "note": "Everything is stored in etcd, the only stateful control-plane component."
        },
        {
          "from": "api",
          "to": "ctrl",
          "label": "watch: new Deployment",
          "note": "Controllers watch the API server."
        },
        {
          "from": "ctrl",
          "to": "api",
          "label": "create 2 Pods (unscheduled)",
          "note": "Pods exist now but have no node yet.",
          "vars": {
            "Running": "0 (2 pending)"
          }
        },
        {
          "from": "api",
          "to": "sched",
          "label": "watch: pending pods",
          "note": "The scheduler filters nodes (resources, taints, affinity) then scores the rest."
        },
        {
          "from": "sched",
          "to": "api",
          "label": "bind pod → node-1",
          "note": "It only writes the decision."
        },
        {
          "from": "api",
          "to": "kubelet",
          "label": "pods for node-1",
          "note": "The kubelet on that node sees pods assigned to it."
        },
        {
          "from": "kubelet",
          "to": [
            "pod1",
            "pod2"
          ],
          "label": "pull image + start",
          "note": "Via the container runtime (containerd)."
        },
        {
          "from": "kubelet",
          "to": "api",
          "label": "status: Running",
          "kind": "ok",
          "note": "Actual state now matches desired state.",
          "vars": {
            "Running": "2"
          }
        }
      ]
    },
    {
      "name": "Traffic",
      "steps": [
        {
          "from": "user",
          "to": "ingress",
          "label": "GET /orders",
          "note": "Ravi opens his orders. Ingress routes external HTTP by host and path.",
          "vars": {
            "Request": "Ravi's GET /orders"
          }
        },
        {
          "from": "ingress",
          "to": "svc",
          "label": "orders-svc:80",
          "note": "A Service gives pods a stable virtual IP and DNS name, because pod IPs change."
        },
        {
          "from": "svc",
          "to": "pod1",
          "label": "→ 10.1.0.7",
          "note": "Kube-proxy (iptables/IPVS) load-balances across ready endpoints.",
          "vars": {
            "Served_by": "pod 1 (10.1.0.7)"
          }
        },
        {
          "from": "pod1",
          "to": "svc",
          "label": "200",
          "kind": "ok",
          "note": "Response returns."
        },
        {
          "from": "user",
          "to": "ingress",
          "label": "GET /orders",
          "note": "The next request…"
        },
        {
          "from": "ingress",
          "to": "svc",
          "label": "orders-svc:80",
          "note": "Same Service.",
          "vars": {
            "Served_by": "pod 2 (10.1.0.9)"
          }
        },
        {
          "from": "svc",
          "to": "pod2",
          "label": "→ 10.1.0.9",
          "note": "…can land on the other pod."
        }
      ]
    },
    {
      "name": "Self-healing & scaling",
      "steps": [
        {
          "at": "pod1",
          "label": "OOMKilled",
          "kind": "err",
          "note": "Pod 1 exceeds its memory limit and is killed.",
          "vars": {
            "Running": "1 (pod 1 OOMKilled)"
          }
        },
        {
          "from": "kubelet",
          "to": "pod1",
          "label": "restart (CrashLoopBackOff if repeated)",
          "kind": "warn",
          "note": "Restart policy brings it back; liveness probes catch hung apps too.",
          "vars": {
            "Running": "2"
          }
        },
        {
          "from": "hpa",
          "to": "api",
          "label": "replicas: 2 → 4",
          "note": "At 8 PM CPU climbs. The Horizontal Pod Autoscaler reads metrics every 15 s and asks for 4 pods.",
          "vars": {
            "Desired": "4 pods (8 PM rush)"
          }
        },
        {
          "from": "api",
          "to": "ctrl",
          "label": "scale ReplicaSet",
          "note": "The same reconciliation loop creates 2 more pods.",
          "vars": {
            "Running": "4"
          }
        },
        {
          "from": "kubectl",
          "to": "api",
          "label": "set image orders:2.2",
          "note": "A rolling update: new ReplicaSet scales up while the old one scales down, respecting maxSurge / maxUnavailable.",
          "vars": {
            "Version": "2.2 rolling out"
          }
        }
      ]
    }
  ]
};
