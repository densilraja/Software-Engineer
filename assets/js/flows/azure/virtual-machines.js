FLOWS["azure/virtual-machines"] = {
  "title": "VM Scale Set under load",
  "nodes": [
    {
      "id": "users",
      "label": "Users",
      "sub": "traffic",
      "icon": "👥",
      "x": 120,
      "y": 260
    },
    {
      "id": "lb",
      "label": "Load balancer",
      "sub": "public IP",
      "icon": "⚖️",
      "x": 340,
      "y": 260
    },
    {
      "id": "vm1",
      "label": "VM 1",
      "sub": "web",
      "icon": "🖥️",
      "x": 580,
      "y": 120
    },
    {
      "id": "vm2",
      "label": "VM 2",
      "sub": "web",
      "icon": "🖥️",
      "x": 580,
      "y": 260
    },
    {
      "id": "vm3",
      "label": "VM 3",
      "sub": "new",
      "icon": "🖥️",
      "x": 580,
      "y": 400
    },
    {
      "id": "rule",
      "label": "Autoscale",
      "sub": "CPU > 70%",
      "icon": "📈",
      "x": 840,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Scale out",
      "steps": [
        {
          "from": "users",
          "to": "lb",
          "label": "requests",
          "note": "Traffic hits the load balancer.",
          "vars": {
            "Requests": "dinner rush"
          }
        },
        {
          "from": "lb",
          "to": "vm1",
          "label": "spread",
          "note": "It sends requests to healthy VMs.",
          "vars": {
            "VM_1": "CPU 85%"
          }
        },
        {
          "from": "lb",
          "to": "vm2",
          "label": "spread",
          "note": "Both VMs share the load.",
          "vars": {
            "VMs": "2"
          }
        },
        {
          "from": "rule",
          "to": "vm3",
          "label": "add instance",
          "note": "CPU stays high, so the scale set adds a VM from the same image.",
          "kind": "warn",
          "vars": {
            "VMs": "3"
          }
        },
        {
          "from": "lb",
          "to": "vm3",
          "label": "healthy",
          "note": "Once its health probe passes, it gets traffic too.",
          "kind": "ok",
          "code": "az vmss scale -g rg-demo -n web-ss --new-capacity 3",
          "lang": "bash",
          "vars": {
            "VM_3": "in service"
          }
        }
      ]
    }
  ]
};
