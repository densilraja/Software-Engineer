FLOWS["aws/auto-scaling"] = {
  "title": "The 9 PM flash sale: from 2 to 4 servers and back",
  "nodes": [
    {
      "id": "users",
      "label": "Traffic",
      "sub": "flash sale",
      "icon": "👥",
      "x": 90,
      "y": 230
    },
    {
      "id": "alb",
      "label": "ALB",
      "sub": "spreads load",
      "icon": "⚖️",
      "x": 270,
      "y": 230
    },
    {
      "id": "i1",
      "label": "app-1",
      "sub": "AZ-a",
      "icon": "🖥️",
      "x": 460,
      "y": 60
    },
    {
      "id": "i2",
      "label": "app-2",
      "sub": "AZ-b",
      "icon": "🖥️",
      "x": 460,
      "y": 170
    },
    {
      "id": "i3",
      "label": "app-3",
      "sub": "new · AZ-a",
      "icon": "🆕",
      "x": 460,
      "y": 300
    },
    {
      "id": "i4",
      "label": "app-4",
      "sub": "new · AZ-b",
      "icon": "🆕",
      "x": 460,
      "y": 410
    },
    {
      "id": "cw",
      "label": "CloudWatch alarm",
      "sub": "CPU avg vs 50%",
      "icon": "⏰",
      "w": 170,
      "x": 760,
      "y": 60
    },
    {
      "id": "asg",
      "label": "ASG",
      "sub": "min 2 · max 10",
      "icon": "📈",
      "w": 170,
      "x": 760,
      "y": 230
    },
    {
      "id": "lt",
      "label": "Launch template",
      "sub": "AMI v12, t3.large",
      "icon": "📄",
      "w": 170,
      "x": 760,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Scale in",
      "steps": [
        {
          "from": "asg",
          "to": "cw",
          "label": "avg CPU 20% for 15 min",
          "note": "The sale ends.",
          "vars": {
            "CPU": "20%",
            "Instances": "4"
          }
        },
        {
          "from": "cw",
          "to": "asg",
          "label": "desired 4→2",
          "note": "Scale-in is deliberately slower than scale-out to avoid flapping.",
          "vars": {
            "Desired": "2"
          }
        },
        {
          "from": "alb",
          "to": "i4",
          "label": "deregister & drain",
          "kind": "warn",
          "note": "In-flight requests finish before termination."
        },
        {
          "from": "asg",
          "to": [
            "i3",
            "i4"
          ],
          "label": "terminate",
          "kind": "ok",
          "note": "You stop paying for capacity you don't need.",
          "vars": {
            "Instances": "2"
          }
        }
      ]
    },
    {
      "name": "Scale out",
      "steps": [
        {
          "from": "users",
          "to": "alb",
          "label": "5× normal traffic",
          "kind": "warn",
          "note": "A sale starts and requests surge.",
          "vars": {
            "Traffic": "5x normal"
          }
        },
        {
          "from": "alb",
          "to": [
            "i1",
            "i2"
          ],
          "label": "requests",
          "note": "Only two instances are serving."
        },
        {
          "from": "asg",
          "to": "cw",
          "label": "avg CPU 85%",
          "kind": "err",
          "note": "Average CPU is well above the 50% target.",
          "vars": {
            "CPU": "85%",
            "Instances": "2"
          }
        },
        {
          "from": "cw",
          "to": "asg",
          "label": "alarm → desired 2→4",
          "note": "Target tracking computes how many instances bring CPU back to ~50%.",
          "vars": {
            "Desired": "4"
          }
        },
        {
          "from": "lt",
          "to": "asg",
          "label": "what to launch",
          "note": "The launch template supplies the AMI, type, role and user data."
        },
        {
          "from": "asg",
          "to": [
            "i3",
            "i4"
          ],
          "label": "launch in AZ-a, AZ-b",
          "note": "New instances are balanced across AZs."
        },
        {
          "from": "alb",
          "to": [
            "i3",
            "i4"
          ],
          "label": "healthy → receive traffic",
          "kind": "ok",
          "note": "After warm-up and passing health checks they join the target group.",
          "vars": {
            "Instances": "4",
            "CPU": "48%"
          }
        }
      ]
    }
  ]
};
