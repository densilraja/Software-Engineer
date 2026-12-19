FLOWS["aws/security-groups-nacl"] = {
  "title": "Packets through a NACL (subnet) and security groups (instances)",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "internet",
      "icon": "🧑",
      "w": 130,
      "x": 100,
      "y": 120
    },
    {
      "id": "attacker",
      "label": "Attacker",
      "sub": "203.0.113.9",
      "icon": "😈",
      "w": 150,
      "x": 100,
      "y": 400,
      "kind": "bad"
    },
    {
      "id": "nacl",
      "label": "NACL",
      "sub": "stateless · ordered",
      "icon": "🚧",
      "w": 160,
      "x": 470,
      "y": 260
    },
    {
      "id": "albsg",
      "label": "alb-sg",
      "sub": "443 from 0.0.0.0/0",
      "icon": "🛡️",
      "w": 180,
      "x": 720,
      "y": 90
    },
    {
      "id": "appsg",
      "label": "app-sg",
      "sub": "8080 from alb-sg",
      "icon": "🛡️",
      "w": 180,
      "x": 720,
      "y": 260
    },
    {
      "id": "dbsg",
      "label": "db-sg",
      "sub": "5432 from app-sg",
      "icon": "🛡️",
      "w": 180,
      "x": 720,
      "y": 430
    },
    {
      "id": "app",
      "label": "App",
      "icon": "🖥️",
      "w": 100,
      "x": 920,
      "y": 260
    },
    {
      "id": "db",
      "label": "RDS",
      "icon": "🗄️",
      "w": 100,
      "x": 920,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Allowed path",
      "steps": [
        {
          "from": "client",
          "to": "nacl",
          "label": "TCP 443",
          "note": "Inbound traffic first meets the subnet's NACL."
        },
        {
          "from": "nacl",
          "to": "albsg",
          "label": "allowed",
          "note": "Then the load balancer's security group: 443 from anywhere is allowed."
        },
        {
          "from": "albsg",
          "to": "appsg",
          "label": "8080",
          "note": "The ALB forwards to the app."
        },
        {
          "from": "appsg",
          "to": "app",
          "label": "accepted",
          "kind": "ok",
          "note": "The app receives the request."
        },
        {
          "from": "app",
          "to": "dbsg",
          "label": "5432",
          "note": "The app connects to the DB; db-sg allows 5432 only from app-sg."
        },
        {
          "from": "dbsg",
          "to": "db",
          "label": "accepted",
          "kind": "ok",
          "note": "Connected.",
          "vars": {
            "DB_reachable_from": "app only"
          }
        },
        {
          "from": "app",
          "to": "client",
          "label": "response",
          "kind": "ok",
          "note": "Security groups are STATEFUL: replies are allowed automatically."
        }
      ]
    },
    {
      "name": "Blocked traffic",
      "steps": [
        {
          "from": "attacker",
          "to": "nacl",
          "label": "TCP 443",
          "kind": "warn",
          "note": "Traffic from a known bad range."
        },
        {
          "at": "nacl",
          "label": "rule 90 DENY 203.0.113.0/24",
          "kind": "err",
          "note": "NACLs support DENY rules and are evaluated in order, so rule 90 blocks it before rule 100 could allow it.",
          "vars": {
            "Bad_range": "denied"
          }
        },
        {
          "from": "client",
          "to": "dbsg",
          "label": "5432 direct?",
          "kind": "err",
          "note": "Someone tries to reach the database directly.",
          "vars": {
            "DB_direct": "blocked"
          }
        }
      ]
    }
  ]
};
