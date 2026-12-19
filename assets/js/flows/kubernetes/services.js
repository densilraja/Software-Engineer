FLOWS["kubernetes/services"] = {
  "title": "checkout pod calls order-service by name",
  "nodes": [
    {
      "id": "client",
      "label": "checkout pod",
      "sub": "http://orders",
      "icon": "🛒",
      "x": 100,
      "y": 120
    },
    {
      "id": "dns",
      "label": "CoreDNS",
      "sub": "orders → 10.96.0.15",
      "icon": "📖",
      "x": 100,
      "y": 360
    },
    {
      "id": "svc",
      "label": "Service orders",
      "sub": "ClusterIP 10.96.0.15:80",
      "icon": "🔀",
      "w": 190,
      "x": 400,
      "y": 240
    },
    {
      "id": "eps",
      "label": "EndpointSlice",
      "sub": "Ready pod IPs",
      "icon": "📇",
      "x": 400,
      "y": 440
    },
    {
      "id": "p1",
      "label": "pod 10.0.1.5",
      "sub": "app=orders ✓",
      "icon": "🟢",
      "x": 760,
      "y": 100,
      "w": 170
    },
    {
      "id": "p2",
      "label": "pod 10.0.2.8",
      "sub": "app=orders ✓",
      "icon": "🟢",
      "x": 760,
      "y": 240,
      "w": 170
    },
    {
      "id": "p3",
      "label": "pod 10.0.3.4",
      "sub": "not Ready",
      "icon": "🟡",
      "x": 760,
      "y": 380,
      "w": 170
    },
    {
      "id": "lb",
      "label": "Cloud LB",
      "sub": "type: LoadBalancer",
      "icon": "🌐",
      "x": 400,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "ClusterIP call",
      "steps": [
        {
          "from": "client",
          "to": "dns",
          "label": "resolve orders",
          "note": "Pods resolve the Service name through CoreDNS."
        },
        {
          "from": "dns",
          "to": "client",
          "label": "10.96.0.15",
          "note": "The answer is the Service's stable virtual IP.",
          "vars": {
            "orders_IP": "10.96.0.15"
          }
        },
        {
          "from": "client",
          "to": "svc",
          "label": "GET 10.96.0.15:80",
          "note": "Kube-proxy's iptables/IPVS rules intercept the VIP on the node."
        },
        {
          "from": "eps",
          "to": "svc",
          "label": "[10.0.1.5, 10.0.2.8]",
          "note": "Only Ready pods matching the selector are endpoints; 10.0.3.4 is excluded.",
          "vars": {
            "Ready_pods": "2 of 3"
          }
        },
        {
          "from": "svc",
          "to": "p2",
          "label": "DNAT → :8080",
          "kind": "ok",
          "note": "One Ready pod is chosen per connection.",
          "vars": {
            "Served_by": "10.0.2.8"
          }
        }
      ]
    },
    {
      "name": "External traffic",
      "steps": [
        {
          "at": "lb",
          "label": "internet request",
          "note": "Type: LoadBalancer → the cloud controller created an NLB."
        },
        {
          "from": "lb",
          "to": "svc",
          "label": "NodePort 31080 on any node",
          "note": "The LB forwards to a NodePort on the nodes."
        },
        {
          "from": "svc",
          "to": "p1",
          "label": "→ Ready pod",
          "kind": "ok",
          "note": "Then the same Service routing applies.",
          "vars": {
            "Served_by": "pod 1"
          }
        },
        {
          "at": "p3",
          "label": "readiness passes",
          "kind": "ok",
          "note": "When p3 becomes Ready it's added to the EndpointSlice and starts receiving traffic.",
          "vars": {
            "Ready_pods": "3 of 3"
          }
        }
      ]
    }
  ]
};
