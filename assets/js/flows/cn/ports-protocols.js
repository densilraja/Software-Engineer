FLOWS["cn/ports-protocols"] = {
  "title": "One food app server, many ports",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "52344 ephemeral",
      "icon": "💻",
      "x": 120,
      "y": 260
    },
    {
      "id": "fw",
      "label": "Firewall / SG",
      "sub": "allow list",
      "icon": "🧱",
      "x": 340,
      "y": 260
    },
    {
      "id": "ssh",
      "label": "sshd",
      "sub": ":22",
      "icon": "🔑",
      "x": 620,
      "y": 80
    },
    {
      "id": "nginx",
      "label": "nginx",
      "sub": ":80 / :443",
      "icon": "🌐",
      "x": 620,
      "y": 200
    },
    {
      "id": "tomcat",
      "label": "Tomcat",
      "sub": ":8080",
      "icon": "🐱",
      "x": 620,
      "y": 320
    },
    {
      "id": "mysql",
      "label": "MySQL",
      "sub": ":3306",
      "icon": "🗄️",
      "x": 620,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Packets find their program",
      "steps": [
        {
          "from": "client",
          "to": "fw",
          "label": "to :443",
          "note": "The client opens a connection from a random high port to port 443.",
          "vars": {
            "Port": "443"
          }
        },
        {
          "from": "fw",
          "to": "nginx",
          "label": "443 allowed",
          "note": "The firewall checks its rule list and lets 443 through to nginx.",
          "kind": "ok",
          "vars": {
            "Allowed": "443"
          }
        },
        {
          "from": "nginx",
          "to": "tomcat",
          "label": "proxy :8080",
          "note": "nginx forwards to Tomcat locally on 8080, which the internet never sees directly.",
          "vars": {
            "Tomcat": "8080 (local only)"
          }
        },
        {
          "from": "client",
          "to": "mysql",
          "label": "to :3306",
          "note": "Someone tries the database port straight from the internet.",
          "kind": "warn",
          "vars": {
            "Port": "3306 from internet"
          }
        },
        {
          "at": "fw",
          "label": "3306 blocked",
          "note": "No rule allows it from outside, so the packet is dropped.",
          "kind": "err",
          "code": "sudo ss -tulpn\nnc -zv 10.0.1.25 443",
          "lang": "bash",
          "vars": {
            "Result": "dropped"
          }
        }
      ]
    }
  ]
};
