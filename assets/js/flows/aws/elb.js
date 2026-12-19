FLOWS["aws/elb"] = {
  "title": "The food app's ALB: /orders and /users, and a sick target",
  "nodes": [
    {
      "id": "user",
      "label": "Client",
      "sub": "api.acme.com",
      "icon": "🧑",
      "x": 95,
      "y": 230
    },
    {
      "id": "alb",
      "label": "ALB",
      "sub": "HTTPS:443 · ACM cert",
      "icon": "⚖️",
      "w": 170,
      "x": 270,
      "y": 230
    },
    {
      "id": "o1",
      "label": "orders-1",
      "sub": "AZ-a",
      "icon": "🖥️",
      "x": 560,
      "y": 40
    },
    {
      "id": "o2",
      "label": "orders-2",
      "sub": "AZ-b",
      "icon": "🖥️",
      "x": 560,
      "y": 150
    },
    {
      "id": "u1",
      "label": "users-1",
      "sub": "AZ-a",
      "icon": "🖥️",
      "x": 560,
      "y": 320
    },
    {
      "id": "u2",
      "label": "users-2",
      "sub": "AZ-b",
      "icon": "🖥️",
      "x": 560,
      "y": 430
    },
    {
      "id": "asg",
      "label": "Auto Scaling",
      "sub": "replaces bad nodes",
      "icon": "📈",
      "w": 170,
      "x": 810,
      "y": 150
    },
    {
      "id": "cw",
      "label": "CloudWatch",
      "sub": "5XX, latency",
      "icon": "📊",
      "w": 170,
      "x": 810,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Path routing",
      "steps": [
        {
          "from": "user",
          "to": "alb",
          "label": "GET /orders/42",
          "note": "TLS terminates at the ALB using a free ACM certificate.",
          "vars": {
            "Path": "/orders/48213"
          }
        },
        {
          "at": "alb",
          "label": "rule: /orders/* → tg-orders",
          "note": "Listener rules are evaluated by priority; the first match wins."
        },
        {
          "from": "alb",
          "to": "o1",
          "label": "forward",
          "kind": "ok",
          "note": "Requests are spread across healthy targets in both AZs.",
          "vars": {
            "Target": "orders-1"
          }
        },
        {
          "from": "user",
          "to": "alb",
          "label": "GET /users/7",
          "note": "Another request on the same hostname."
        },
        {
          "from": "alb",
          "to": "u2",
          "label": "rule: /users/* → tg-users",
          "kind": "ok",
          "note": "A different target group serves the users service.",
          "vars": {
            "Target": "users-2"
          }
        }
      ]
    },
    {
      "name": "Unhealthy target",
      "steps": [
        {
          "from": "alb",
          "to": [
            "o1",
            "o2"
          ],
          "label": "GET /actuator/health",
          "note": "Health checks run every 15 s against each target."
        },
        {
          "from": "o2",
          "to": "alb",
          "label": "503 ×3",
          "kind": "err",
          "note": "Orders-2 fails the unhealthy threshold.",
          "vars": {
            "orders_2": "503 x3"
          }
        },
        {
          "at": "alb",
          "label": "o2 marked unhealthy",
          "kind": "warn",
          "note": "New requests only go to orders-1; in-flight ones drain.",
          "vars": {
            "Healthy": "1 of 2"
          }
        },
        {
          "from": "alb",
          "to": "cw",
          "label": "UnHealthyHostCount=1",
          "note": "Metrics and alarms show the problem."
        },
        {
          "from": "asg",
          "to": "o2",
          "label": "terminate & replace",
          "kind": "ok",
          "note": "With ELB health checks enabled, the ASG launches a fresh instance which joins the target group once healthy.",
          "vars": {
            "Healthy": "2 of 2"
          }
        }
      ]
    }
  ]
};
