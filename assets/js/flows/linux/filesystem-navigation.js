FLOWS["linux/filesystem-navigation"] = {
  "title": "Linux root directory tree",
  "nodes": [
    {
      "id": "r",
      "label": "/ (root)",
      "sub": "single tree",
      "icon": "📁",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "etc",
      "label": "/etc",
      "sub": "configs",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 355
    },
    {
      "id": "var",
      "label": "/var/log",
      "sub": "logs",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 355
    },
    {
      "id": "opt",
      "label": "/opt",
      "sub": "apps",
      "icon": "📦",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 355
    },
    {
      "id": "proc",
      "label": "/proc",
      "sub": "live kernel",
      "icon": "🧠",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Explore FHS",
      "steps": [
        {
          "from": "r",
          "to": "etc",
          "label": "configs",
          "note": "NGINX, SSH, systemd and hosts live under /etc."
        },
        {
          "from": "r",
          "to": "var",
          "label": "logs",
          "note": "Variable runtime data and logs live in /var."
        },
        {
          "from": "r",
          "to": [
            "opt",
            "proc"
          ],
          "label": "apps & state",
          "kind": "ok",
          "note": "Third-party software in /opt; live PIDs in /proc/<pid>."
        }
      ]
    }
  ]
};
