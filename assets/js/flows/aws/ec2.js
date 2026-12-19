FLOWS["aws/ec2"] = {
  "title": "Launching an order-service server from a template",
  "nodes": [
    {
      "id": "you",
      "label": "You / ASG",
      "sub": "RunInstances",
      "icon": "🧑‍💻",
      "w": 160,
      "x": 110,
      "y": 90
    },
    {
      "id": "lt",
      "label": "Launch template",
      "sub": "AMI · m7g.large · SG · role",
      "icon": "📝",
      "w": 230,
      "x": 380,
      "y": 90
    },
    {
      "id": "ami",
      "label": "AMI",
      "sub": "Amazon Linux 2023",
      "icon": "💿",
      "w": 170,
      "x": 110,
      "y": 270
    },
    {
      "id": "ebs",
      "label": "EBS root volume",
      "sub": "gp3 20 GB",
      "icon": "💾",
      "w": 170,
      "x": 380,
      "y": 270
    },
    {
      "id": "host",
      "label": "Physical host",
      "sub": "Nitro hypervisor",
      "icon": "🏭",
      "w": 170,
      "x": 780,
      "y": 90
    },
    {
      "id": "ec2",
      "label": "EC2 instance",
      "sub": "pending → running",
      "icon": "🖥️",
      "w": 180,
      "x": 680,
      "y": 260
    },
    {
      "id": "userdata",
      "label": "User data",
      "sub": "install Java, start app",
      "icon": "📜",
      "w": 190,
      "x": 880,
      "y": 420
    },
    {
      "id": "sg",
      "label": "Security group",
      "sub": "8080 from ALB only",
      "icon": "🛡️",
      "w": 180,
      "x": 650,
      "y": 440
    },
    {
      "id": "alb",
      "label": "ALB",
      "sub": "health check /health",
      "icon": "⚖️",
      "w": 160,
      "x": 380,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Launch & boot",
      "steps": [
        {
          "from": "you",
          "to": "lt",
          "label": "launch from template",
          "note": "A launch template captures everything: AMI, instance type, subnet, security group, IAM role, user data.",
          "vars": {
            "State": "-"
          }
        },
        {
          "from": "lt",
          "to": "host",
          "label": "place on host",
          "note": "EC2 picks a physical host in the chosen AZ."
        },
        {
          "from": "ami",
          "to": "ebs",
          "label": "copy image to root volume",
          "note": "The AMI's snapshot becomes the instance's root EBS volume."
        },
        {
          "from": "ebs",
          "to": "ec2",
          "label": "attach & boot",
          "note": "State: pending.",
          "vars": {
            "State": "pending"
          }
        },
        {
          "from": "userdata",
          "to": "ec2",
          "label": "cloud-init runs script",
          "note": "On first boot, user data installs Java, pulls the jar from S3 (using the instance role) and starts the service.",
          "code": "#!/bin/bash\ndnf install -y java-21-amazon-corretto\naws s3 cp s3://acme-artifacts/orders.jar /opt/app.jar\nsystemctl enable --now orders"
        },
        {
          "at": "ec2",
          "label": "running",
          "kind": "ok",
          "note": "State: running.",
          "vars": {
            "State": "running"
          }
        },
        {
          "from": "sg",
          "to": "ec2",
          "label": "allow 8080 from ALB SG",
          "note": "The security group only lets the load balancer in."
        },
        {
          "from": "alb",
          "to": "ec2",
          "label": "GET /health → 200",
          "kind": "ok",
          "note": "Once health checks pass, the ALB starts sending real traffic.",
          "vars": {
            "In_service": "yes"
          }
        }
      ]
    },
    {
      "name": "Stop vs terminate",
      "steps": [
        {
          "from": "you",
          "to": "ec2",
          "label": "StopInstances",
          "kind": "warn",
          "note": "Stop: the VM shuts down, compute billing stops.",
          "vars": {
            "State": "stopped",
            "Compute_bill": "stopped"
          }
        },
        {
          "at": "ebs",
          "label": "EBS kept (still billed)",
          "note": "The root EBS volume and data survive."
        },
        {
          "from": "you",
          "to": "ec2",
          "label": "TerminateInstances",
          "kind": "err",
          "note": "Terminate: the instance is gone for good…"
        },
        {
          "at": "ebs",
          "label": "root volume deleted",
          "kind": "err",
          "note": "…and by default the root volume is deleted too.",
          "vars": {
            "State": "terminated",
            "Disk": "deleted"
          }
        }
      ]
    }
  ]
};
