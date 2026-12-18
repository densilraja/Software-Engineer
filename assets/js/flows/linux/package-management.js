FLOWS["linux/package-management"] = {
  "title": "Package install flow",
  "nodes": [
    {
      "id": "cli",
      "label": "apt / apk",
      "sub": "package mgr",
      "icon": "📦",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "repo",
      "label": "Repo Index",
      "sub": "signed GPG",
      "icon": "🌍",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "bin",
      "label": "/usr/bin",
      "sub": "installed",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Install",
      "steps": [
        {
          "from": "cli",
          "to": "repo",
          "label": "update + fetch",
          "note": "Downloads signed package metadata and resolves dependencies."
        },
        {
          "from": "repo",
          "to": "bin",
          "label": "verify & unpack",
          "kind": "ok",
          "note": "Verifies checksum and installs binaries."
        }
      ]
    }
  ]
};
