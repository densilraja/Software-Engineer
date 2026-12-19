FLOWS["devops-projects/p05-alb-asg"] = {
  "title": "Load balanced and self healing",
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
      "id": "alb",
      "label": "ALB",
      "sub": "2 AZs",
      "icon": "⚖️",
      "x": 340,
      "y": 260
    },
    {
      "id": "i1",
      "label": "EC2 AZ a",
      "sub": "healthy",
      "icon": "🖥️",
      "x": 600,
      "y": 100
    },
    {
      "id": "i2",
      "label": "EC2 AZ b",
      "sub": "unhealthy",
      "icon": "🖥️",
      "x": 600,
      "y": 260
    },
    {
      "id": "i3",
      "label": "EC2 new",
      "sub": "from template",
      "icon": "🖥️",
      "x": 600,
      "y": 420
    },
    {
      "id": "asg",
      "label": "ASG",
      "sub": "min 2 max 4",
      "icon": "🔁",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "One instance dies",
      "steps": [
        {
          "from": "users",
          "to": "alb",
          "label": "requests",
          "note": "The ALB spreads traffic across healthy targets."
        },
        {
          "from": "alb",
          "to": "i1",
          "label": "forward",
          "note": "Instance in AZ a serves.",
          "kind": "ok"
        },
        {
          "at": "i2",
          "label": "health check fails",
          "note": "Instance in AZ b stops answering /health.",
          "kind": "err"
        },
        {
          "from": "asg",
          "to": "i3",
          "label": "replace",
          "note": "The ASG terminates it and launches a new one.",
          "kind": "warn"
        },
        {
          "from": "alb",
          "to": "i3",
          "label": "healthy again",
          "note": "Once its checks pass, it gets traffic.",
          "kind": "ok",
          "code": "aws elbv2 describe-target-health --target-group-arn <arn>",
          "lang": "bash"
        }
      ]
    }
  ]
};
