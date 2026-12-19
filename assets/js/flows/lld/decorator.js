FLOWS["lld/decorator"] = {
  "title": "write() passing through stacked decorators",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "ds.write(\"salary=…\")",
      "icon": "🧑‍💻",
      "w": 190,
      "x": 120,
      "y": 250
    },
    {
      "id": "comp",
      "label": "CompressionDecorator",
      "sub": "outer wrapper",
      "icon": "🗜️",
      "w": 210,
      "x": 420,
      "y": 90
    },
    {
      "id": "enc",
      "label": "EncryptionDecorator",
      "sub": "middle wrapper",
      "icon": "🔐",
      "w": 200,
      "x": 420,
      "y": 250
    },
    {
      "id": "file",
      "label": "FileDataSource",
      "sub": "core object",
      "icon": "📁",
      "w": 180,
      "x": 420,
      "y": 410
    },
    {
      "id": "disk",
      "label": "secrets.dat",
      "sub": "on disk",
      "icon": "💾",
      "x": 820,
      "y": 410
    }
  ],
  "scenarios": [
    {
      "name": "Write",
      "steps": [
        {
          "from": "client",
          "to": "comp",
          "label": "write(\"salary=…\")",
          "note": "The client only knows the DataSource interface."
        },
        {
          "at": "comp",
          "label": "compress (2 KB → 600 B)",
          "note": "The outer decorator adds its behaviour…",
          "vars": {
            "Size": "600 B (was 2 KB)"
          }
        },
        {
          "from": "comp",
          "to": "enc",
          "label": "inner.write(compressed)",
          "note": "…then delegates to the wrapped object."
        },
        {
          "at": "enc",
          "label": "AES encrypt",
          "note": "The next layer adds encryption.",
          "vars": {
            "Data": "encrypted"
          }
        },
        {
          "from": "enc",
          "to": "file",
          "label": "inner.write(encrypted)",
          "note": "The core object does the real I/O."
        },
        {
          "from": "file",
          "to": "disk",
          "label": "bytes",
          "kind": "ok",
          "note": "Three objects, one interface, behaviour composed at runtime.",
          "vars": {
            "Written": "secrets.dat"
          }
        }
      ]
    },
    {
      "name": "Read",
      "steps": [
        {
          "from": "client",
          "to": "comp",
          "label": "read()",
          "note": "Reading unwinds in reverse."
        },
        {
          "from": "comp",
          "to": "enc",
          "label": "inner.read()",
          "note": "Delegates inward first."
        },
        {
          "from": "enc",
          "to": "file",
          "label": "inner.read()",
          "note": "Raw bytes from disk."
        },
        {
          "from": "enc",
          "to": "comp",
          "label": "decrypted",
          "note": "Decrypt on the way out.",
          "vars": {
            "Data": "decrypted"
          }
        },
        {
          "from": "comp",
          "to": "client",
          "label": "decompressed text",
          "kind": "ok",
          "note": "The client gets the original string.",
          "vars": {
            "Data": "original text"
          }
        }
      ]
    }
  ]
};
