FLOWS["kubernetes/cluster-setup"] = {
  "title": "Building a kubeadm cluster",
  "nodes": [
    {
      "id": "prep",
      "label": "All nodes",
      "sub": "swap off, containerd",
      "icon": "🧰",
      "x": 140,
      "y": 260
    },
    {
      "id": "cp",
      "label": "Control plane",
      "sub": "kubeadm init",
      "icon": "🧠",
      "x": 400,
      "y": 120
    },
    {
      "id": "cni",
      "label": "CNI",
      "sub": "Calico",
      "icon": "🕸️",
      "x": 680,
      "y": 120
    },
    {
      "id": "w1",
      "label": "Worker 1",
      "sub": "kubeadm join",
      "icon": "🖥️",
      "x": 400,
      "y": 420
    },
    {
      "id": "w2",
      "label": "Worker 2",
      "sub": "kubeadm join",
      "icon": "🖥️",
      "x": 680,
      "y": 420
    },
    {
      "id": "ready",
      "label": "kubectl get nodes",
      "sub": "Ready",
      "icon": "✅",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "One control plane, two workers",
      "steps": [
        {
          "from": "prep",
          "to": "cp",
          "label": "kubeadm init",
          "note": "Certificates, etcd, API server, scheduler and controller manager start as static pods.",
          "vars": {
            "Control_plane": "initialised"
          }
        },
        {
          "at": "cp",
          "label": "NotReady",
          "note": "Without a pod network the node is NotReady.",
          "kind": "warn",
          "vars": {
            "Node_status": "NotReady"
          }
        },
        {
          "from": "cp",
          "to": "cni",
          "label": "apply CNI",
          "note": "Calico gives pods IPs and routes between nodes.",
          "vars": {
            "Pod_network": "Calico"
          }
        },
        {
          "from": "cp",
          "to": "w1",
          "label": "join token",
          "note": "Workers join using the token and CA hash.",
          "vars": {
            "Nodes": "2"
          }
        },
        {
          "from": "cp",
          "to": "w2",
          "label": "join",
          "note": "Same command on each worker.",
          "vars": {
            "Nodes": "3"
          }
        },
        {
          "from": "cni",
          "to": "ready",
          "label": "all Ready",
          "note": "Every node reports Ready.",
          "kind": "ok",
          "code": "sudo kubeadm init --pod-network-cidr=192.168.0.0/16\nkubeadm token create --print-join-command\nkubectl get nodes",
          "lang": "bash",
          "vars": {
            "Ready": "3 of 3"
          }
        }
      ]
    }
  ]
};
