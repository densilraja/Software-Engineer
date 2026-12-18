FLOWS["security/https-tls"] = {
  "title": "TLS 1.3 1-RTT handshake",
  "nodes": [
    {
      "id": "c",
      "label": "Browser",
      "sub": "root CA store",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 260
    },
    {
      "id": "s",
      "label": "Server",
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
          "label": "ClientHello + keyShare",
          "note": "Browser proposes TLS 1.3 ciphers and sends its ECDHE public share."
        },
        {
          "from": "s",
          "to": "c",
          "label": "ServerHello + Cert",
          "note": "Server sends its key share, signed certificate and Finished."
        },
        {
          "at": "c",
          "label": "verify CA + derive key",
          "kind": "ok",
          "note": "Browser verifies the cert chain and derives the shared symmetric AES key."
        },
        {
          "from": "c",
          "to": "s",
          "label": "Encrypted GET /",
          "kind": "ok",
          "note": "All HTTP data now travels encrypted with AES-GCM."
        }
      ]
    }
  ]
};
