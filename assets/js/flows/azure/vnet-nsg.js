FLOWS["azure/vnet-nsg"] = {
  "title": "Traffic through NSGs",
  "nodes": [
    {
      "id": "net",
      "label": "Internet",
      "sub": "client",
      "icon": "🌍",
      "x": 120,
      "y": 260
    },
    {
      "id": "nsgw",
      "label": "NSG web",
      "sub": "80, 443 allow",
      "icon": "🛡️",
      "x": 340,
      "y": 260
    },
    {
      "id": "web",
      "label": "Web subnet",
      "sub": "10.10.1.0/24",
      "icon": "🖥️",
      "x": 560,
      "y": 260
    },
    {
      "id": "nsgd",
      "label": "NSG db",
      "sub": "3306 from web",
      "icon": "🛡️",
      "x": 780,
      "y": 260
    },
    {
      "id": "db",
      "label": "DB subnet",
      "sub": "10.10.2.0/24",
      "icon": "🗄️",
      "x": 780,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Web allowed, DB private",
      "steps": [
        {
          "from": "net",
          "to": "nsgw",
          "label": ":443",
          "note": "Priority 100 allows HTTPS.",
          "kind": "ok",
          "vars": {
            "Rule": "100 allow 443"
          }
        },
        {
          "from": "nsgw",
          "to": "web",
          "label": "to VM",
          "note": "The request reaches the web VM.",
          "vars": {
            "Reached": "web VM"
          }
        },
        {
          "from": "web",
          "to": "nsgd",
          "label": ":3306",
          "note": "The app connects to the DB subnet.",
          "vars": {
            "To": "DB port 3306"
          }
        },
        {
          "from": "nsgd",
          "to": "db",
          "label": "allowed from web",
          "note": "Only the web subnet is allowed in. Internet traffic to 3306 is denied by default.",
          "kind": "ok",
          "code": "az network nsg rule list -g rg-demo --nsg-name nsg-web -o table",
          "lang": "bash",
          "vars": {
            "Internet_to_3306": "blocked"
          }
        }
      ]
    }
  ]
};
