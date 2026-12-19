FLOWS["kubernetes/storage"] = {
  "title": "A disk for the orders database, created on demand",
  "nodes": [
    {
      "id": "pvc",
      "label": "PVC pgdata",
      "sub": "20Gi RWO gp3",
      "icon": "🧾",
      "x": 120,
      "y": 130
    },
    {
      "id": "sched",
      "label": "Scheduler",
      "sub": "pod → node in 1a",
      "icon": "📐",
      "x": 120,
      "y": 350
    },
    {
      "id": "sc",
      "label": "StorageClass gp3",
      "sub": "WaitForFirstConsumer",
      "icon": "🏷️",
      "w": 190,
      "x": 400,
      "y": 130
    },
    {
      "id": "csi",
      "label": "EBS CSI driver",
      "sub": "provisioner",
      "icon": "🔌",
      "x": 650,
      "y": 130
    },
    {
      "id": "ebs",
      "label": "EBS volume",
      "sub": "vol-0ab… in 1a",
      "icon": "💽",
      "x": 880,
      "y": 130,
      "w": 150
    },
    {
      "id": "pv",
      "label": "PV",
      "sub": "bound to pgdata",
      "icon": "📦",
      "x": 650,
      "y": 330
    },
    {
      "id": "pod",
      "label": "postgres pod",
      "sub": "/var/lib/postgresql",
      "icon": "🐘",
      "x": 400,
      "y": 350
    },
    {
      "id": "pod2",
      "label": "new postgres pod",
      "sub": "after reschedule",
      "icon": "🐘",
      "x": 880,
      "y": 430,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Provision",
      "steps": [
        {
          "at": "pvc",
          "label": "PVC Pending",
          "note": "The claim waits for the first pod (WaitForFirstConsumer).",
          "vars": {
            "PVC": "Pending"
          }
        },
        {
          "from": "sched",
          "to": "pod",
          "label": "place pod in ap-south-1a",
          "note": "The scheduler picks a node; now the zone is known.",
          "vars": {
            "Zone": "ap-south-1a"
          }
        },
        {
          "from": "pvc",
          "to": "sc",
          "label": "use class gp3",
          "note": "The StorageClass says which provisioner and parameters."
        },
        {
          "from": "sc",
          "to": "csi",
          "label": "CreateVolume 20Gi",
          "note": "CreateVolume 20Gi"
        },
        {
          "from": "csi",
          "to": "ebs",
          "label": "AWS API: create gp3 in 1a",
          "note": "The disk is created in the same AZ as the node.",
          "vars": {
            "Disk": "gp3 20 GiB"
          }
        },
        {
          "from": "csi",
          "to": "pv",
          "label": "create PV, bind PVC",
          "kind": "ok",
          "note": "A PV object represents the disk and is bound to the claim.",
          "vars": {
            "PVC": "Bound"
          }
        },
        {
          "from": "pv",
          "to": "pod",
          "label": "attach + mount",
          "kind": "ok",
          "note": "Kubelet attaches the volume to the node and mounts it into the container."
        }
      ]
    },
    {
      "name": "Pod moves",
      "steps": [
        {
          "at": "pod",
          "label": "pod deleted",
          "kind": "warn",
          "note": "The pod is replaced (upgrade or node drain).",
          "vars": {
            "Pod": "replaced"
          }
        },
        {
          "at": "ebs",
          "label": "data stays on disk",
          "kind": "ok",
          "note": "The PVC and disk outlive the pod."
        },
        {
          "from": "pv",
          "to": "pod2",
          "label": "re-attach same disk",
          "kind": "ok",
          "note": "The new pod mounts the same PVC; all data is there.",
          "vars": {
            "Data": "all orders still there"
          }
        },
        {
          "at": "pod2",
          "label": "must be in 1a (zonal EBS)",
          "kind": "warn",
          "note": "EBS is zonal: the pod can only run in that AZ."
        }
      ]
    }
  ]
};
