FLOWS["devops-setup"] = {
  "title": "Fresh server to working tool",
  "nodes": [
    {
      "id": "ec2",
      "label": "Ubuntu 24.04",
      "sub": "fresh box",
      "icon": "🖥️",
      "x": 120,
      "y": 260
    },
    {
      "id": "prep",
      "label": "apt update",
      "sub": "basics",
      "icon": "🧰",
      "x": 330,
      "y": 260
    },
    {
      "id": "repo",
      "label": "Vendor repo",
      "sub": "signed key",
      "icon": "🔑",
      "x": 540,
      "y": 120
    },
    {
      "id": "svc",
      "label": "systemd service",
      "sub": "enable --now",
      "icon": "⚙️",
      "x": 540,
      "y": 400
    },
    {
      "id": "port",
      "label": "Port open",
      "sub": "SG + ufw",
      "icon": "🔓",
      "x": 760,
      "y": 260
    },
    {
      "id": "ui",
      "label": "Web UI",
      "sub": "browser",
      "icon": "🌐",
      "x": 900,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Install anything",
      "steps": [
        {
          "from": "ec2",
          "to": "prep",
          "label": "update and basics",
          "note": "Patch the OS and install curl, wget, unzip, gnupg."
        },
        {
          "from": "prep",
          "to": "repo",
          "label": "add repo",
          "note": "Add the vendor's signing key and apt source."
        },
        {
          "from": "repo",
          "to": "svc",
          "label": "apt install",
          "note": "The package installs and registers a service."
        },
        {
          "from": "svc",
          "to": "port",
          "label": "open port",
          "note": "Allow the port in the security group and ufw."
        },
        {
          "from": "port",
          "to": "ui",
          "label": "open http://ip:port",
          "note": "The tool answers.",
          "kind": "ok",
          "code": "sudo apt update && sudo apt upgrade -y\nsudo ufw allow 8080/tcp",
          "lang": "bash"
        }
      ]
    }
  ]
};
