FLOWS["cn"] = {
  "title": "Ravi opens the food app's website: DNS, TCP, TLS, HTTP",
  "nodes": [
    {
      "id": "browser",
      "label": "Browser",
      "sub": "cache · OS resolver",
      "icon": "🌐",
      "x": 100,
      "y": 260
    },
    {
      "id": "resolver",
      "label": "DNS Resolver",
      "sub": "ISP / 8.8.8.8",
      "icon": "📒",
      "x": 340,
      "y": 90
    },
    {
      "id": "root",
      "label": "Root server",
      "sub": ".",
      "icon": "🌳",
      "x": 580,
      "y": 50,
      "w": 140
    },
    {
      "id": "tld",
      "label": "TLD server",
      "sub": ".com",
      "icon": "🏷️",
      "x": 760,
      "y": 90,
      "w": 140
    },
    {
      "id": "auth",
      "label": "Authoritative NS",
      "sub": "example.com",
      "icon": "📜",
      "x": 910,
      "y": 200,
      "w": 150
    },
    {
      "id": "router",
      "label": "Router / ISP",
      "sub": "NAT · routing",
      "icon": "📡",
      "x": 340,
      "y": 380
    },
    {
      "id": "cdn",
      "label": "Load balancer",
      "sub": "TLS termination",
      "icon": "⚖️",
      "x": 620,
      "y": 380
    },
    {
      "id": "server",
      "label": "Web server",
      "sub": "nginx / app",
      "icon": "🖥️",
      "x": 880,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "DNS lookup",
      "steps": [
        {
          "at": "browser",
          "label": "check caches",
          "note": "Browser cache, then OS cache and /etc/hosts.",
          "vars": {
            "Cache": "miss"
          }
        },
        {
          "from": "browser",
          "to": "resolver",
          "label": "A example.com?",
          "note": "A recursive query over UDP port 53 to the configured resolver.",
          "vars": {
            "Asking": "resolver (UDP 53)"
          }
        },
        {
          "from": "resolver",
          "to": "root",
          "label": "example.com?",
          "note": "The resolver iterates."
        },
        {
          "from": "root",
          "to": "resolver",
          "label": "ask .com TLD",
          "note": "Referral to the .com TLD name servers.",
          "vars": {
            "Next": ".com servers"
          }
        },
        {
          "from": "resolver",
          "to": "tld",
          "label": "example.com?",
          "note": "Next hop of the iterative lookup."
        },
        {
          "from": "tld",
          "to": "resolver",
          "label": "ask ns1.example.com",
          "note": "Referral to the domain's authoritative name servers (the NS records).",
          "vars": {
            "Next": "site's own name server"
          }
        },
        {
          "from": "resolver",
          "to": "auth",
          "label": "A example.com?",
          "note": "Finally the server that actually owns the zone."
        },
        {
          "from": "auth",
          "to": "resolver",
          "label": "93.184.215.14 TTL 300",
          "kind": "ok",
          "note": "The answer comes with a TTL, so every cache along the way can keep it for 5 minutes.",
          "vars": {
            "IP": "93.184.215.14",
            "TTL": "300s"
          }
        },
        {
          "from": "resolver",
          "to": "browser",
          "label": "93.184.215.14",
          "kind": "ok",
          "note": "The browser now has an IP address to connect to.",
          "vars": {
            "Browser_has": "IP"
          }
        }
      ]
    },
    {
      "name": "TCP + TLS + HTTP",
      "steps": [
        {
          "from": "browser",
          "to": "router",
          "label": "SYN",
          "note": "TCP 3-way handshake starts.",
          "vars": {
            "TCP": "SYN sent"
          }
        },
        {
          "from": "router",
          "to": "cdn",
          "label": "SYN",
          "note": "Routers forward hop by hop using routing tables (BGP between ISPs)."
        },
        {
          "from": "cdn",
          "to": "browser",
          "label": "SYN-ACK",
          "note": "Server acknowledges and sends its own sequence number."
        },
        {
          "from": "browser",
          "to": "cdn",
          "label": "ACK",
          "kind": "ok",
          "note": "Connection established after 1 round trip.",
          "vars": {
            "TCP": "connected (1 round trip)"
          }
        },
        {
          "from": "browser",
          "to": "cdn",
          "label": "ClientHello",
          "note": "TLS 1.3: supported ciphers and a key share."
        },
        {
          "from": "cdn",
          "to": "browser",
          "label": "ServerHello + cert",
          "note": "Server picks the cipher, sends its key share and certificate."
        },
        {
          "at": "browser",
          "label": "derive session keys",
          "note": "Both sides compute the same symmetric key with ECDHE.",
          "vars": {
            "TLS": "keys ready"
          }
        },
        {
          "from": "browser",
          "to": "cdn",
          "label": "GET / (encrypted)",
          "note": "The HTTP request travels encrypted.",
          "vars": {
            "Request": "GET / (encrypted)"
          }
        },
        {
          "from": "cdn",
          "to": "server",
          "label": "proxy to upstream",
          "note": "The load balancer terminates TLS and forwards to a healthy backend.",
          "vars": {
            "Backend": "healthy server 2"
          }
        },
        {
          "from": "server",
          "to": "cdn",
          "label": "200 OK text/html",
          "kind": "ok",
          "note": "The server renders or serves the page."
        },
        {
          "from": "cdn",
          "to": "browser",
          "label": "200 OK",
          "kind": "ok",
          "note": "The browser parses HTML, builds the DOM and CSSOM, fetches CSS/JS/images (more requests), then lays out and paints.",
          "vars": {
            "Page": "menu shown to Ravi"
          }
        }
      ]
    }
  ]
};
