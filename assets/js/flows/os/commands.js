FLOWS["os/commands"] = {
  "title": "Order-service server is slow at 8 PM: finding the cause",
  "nodes": [
    {
      "id": "you",
      "label": "ssh / SSM",
      "sub": "on the server",
      "icon": "⌨️",
      "x": 110,
      "y": 250
    },
    {
      "id": "cpu",
      "label": "CPU",
      "sub": "uptime · top · mpstat",
      "icon": "🧮",
      "w": 180,
      "x": 430,
      "y": 70
    },
    {
      "id": "mem",
      "label": "Memory",
      "sub": "free -h · dmesg OOM",
      "icon": "🧠",
      "w": 180,
      "x": 430,
      "y": 200
    },
    {
      "id": "disk",
      "label": "Disk",
      "sub": "df -h · iostat -x · lsof +L1",
      "icon": "💽",
      "w": 210,
      "x": 430,
      "y": 330
    },
    {
      "id": "proc",
      "label": "Process",
      "sub": "ps · strace -p · journalctl",
      "icon": "⚙️",
      "w": 210,
      "x": 430,
      "y": 460
    },
    {
      "id": "found",
      "label": "Root cause",
      "sub": "disk 100% full",
      "icon": "🎯",
      "x": 850,
      "y": 250,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Triage",
      "steps": [
        {
          "from": "you",
          "to": "cpu",
          "label": "uptime → load 9 on 4 cores",
          "kind": "warn",
          "note": "High load: CPU or I/O?",
          "vars": {
            "Load": "9 on 4 cores"
          }
        },
        {
          "from": "you",
          "to": "mem",
          "label": "free -h → available ok",
          "note": "Not memory.",
          "vars": {
            "Memory": "fine (2.1 GB free)"
          }
        },
        {
          "from": "you",
          "to": "disk",
          "label": "vmstat wa=60%, df -h → / 100%",
          "kind": "err",
          "note": "High I/O wait and a full disk.",
          "vars": {
            "IO_wait": "60%",
            "Disk": "100% full"
          }
        },
        {
          "from": "you",
          "to": "proc",
          "label": "du -sh /var/log/*; lsof +L1",
          "note": "Find who is writing / holding deleted files.",
          "vars": {
            "Biggest": "/var/log/order-service 38 GB"
          }
        },
        {
          "from": "disk",
          "to": "found",
          "label": "huge debug log",
          "kind": "ok",
          "note": "Rotate/truncate logs, fix log level, add logrotate.",
          "vars": {
            "Cause": "DEBUG logging left on"
          }
        }
      ]
    }
  ]
};
