FLOWS["docker/security"] = {
  "title": "A vulnerable image blocked, and a hardened container limiting an attack",
  "nodes": [
    {
      "id": "build",
      "label": "CI build",
      "sub": "orders:1.4.3",
      "icon": "🔨",
      "x": 100,
      "y": 120
    },
    {
      "id": "scan",
      "label": "Trivy scan",
      "sub": "CVE database",
      "icon": "🔎",
      "x": 360,
      "y": 120
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "signed images only",
      "icon": "📦",
      "w": 170,
      "x": 620,
      "y": 120
    },
    {
      "id": "attacker",
      "label": "Attacker",
      "sub": "RCE in a library",
      "icon": "🕵️",
      "w": 160,
      "x": 100,
      "y": 400
    },
    {
      "id": "ctr",
      "label": "Hardened container",
      "sub": "uid 10001, read-only, no caps",
      "icon": "🛡️",
      "w": 230,
      "x": 450,
      "y": 400
    },
    {
      "id": "host",
      "label": "Host",
      "sub": "kernel, other containers",
      "icon": "🖥️",
      "x": 860,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Build-time",
      "steps": [
        {
          "from": "build",
          "to": "scan",
          "label": "scan image",
          "note": "OS packages and Java libraries are checked against CVE feeds."
        },
        {
          "from": "scan",
          "to": "build",
          "label": "CRITICAL: openssl CVE in base",
          "kind": "err",
          "note": "Old base image."
        },
        {
          "at": "build",
          "label": "bump base to patched digest",
          "note": "Rebuild on a patched, minimal base."
        },
        {
          "from": "scan",
          "to": "reg",
          "label": "clean → sign → push",
          "kind": "ok",
          "note": "Only scanned, signed images are deployable."
        }
      ]
    },
    {
      "name": "Runtime",
      "steps": [
        {
          "from": "attacker",
          "to": "ctr",
          "label": "exploit gives shell-less code exec",
          "kind": "err",
          "note": "A zero-day in the app."
        },
        {
          "at": "ctr",
          "label": "write /usr/bin? read-only FS ✗",
          "kind": "ok",
          "note": "Can't drop tools or modify binaries."
        },
        {
          "at": "ctr",
          "label": "uid 10001, no capabilities",
          "kind": "ok",
          "note": "No raw sockets, no mount, no privilege escalation."
        },
        {
          "from": "ctr",
          "to": "host",
          "label": "escape attempt",
          "kind": "warn",
          "note": "Without root or docker.sock the blast radius stays inside one container."
        }
      ]
    }
  ]
};
