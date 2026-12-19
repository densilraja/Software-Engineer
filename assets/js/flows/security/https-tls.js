FLOWS["security/https-tls"] = {
  "title": "Ravi's app connects to api.foodapp.in on café Wi-Fi",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's phone",
      "sub": "root CA store",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 260
    },
    {
      "id": "s",
      "label": "api.foodapp.in",
      "sub": "cert + priv key",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "1-RTT handshake",
      "steps": [
        {
          "from": "c",
          "to": "s",
          "label": "ClientHello + key share",
          "note": "The phone proposes TLS 1.3 ciphers and sends its half of the key exchange.",
          "vars": {
            "Encrypted": "no"
          }
        },
        {
          "from": "s",
          "to": "c",
          "label": "ServerHello + certificate",
          "note": "The server sends its half, a certificate for api.foodapp.in signed by a trusted CA, and Finished."
        },
        {
          "at": "c",
          "label": "verify certificate, derive key",
          "note": "The phone checks the certificate chain. Someone on the café Wi-Fi cannot fake it."
        },
        {
          "from": "c",
          "to": "s",
          "label": "encrypted GET /orders",
          "note": "From now on, the order details and token are unreadable to anyone on the network.",
          "kind": "ok",
          "vars": {
            "Encrypted": "yes (AES-GCM)"
          }
        }
      ]
    }
  ]
};
