FLOWS["cn/https-tls"] = {
  "title": "TLS 1.3 handshake and certificate verification",
  "nodes": [
    {
      "id": "client",
      "label": "Browser",
      "sub": "trust store",
      "icon": "🧑‍💻",
      "w": 160,
      "x": 120,
      "y": 250
    },
    {
      "id": "server",
      "label": "api.acme.com",
      "sub": "private key",
      "icon": "🖥️",
      "w": 160,
      "x": 860,
      "y": 250
    },
    {
      "id": "leaf",
      "label": "Leaf cert",
      "sub": "SAN api.acme.com",
      "icon": "📄",
      "w": 160,
      "x": 490,
      "y": 70
    },
    {
      "id": "inter",
      "label": "Intermediate CA",
      "sub": "signed leaf",
      "icon": "🏛️",
      "w": 170,
      "x": 490,
      "y": 250
    },
    {
      "id": "root",
      "label": "Root CA",
      "sub": "pre-installed",
      "icon": "🔏",
      "x": 490,
      "y": 430
    },
    {
      "id": "mitm",
      "label": "Attacker",
      "sub": "fake cert",
      "icon": "🕵️",
      "x": 860,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Handshake",
      "steps": [
        {
          "from": "client",
          "to": "server",
          "label": "ClientHello + key share, SNI",
          "note": "Supported ciphers, an ephemeral X25519 public key and the hostname.",
          "vars": {
            "Host": "api.acme.com"
          }
        },
        {
          "from": "server",
          "to": "client",
          "label": "ServerHello + key share",
          "note": "Both sides can now compute the same shared secret (ECDHE).",
          "vars": {
            "Shared_secret": "ready"
          }
        },
        {
          "from": "server",
          "to": "client",
          "label": "{Certificate, CertificateVerify, Finished}",
          "note": "Already encrypted."
        },
        {
          "from": "client",
          "to": "leaf",
          "label": "hostname & dates ok?",
          "note": "SAN must match api.acme.com and the cert must be valid now.",
          "vars": {
            "Name_and_dates": "ok"
          }
        },
        {
          "from": "leaf",
          "to": "inter",
          "label": "signature check",
          "note": "The intermediate's public key verifies the leaf's signature."
        },
        {
          "from": "inter",
          "to": "root",
          "label": "signature check",
          "kind": "ok",
          "note": "The root is in the browser's trust store: chain trusted.",
          "vars": {
            "Chain": "trusted"
          }
        },
        {
          "from": "client",
          "to": "server",
          "label": "Finished",
          "kind": "ok",
          "note": "1 RTT total.",
          "vars": {
            "Handshake": "done in 1 RTT"
          }
        }
      ]
    },
    {
      "name": "MITM blocked",
      "steps": [
        {
          "from": "client",
          "to": "mitm",
          "label": "ClientHello (intercepted)",
          "note": "An attacker on public Wi-Fi intercepts the connection.",
          "vars": {
            "Wi-Fi": "cafe, attacker in the middle"
          }
        },
        {
          "from": "mitm",
          "to": "client",
          "label": "self-signed cert for api.acme.com",
          "kind": "warn",
          "note": "The attacker can't get a trusted CA to sign for a domain they don't control.",
          "vars": {
            "Cert": "self-signed"
          }
        },
        {
          "at": "client",
          "label": "chain doesn't reach a trusted root",
          "kind": "err",
          "note": "NET::ERR_CERT_AUTHORITY_INVALID: the browser refuses to continue.",
          "vars": {
            "Browser": "refused, data safe"
          }
        }
      ]
    }
  ]
};
