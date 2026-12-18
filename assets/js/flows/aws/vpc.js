FLOWS["aws/vpc"] = {
  "title": "Traffic in and out of a VPC with public and private subnets",
  "groups": [
    {
      "label": "VPC 10.0.0.0/16",
      "x": 190,
      "y": 20,
      "w": 610,
      "h": 490
    },
    {
      "label": "Public subnet 10.0.0.0/24 (route 0.0.0.0/0 → IGW)",
      "x": 210,
      "y": 50,
      "w": 570,
      "h": 140
    },
    {
      "label": "Private subnet 10.0.10.0/24 (route 0.0.0.0/0 → NAT)",
      "x": 210,
      "y": 220,
      "w": 570,
      "h": 140
    },
    {
      "label": "Private DB subnet (no internet route)",
      "x": 210,
      "y": 380,
      "w": 570,
      "h": 115
    }
  ],
  "nodes": [
    {
      "id": "internet",
      "label": "Internet",
      "sub": "users · APIs",
      "icon": "🌐",
      "w": 150,
      "x": 90,
      "y": 270
    },
    {
      "id": "igw",
      "label": "Internet GW",
      "icon": "🚪",
      "w": 140,
      "x": 300,
      "y": 110
    },
    {
      "id": "alb",
      "label": "ALB",
      "sub": "public",
      "icon": "⚖️",
      "w": 120,
      "x": 480,
      "y": 110
    },
    {
      "id": "nat",
      "label": "NAT GW",
      "sub": "Elastic IP",
      "icon": "🔁",
      "w": 140,
      "x": 660,
      "y": 110
    },
    {
      "id": "app",
      "label": "App EC2",
      "sub": "10.0.10.25",
      "icon": "🖥️",
      "w": 150,
      "x": 480,
      "y": 280
    },
    {
      "id": "db",
      "label": "RDS",
      "sub": "10.0.20.8",
      "icon": "🗄️",
      "w": 130,
      "x": 480,
      "y": 440
    },
    {
      "id": "s3ep",
      "label": "S3 gateway endpoint",
      "icon": "🔌",
      "w": 200,
      "x": 680,
      "y": 440
    },
    {
      "id": "s3",
      "label": "S3",
      "icon": "🪣",
      "w": 110,
      "x": 900,
      "y": 440
    },
    {
      "id": "ext",
      "label": "Payment API",
      "sub": "api.stripe.com",
      "icon": "💳",
      "w": 160,
      "x": 900,
      "y": 110
    }
  ],
  "scenarios": [
    {
      "name": "Inbound request",
      "steps": [
        {
          "from": "internet",
          "to": "igw",
          "label": "HTTPS to ALB IP",
          "note": "Traffic from the internet enters the VPC only through the Internet Gateway."
        },
        {
          "from": "igw",
          "to": "alb",
          "label": "public subnet",
          "note": "The ALB sits in a public subnet (its route table has 0.0.0.0/0 → IGW) and has public IPs."
        },
        {
          "from": "alb",
          "to": "app",
          "label": "10.0.10.25:8080",
          "note": "It forwards to the app instance's PRIVATE IP via the 'local' route."
        },
        {
          "from": "app",
          "to": "db",
          "label": "5432",
          "note": "The app reaches the database in the DB subnet, which has no internet route at all."
        },
        {
          "from": "internet",
          "to": "app",
          "label": "direct to 10.0.10.25?",
          "kind": "err",
          "note": "Impossible: private IPs aren't routable from the internet."
        }
      ]
    },
    {
      "name": "Outbound from private",
      "steps": [
        {
          "from": "app",
          "to": "nat",
          "label": "POST api.stripe.com",
          "note": "The private app needs to call an external API."
        },
        {
          "from": "nat",
          "to": "igw",
          "label": "source NAT → Elastic IP",
          "note": "The NAT Gateway (in a public subnet) replaces the private source IP with its own Elastic IP."
        },
        {
          "from": "igw",
          "to": "ext",
          "label": "request",
          "note": "Out to the internet."
        },
        {
          "from": "ext",
          "to": "app",
          "label": "response (via NAT)",
          "kind": "ok",
          "note": "Responses come back through the NAT, but nobody on the internet can START a connection to the app."
        },
        {
          "from": "app",
          "to": "s3ep",
          "label": "GetObject",
          "kind": "ok",
          "note": "For S3, a gateway endpoint in the route table keeps traffic on the AWS network and avoids NAT processing charges."
        },
        {
          "from": "s3ep",
          "to": "s3",
          "label": "private path",
          "kind": "ok",
          "note": "Bucket policies can even require this endpoint (aws:SourceVpce)."
        }
      ]
    }
  ]
};
