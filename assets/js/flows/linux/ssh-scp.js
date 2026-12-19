FLOWS["linux/ssh-scp"] = {
  "title": "Checking the private orders database from your laptop",
  "nodes": [
    {
      "id": "l",
      "label": "Laptop",
      "sub": "id_ed25519 (priv)",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "b",
      "label": "Bastion",
      "sub": "authorized_keys",
      "icon": "🛡️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "db",
      "label": "Private DB",
      "sub": ":5432",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Tunnel to the DB",
      "steps": [
        {
          "from": "l",
          "to": "b",
          "label": "ssh with key to the bastion",
          "note": "Your private key never leaves the laptop; only the bastion has a public IP.",
          "vars": {
            "DB_public": "no"
          }
        },
        {
          "from": "b",
          "to": "db",
          "label": "forward localhost:3306",
          "note": "An encrypted tunnel lets you open the private database on localhost:3306 to check Ravi's order.",
          "kind": "ok",
          "vars": {
            "Tunnel": "localhost:3306"
          }
        }
      ]
    }
  ]
};
