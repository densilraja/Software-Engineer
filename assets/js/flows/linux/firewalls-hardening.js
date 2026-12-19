FLOWS["linux/firewalls-hardening"] = {
  "title": "Defense layers on a hardened Linux host",
  "nodes": [
    {
      "id": "bot",
      "label": "Scanner Bot",
      "sub": "port 6379 / SSH",
      "icon": "👾",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "fw",
      "label": "ufw / nftables",
      "sub": "default deny",
      "icon": "🛡️",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "app",
      "label": "Nginx :443",
      "sub": "allowed",
      "icon": "🖥️",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "f2b",
      "label": "fail2ban",
      "sub": "5 fails -> ban",
      "icon": "🚫",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Block & allow",
      "steps": [
        {
          "from": "bot",
          "to": "fw",
          "label": "probe :6379",
          "kind": "err",
          "note": "ufw drops port 6379 silently.",
          "vars": {
            "Dropped": "Yes"
          }
        },
        {
          "from": "bot",
          "to": "f2b",
          "label": "5 bad SSH",
          "kind": "err",
          "note": "fail2ban bans the attacker IP for 1 hour.",
          "vars": {
            "Banned": "1 IP"
          }
        },
        {
          "from": "fw",
          "to": "app",
          "label": "HTTPS :443",
          "kind": "ok",
          "note": "Legitimate HTTPS traffic reaches Nginx cleanly.",
          "vars": {
            "Status": "Hardened"
          }
        }
      ]
    }
  ]
};
