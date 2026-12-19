FLOWS["hld/file-storage"] = {
  "title": "Ravi edits a 200 MB sheet on his laptop",
  "nodes": [
    {
      "id": "lap",
      "label": "Laptop",
      "sub": "client",
      "icon": "💻",
      "x": 110,
      "y": 200
    },
    {
      "id": "meta",
      "label": "Metadata svc",
      "sub": "versions",
      "icon": "🗂️",
      "x": 380,
      "y": 120
    },
    {
      "id": "s3",
      "label": "Chunk store",
      "sub": "S3 by hash",
      "icon": "🪣",
      "x": 380,
      "y": 400
    },
    {
      "id": "bus",
      "label": "Change queue",
      "sub": "FileChanged",
      "icon": "📨",
      "x": 640,
      "y": 120
    },
    {
      "id": "notif",
      "label": "Notify svc",
      "sub": "WebSocket",
      "icon": "🔔",
      "x": 870,
      "y": 120
    },
    {
      "id": "phone",
      "label": "Phone",
      "sub": "client",
      "icon": "📱",
      "x": 870,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Sync",
      "steps": [
        {
          "from": "lap",
          "to": "meta",
          "label": "which chunks are new?",
          "note": "50 chunk hashes sent.",
          "vars": {
            "Chunks": "50",
            "Changed": "2"
          }
        },
        {
          "from": "lap",
          "to": "s3",
          "label": "upload 2 chunks",
          "note": "Only the changed 8 MB goes up.",
          "vars": {
            "Uploaded": "8 MB (not 200 MB)"
          }
        },
        {
          "from": "lap",
          "to": "meta",
          "label": "commit version 14",
          "note": "New chunk list saved.",
          "vars": {
            "Version": "14"
          }
        },
        {
          "from": "meta",
          "to": "bus",
          "label": "FileChanged",
          "note": "Event for the owner's other devices."
        },
        {
          "from": "bus",
          "to": "notif",
          "label": "fan out",
          "note": "The phone has an open connection."
        },
        {
          "from": "notif",
          "to": "phone",
          "label": "pull",
          "note": "Phone fetches the chunk list, downloads 2 chunks.",
          "kind": "ok",
          "vars": {
            "Phone": "v14 after 3 s"
          },
          "code": "Set<String> missing = metadataClient.missingChunks(hashes);\nfor (String h : missing) uploader.put(h, chunkBytes(h));\nmetadataClient.commit(fileId, hashes);",
          "lang": "java"
        }
      ]
    }
  ]
};
