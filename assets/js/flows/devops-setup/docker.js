FLOWS["devops-setup/docker"] = {
  "title": "Install path",
  "nodes": [
    {
      "id": "old",
      "label": "Old packages",
      "sub": "removed",
      "icon": "🗑️",
      "x": 140,
      "y": 260
    },
    {
      "id": "key",
      "label": "GPG key",
      "sub": "docker.asc",
      "icon": "🔑",
      "x": 360,
      "y": 260
    },
    {
      "id": "repo",
      "label": "apt source",
      "sub": "docker.list",
      "icon": "📜",
      "x": 580,
      "y": 260
    },
    {
      "id": "eng",
      "label": "docker-ce",
      "sub": "+ compose",
      "icon": "🐳",
      "x": 800,
      "y": 260
    },
    {
      "id": "grp",
      "label": "docker group",
      "sub": "your user",
      "icon": "👥",
      "x": 800,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "From nothing to hello-world",
      "steps": [
        {
          "from": "old",
          "to": "key",
          "label": "clean and trust",
          "note": "Remove conflicting packages and store Docker's signing key."
        },
        {
          "from": "key",
          "to": "repo",
          "label": "add source",
          "note": "apt will now trust packages from Docker's repo."
        },
        {
          "from": "repo",
          "to": "eng",
          "label": "apt install",
          "note": "Engine, CLI, containerd, buildx and compose install.",
          "kind": "ok"
        },
        {
          "from": "eng",
          "to": "grp",
          "label": "usermod",
          "note": "Your user can run docker without sudo after logging in again.",
          "code": "docker run --rm hello-world",
          "lang": "bash"
        }
      ]
    }
  ]
};
