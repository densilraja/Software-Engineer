FLOWS["linux/ssh-scp"] = {
  "title": "SSH key auth & port forward",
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
      "name": "Tunnel to DB",
      "steps": [
        {
          "from": "l",
          "to": "b",
          "label": "SSH key auth",
          "kind": "ok",
          "note": "Private key never leaves your laptop; bastion checks public key."
        },
        {
          "from": "b",
          "to": "db",
          "label": "forward :5432",
          "kind": "ok",
          "note": "Encrypted tunnel exposes private DB safely on localhost:15432."
        }
      ]
    }
  ]
};
