FLOWS["aws/global-infra"] = {
  "title": "Users → nearest edge → Region with 3 Availability Zones",
  "nodes": [
    {
      "id": "user",
      "label": "User in Chennai",
      "icon": "🧑",
      "w": 160,
      "x": 110,
      "y": 90
    },
    {
      "id": "edge",
      "label": "Edge location",
      "sub": "CloudFront / Route 53",
      "icon": "📍",
      "w": 190,
      "x": 130,
      "y": 260
    },
    {
      "id": "azA",
      "label": "AZ ap-south-1a",
      "sub": "data center(s)",
      "icon": "🏢",
      "w": 180,
      "x": 480,
      "y": 110
    },
    {
      "id": "azB",
      "label": "AZ ap-south-1b",
      "sub": "data center(s)",
      "icon": "🏢",
      "w": 180,
      "x": 700,
      "y": 110
    },
    {
      "id": "azC",
      "label": "AZ ap-south-1c",
      "sub": "data center(s)",
      "icon": "🏢",
      "w": 180,
      "x": 590,
      "y": 270
    },
    {
      "id": "dr",
      "label": "Region ap-southeast-1",
      "sub": "DR copy (Singapore)",
      "icon": "🌏",
      "w": 210,
      "x": 600,
      "y": 450
    },
    {
      "id": "you",
      "label": "You",
      "sub": "data, IAM, OS, SGs",
      "icon": "🛡️",
      "w": 170,
      "x": 130,
      "y": 450
    },
    {
      "id": "aws",
      "label": "AWS",
      "sub": "hardware, facilities",
      "icon": "🏭",
      "w": 170,
      "x": 880,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Multi-AZ request",
      "steps": [
        {
          "from": "user",
          "to": "edge",
          "label": "https://shop.example.com",
          "note": "DNS and static content are served from the nearest of hundreds of edge locations.",
          "vars": {
            "Region": "Mumbai",
            "AZs_up": "3"
          }
        },
        {
          "from": "edge",
          "to": "azA",
          "label": "dynamic request",
          "note": "API requests go to the Region."
        },
        {
          "from": "edge",
          "to": "azB",
          "label": "next request",
          "note": "AZs are physically separate (power, cooling, network) but connected with low-latency links."
        },
        {
          "at": "azA",
          "label": "AZ outage",
          "kind": "err",
          "note": "A whole AZ goes down (power failure, flood).",
          "vars": {
            "AZs_up": "2"
          }
        },
        {
          "from": "edge",
          "to": "azC",
          "label": "traffic shifts",
          "kind": "ok",
          "note": "Health checks stop sending traffic to the failed AZ."
        },
        {
          "from": "azB",
          "to": "dr",
          "label": "async replication",
          "note": "For disaster recovery, data is also copied to another Region (S3 CRR, Aurora Global, DynamoDB Global Tables).",
          "vars": {
            "DR_copy": "Hyderabad region"
          }
        }
      ]
    },
    {
      "name": "Shared responsibility",
      "steps": [
        {
          "at": "aws",
          "label": "security OF the cloud",
          "note": "AWS secures data centers, hardware, network, hypervisors and the internals of managed services."
        },
        {
          "at": "you",
          "label": "security IN the cloud",
          "note": "You secure IAM, data encryption, security groups, OS patches on EC2 and your application."
        },
        {
          "from": "you",
          "to": "azA",
          "label": "EC2: you patch the OS",
          "kind": "warn",
          "note": "On EC2 (IaaS) you own a lot: OS, runtime, app."
        },
        {
          "from": "aws",
          "to": "azB",
          "label": "RDS: AWS patches the engine",
          "kind": "ok",
          "note": "On managed services like RDS, Lambda and S3, AWS takes over more of the stack, so your share shrinks."
        }
      ]
    }
  ]
};
