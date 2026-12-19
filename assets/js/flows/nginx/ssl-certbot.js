FLOWS["nginx/ssl-certbot"] = {
  "title": "Getting a certificate",
  "nodes": [
    {
      "id": "certbot",
      "label": "Certbot",
      "sub": "on server",
      "icon": "🤖",
      "x": 140,
      "y": 260
    },
    {
      "id": "le",
      "label": "Let's Encrypt",
      "sub": "CA",
      "icon": "🔐",
      "x": 420,
      "y": 100
    },
    {
      "id": "nginx",
      "label": "nginx",
      "sub": ":80 challenge",
      "icon": "🌐",
      "x": 420,
      "y": 420
    },
    {
      "id": "certs",
      "label": "/etc/letsencrypt",
      "sub": "fullchain + key",
      "icon": "📜",
      "x": 700,
      "y": 260
    },
    {
      "id": "user",
      "label": "Browser",
      "sub": "https",
      "icon": "🧑",
      "x": 900,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Issue and use",
      "steps": [
        {
          "from": "certbot",
          "to": "le",
          "label": "request cert",
          "note": "Certbot asks for a certificate for the domain.",
          "vars": {
            "Domain": "shop.example"
          }
        },
        {
          "from": "le",
          "to": "nginx",
          "label": "HTTP-01 challenge",
          "note": "The CA fetches a token from http://domain/.well-known/ to prove you control it.",
          "vars": {
            "Proof": "token fetched"
          }
        },
        {
          "from": "certbot",
          "to": "certs",
          "label": "save + edit config",
          "note": "Certs are saved and nginx gets a 443 block and redirect.",
          "kind": "ok",
          "vars": {
            "Cert": "valid 90 days"
          }
        },
        {
          "from": "user",
          "to": "nginx",
          "label": "HTTPS",
          "note": "Browsers now get a trusted padlock.",
          "kind": "ok",
          "code": "sudo certbot --nginx -d shop.example.com\nsudo certbot renew --dry-run",
          "lang": "bash",
          "vars": {
            "Padlock": "yes"
          }
        }
      ]
    }
  ]
};
