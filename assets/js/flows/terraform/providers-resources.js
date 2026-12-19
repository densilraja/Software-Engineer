FLOWS["terraform/providers-resources"] = {
  "title": "References build a dependency graph: data → SG → instance",
  "nodes": [
    {
      "id": "vpc",
      "label": "var.vpc_id",
      "sub": "input",
      "icon": "🔤",
      "x": 120,
      "y": 120
    },
    {
      "id": "ami",
      "label": "data.aws_ami",
      "sub": "lookup al2023",
      "icon": "🔎",
      "x": 120,
      "y": 380
    },
    {
      "id": "sg",
      "label": "aws_security_group.web",
      "sub": "443 open",
      "icon": "🛡️",
      "w": 210,
      "x": 420,
      "y": 120
    },
    {
      "id": "ec2",
      "label": "aws_instance.web",
      "sub": "t3.micro",
      "icon": "🖥️",
      "w": 190,
      "x": 420,
      "y": 380
    },
    {
      "id": "eip",
      "label": "aws_eip.web",
      "sub": "public IP",
      "icon": "📍",
      "x": 720,
      "y": 380
    },
    {
      "id": "aws",
      "label": "AWS",
      "sub": "ap-south-1",
      "icon": "☁️",
      "x": 880,
      "y": 120,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Create order",
      "steps": [
        {
          "from": "ami",
          "to": "aws",
          "label": "read AMI id (data)",
          "note": "Data sources are read first; they never create anything."
        },
        {
          "from": "vpc",
          "to": "sg",
          "label": "vpc_id = var.vpc_id",
          "note": "Inputs flow into resources."
        },
        {
          "from": "sg",
          "to": "aws",
          "label": "create SG (parallel)",
          "kind": "ok",
          "note": "SG and AMI lookup don't depend on each other, so they run in parallel.",
          "vars": {
            "Created": "security group"
          }
        },
        {
          "from": "sg",
          "to": "ec2",
          "label": "sg.id → instance",
          "note": "Aws_security_group.web.id is referenced → implicit dependency."
        },
        {
          "from": "ami",
          "to": "ec2",
          "label": "ami.id → instance",
          "note": "Ami.id → instance",
          "vars": {
            "Created": "+ instance"
          }
        },
        {
          "from": "ec2",
          "to": "eip",
          "label": "instance.id → EIP",
          "kind": "ok",
          "note": "Instance is created next, then the EIP that references it.",
          "vars": {
            "Created": "+ Elastic IP"
          }
        }
      ]
    },
    {
      "name": "Destroy order",
      "steps": [
        {
          "at": "eip",
          "label": "destroy first",
          "kind": "warn",
          "note": "Destroy walks the graph in reverse."
        },
        {
          "from": "eip",
          "to": "ec2",
          "label": "then instance",
          "kind": "warn",
          "note": "Then instance"
        },
        {
          "from": "ec2",
          "to": "sg",
          "label": "then SG",
          "kind": "warn",
          "note": "An SG can't be deleted while an instance uses it, so the order matters.",
          "vars": {
            "Destroyed": "all, in reverse"
          }
        }
      ]
    }
  ]
};
