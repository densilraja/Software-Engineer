FLOWS["gcp/vpc-networking"] = {
  "title": "Ravi's request reaches the Mumbai backend",
  "nodes": [
    {
      "id": "user",
      "label": "Ravi",
      "sub": "Bengaluru",
      "icon": "📱",
      "x": 110,
      "y": 260
    },
    {
      "id": "glb",
      "label": "Global HTTPS LB",
      "sub": "anycast IP",
      "icon": "🌐",
      "x": 340,
      "y": 260
    },
    {
      "id": "fw",
      "label": "Firewall",
      "sub": "tag order-api",
      "icon": "🛡️",
      "x": 580,
      "y": 120
    },
    {
      "id": "mig",
      "label": "Order MIG",
      "sub": "asia-south1",
      "icon": "🖥️",
      "x": 580,
      "y": 400
    },
    {
      "id": "nat",
      "label": "Cloud NAT",
      "sub": "outbound",
      "icon": "🚪",
      "x": 830,
      "y": 400
    },
    {
      "id": "pay",
      "label": "Payment provider",
      "sub": "internet",
      "icon": "💳",
      "x": 830,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Request",
      "steps": [
        {
          "from": "user",
          "to": "glb",
          "label": "GET /orders",
          "note": "TLS ends at Google's edge near Ravi.",
          "vars": {
            "Edge": "Mumbai PoP"
          }
        },
        {
          "from": "glb",
          "to": "fw",
          "label": "to backend 8080",
          "note": "Health checks and traffic allowed for tag order-api.",
          "vars": {
            "Healthy_backends": "3 of 3"
          }
        },
        {
          "from": "fw",
          "to": "mig",
          "label": "route",
          "note": "The nearest healthy region serves it.",
          "vars": {
            "Served_by": "order-mig asia-south1"
          }
        },
        {
          "from": "mig",
          "to": "nat",
          "label": "call payment API",
          "note": "Private VM, no public IP."
        },
        {
          "from": "nat",
          "to": "pay",
          "label": "outbound via NAT",
          "note": "Provider sees the NAT IP only.",
          "kind": "ok",
          "vars": {
            "Public_IPs_on_VMs": "0"
          },
          "code": "gcloud compute firewall-rules create allow-lb-health --network=foodapp-vpc \\\n  --allow=tcp:8080 --source-ranges=35.191.0.0/16,130.211.0.0/22 --target-tags=order-api",
          "lang": "bash"
        }
      ]
    }
  ]
};
