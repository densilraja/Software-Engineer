FLOWS["kubernetes/etcd-upgrades"] = {
  "title": "Safe Kubernetes minor version upgrade",
  "nodes": [
    {
      "id": "et",
      "label": "etcd",
      "sub": "snapshot to S3",
      "icon": "💾",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 155
    },
    {
      "id": "cp",
      "label": "Control Plane",
      "sub": "1.30 → 1.31",
      "icon": "🧠",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 155
    },
    {
      "id": "w1",
      "label": "Worker 1",
      "sub": "drain + upgrade",
      "icon": "🖥️",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 360
    },
    {
      "id": "w2",
      "label": "Worker 2",
      "sub": "serves traffic",
      "icon": "🖥️",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Rolling upgrade",
      "steps": [
        {
          "at": "et",
          "label": "etcdctl snapshot",
          "kind": "ok",
          "note": "Verified backup saved to S3 before touching the cluster.",
          "vars": {
            "Backup": "Saved",
            "Downtime": "0s"
          }
        },
        {
          "at": "cp",
          "label": "upgrade API server",
          "note": "Control plane upgrades from 1.30 to 1.31 cleanly.",
          "vars": {
            "ControlPlane": "1.31"
          }
        },
        {
          "from": "w1",
          "to": "w2",
          "label": "kubectl drain",
          "note": "Pods move from Worker 1 to Worker 2 with PDBs respected.",
          "vars": {
            "Worker1": "Drained"
          }
        },
        {
          "at": "w1",
          "label": "upgrade & uncordon",
          "kind": "ok",
          "note": "Worker 1 rejoins on 1.31; repeat for Worker 2.",
          "vars": {
            "Worker1": "1.31 Ready",
            "Downtime": "0s"
          }
        }
      ]
    }
  ]
};
