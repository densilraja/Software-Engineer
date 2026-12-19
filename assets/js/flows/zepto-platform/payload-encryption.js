FLOWS["zepto-platform/payload-encryption"] = {
  "title": "An encrypted add-to-cart call",
  "nodes": [
    {
      "id": "spa",
      "label": "SPA",
      "sub": "WebCrypto",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "filter",
      "label": "Encryption filter",
      "sub": "decrypt / encrypt",
      "icon": "🔐",
      "x": 380,
      "y": 260,
      "w": 170
    },
    {
      "id": "ctrl",
      "label": "CartController",
      "sub": "plain JSON",
      "icon": "🛒",
      "x": 660,
      "y": 260
    },
    {
      "id": "bad",
      "label": "Tampered body",
      "sub": "1 byte changed",
      "icon": "🦹",
      "x": 380,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Round trip",
      "steps": [
        {
          "from": "spa",
          "to": "filter",
          "label": "{\"payload\":\"q8Fz...\"}",
          "note": "The SPA encrypts {\"productId\":7,\"quantity\":2} with AES-GCM and sends the envelope with X-Key-Id: v1."
        },
        {
          "at": "filter",
          "label": "decrypt with key v1",
          "note": "IV taken from the first 12 bytes; the GCM tag verifies the payload was not changed.",
          "kind": "ok"
        },
        {
          "from": "filter",
          "to": "ctrl",
          "label": "{\"productId\":7,\"quantity\":2}",
          "note": "The controller and @Valid see normal JSON."
        },
        {
          "from": "ctrl",
          "to": "filter",
          "label": "CartResponse JSON",
          "note": "The response body is captured by ContentCachingResponseWrapper."
        },
        {
          "from": "filter",
          "to": "spa",
          "label": "encrypted response",
          "note": "Encrypted with a fresh IV; headers X-Payload-Encrypted: true and X-Key-Id: v1.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Tampering",
      "steps": [
        {
          "from": "bad",
          "to": "filter",
          "label": "modified payload",
          "note": "One byte of the ciphertext was changed on the way.",
          "kind": "err"
        },
        {
          "from": "filter",
          "to": "bad",
          "label": "400 MALFORMED_REQUEST",
          "note": "The GCM tag check fails, so the request never reaches a controller.",
          "kind": "warn"
        }
      ]
    }
  ]
};
