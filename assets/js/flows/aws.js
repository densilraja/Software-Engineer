FLOWS["aws"] = {
  "title": "The food app on AWS: Ravi's order request, then a sale spike and an AZ failure",
  "nodes": [
    {
      "id": "user",
      "label": "User",
      "icon": "🧑",
      "x": 90,
      "y": 160,
      "w": 120
    },
    {
      "id": "r53",
      "label": "Route 53",
      "sub": "DNS",
      "icon": "🧭",
      "x": 90,
      "y": 330,
      "w": 130
    },
    {
      "id": "cf",
      "label": "CloudFront",
      "sub": "CDN + WAF",
      "icon": "🌍",
      "x": 330,
      "y": 90,
      "w": 150
    },
    {
      "id": "s3",
      "label": "S3",
      "sub": "static assets",
      "icon": "🪣",
      "x": 930,
      "y": 90,
      "w": 120
    },
    {
      "id": "alb",
      "label": "ALB",
      "sub": "public subnets",
      "icon": "⚖️",
      "x": 330,
      "y": 300
    },
    {
      "id": "asg1",
      "label": "EC2 (AZ-a)",
      "sub": "Auto Scaling",
      "icon": "🖥️",
      "x": 560,
      "y": 200
    },
    {
      "id": "asg2",
      "label": "EC2 (AZ-b)",
      "sub": "Auto Scaling",
      "icon": "🖥️",
      "x": 560,
      "y": 350
    },
    {
      "id": "rds",
      "label": "RDS Multi-AZ",
      "sub": "private subnet",
      "icon": "🗄️",
      "kind": "db",
      "x": 760,
      "y": 270,
      "w": 150
    },
    {
      "id": "cache",
      "label": "ElastiCache",
      "sub": "Redis",
      "icon": "⚡",
      "x": 760,
      "y": 440,
      "w": 140
    },
    {
      "id": "iam",
      "label": "IAM role",
      "sub": "least privilege",
      "icon": "🔑",
      "x": 930,
      "y": 195,
      "w": 140
    },
    {
      "id": "cw",
      "label": "CloudWatch",
      "sub": "metrics · alarms",
      "icon": "📈",
      "x": 930,
      "y": 440,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Request path",
      "steps": [
        {
          "from": "user",
          "to": "r53",
          "label": "app.example.com?",
          "note": "Ravi opens foodapp.in. Route 53 resolves the domain (alias record to CloudFront).",
          "vars": {
            "Request": "GET /api/orders",
            "Instances": "2"
          }
        },
        {
          "from": "user",
          "to": "cf",
          "label": "HTTPS",
          "note": "CloudFront edge locations terminate TLS close to the user."
        },
        {
          "from": "cf",
          "to": "s3",
          "label": "GET /app.js",
          "note": "Static files come from S3 (private bucket, accessed via Origin Access Control) and are cached at the edge.",
          "vars": {
            "Served_from": "S3 via CloudFront"
          }
        },
        {
          "from": "cf",
          "to": "alb",
          "label": "GET /api/orders",
          "note": "API calls go to the Application Load Balancer in the public subnets."
        },
        {
          "from": "alb",
          "to": "asg1",
          "label": "target group",
          "note": "EC2 instances sit in private subnets: no public IP."
        },
        {
          "from": "asg1",
          "to": "iam",
          "label": "assume role",
          "note": "The instance profile gives temporary credentials."
        },
        {
          "from": "asg1",
          "to": "cache",
          "label": "GET order:42",
          "note": "Hot data from ElastiCache.",
          "vars": {
            "Cache": "hit for order:48213"
          }
        },
        {
          "from": "asg1",
          "to": "rds",
          "label": "SELECT",
          "note": "RDS in private DB subnets."
        },
        {
          "from": "rds",
          "to": "asg1",
          "label": "rows",
          "kind": "ok",
          "note": "Data returned."
        },
        {
          "from": "asg1",
          "to": "alb",
          "label": "200",
          "kind": "ok",
          "note": "Response travels back through ALB and CloudFront.",
          "vars": {
            "Status": "200"
          }
        },
        {
          "from": "asg1",
          "to": "cw",
          "label": "metrics + logs",
          "note": "CloudWatch collects CPU, latency and logs."
        }
      ]
    },
    {
      "name": "Scaling & failover",
      "steps": [
        {
          "from": "cw",
          "to": "asg1",
          "label": "CPU > 70% alarm",
          "kind": "warn",
          "note": "A target-tracking policy notices load rising.",
          "vars": {
            "CPU": "78%"
          }
        },
        {
          "at": "asg2",
          "label": "launch instance",
          "note": "Auto Scaling launches new instances from the launch template across both AZs.",
          "vars": {
            "Instances": "3"
          }
        },
        {
          "from": "alb",
          "to": "asg2",
          "label": "health check ✓ → in service",
          "kind": "ok",
          "note": "Only healthy targets receive traffic."
        },
        {
          "at": "rds",
          "label": "AZ-a outage",
          "kind": "err",
          "note": "The primary DB's AZ fails.",
          "vars": {
            "DB": "AZ-a down"
          }
        },
        {
          "at": "rds",
          "label": "failover to standby",
          "kind": "ok",
          "note": "RDS flips the DNS endpoint to the standby in about 60–120 s.",
          "vars": {
            "DB": "standby in AZ-b"
          }
        },
        {
          "from": "alb",
          "to": "asg2",
          "label": "traffic to AZ-b",
          "kind": "ok",
          "note": "The ALB stops routing to unhealthy targets in AZ-a.",
          "vars": {
            "Serving_AZ": "AZ-b"
          }
        }
      ]
    }
  ]
};
