FLOWS["cn/http"] = {
  "title": "Three requests over HTTP/1.1, HTTP/2 and HTTP/3",
  "nodes": [
    {
      "id": "browser",
      "label": "Browser",
      "sub": "needs a.css, b.js, c.png",
      "icon": "🧑‍💻",
      "w": 200,
      "x": 130,
      "y": 250
    },
    {
      "id": "c1",
      "label": "TCP conn 1",
      "sub": "HTTP/1.1",
      "icon": "🔗",
      "x": 470,
      "y": 70
    },
    {
      "id": "c2",
      "label": "TCP + HTTP/2",
      "sub": "streams 1,3,5",
      "icon": "🧵",
      "w": 160,
      "x": 470,
      "y": 250
    },
    {
      "id": "c3",
      "label": "QUIC (UDP)",
      "sub": "HTTP/3 streams",
      "icon": "⚡",
      "x": 470,
      "y": 430
    },
    {
      "id": "server",
      "label": "Server",
      "sub": "api.acme.com",
      "icon": "🖥️",
      "w": 160,
      "x": 850,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "HTTP/1.1",
      "steps": [
        {
          "from": "browser",
          "to": "c1",
          "label": "GET /a.css",
          "note": "One request in flight per connection."
        },
        {
          "from": "c1",
          "to": "server",
          "label": "GET /a.css",
          "note": "The server is slow on a.css."
        },
        {
          "at": "c1",
          "label": "b.js, c.png wait",
          "kind": "warn",
          "note": "Head-of-line blocking at the request level."
        },
        {
          "from": "server",
          "to": "browser",
          "label": "200 a.css, then b.js, then c.png",
          "kind": "ok",
          "note": "Responses come back strictly in order."
        }
      ]
    },
    {
      "name": "HTTP/2",
      "steps": [
        {
          "from": "browser",
          "to": "c2",
          "label": "3 streams at once",
          "note": "Binary frames from different streams are interleaved on one TCP connection."
        },
        {
          "from": "c2",
          "to": "server",
          "label": "HEADERS ×3 (HPACK)",
          "kind": "ok",
          "note": "Compressed headers; no waiting between requests."
        },
        {
          "from": "server",
          "to": "browser",
          "label": "c.png ready first",
          "kind": "ok",
          "note": "Responses can complete in any order."
        },
        {
          "at": "c2",
          "label": "1 TCP packet lost → all streams stall",
          "kind": "err",
          "note": "TCP delivers bytes in order, so a single loss blocks every stream: TCP-level HOL."
        }
      ]
    },
    {
      "name": "HTTP/3",
      "steps": [
        {
          "from": "browser",
          "to": "c3",
          "label": "QUIC + TLS 1.3 in 1 RTT",
          "note": "Transport and crypto handshakes are combined."
        },
        {
          "from": "c3",
          "to": "server",
          "label": "3 independent streams",
          "note": "QUIC tracks loss per stream."
        },
        {
          "at": "c3",
          "label": "packet of stream 3 lost",
          "kind": "warn",
          "note": "Only stream 3 waits for the retransmission."
        },
        {
          "from": "server",
          "to": "browser",
          "label": "a.css, b.js delivered",
          "kind": "ok",
          "note": "Other streams continue."
        }
      ]
    }
  ]
};
