FLOWS["docker/security"] = {
  "title": "A risky base image blocked, and a hacked container that cannot do much",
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
      "name": "Build time",
      "steps": [
        {
          "from": "build",
          "to": "scan",
          "label": "Trivy scan",
          "note": "OS packages and Java libraries are checked against vulnerability lists.",
          "vars": {
            "Critical_CVEs": "-",
            "Deployable": "no"
          }
        },
        {
          "from": "scan",
          "to": "build",
          "label": "CRITICAL: openssl CVE in base",
          "note": "The base image is 8 months old.",
          "kind": "err",
          "vars": {
            "Critical_CVEs": "1"
          }
        },
        {
          "at": "build",
          "label": "bump base image to patched digest",
          "note": "Rebuild on a patched, minimal base.",
          "vars": {
            "Critical_CVEs": "0"
          }
        },
        {
          "from": "scan",
          "to": "reg",
          "label": "clean, sign, push",
          "note": "Only scanned and signed images can be deployed.",
          "kind": "ok",
          "vars": {
            "Deployable": "yes"
          }
        }
      ]
    },
    {
      "name": "Runtime",
      "steps": [
        {
          "from": "attacker",
          "to": "ctr",
          "label": "exploit gives code execution",
          "note": "A new bug in a library lets an attacker run code."
        },
        {
          "at": "ctr",
          "label": "read only filesystem",
          "note": "They cannot drop tools or change binaries."
        },
        {
          "at": "ctr",
          "label": "uid 10001, no capabilities",
          "note": "No root, no raw sockets, no mount."
        },
        {
          "from": "ctr",
          "to": "host",
          "label": "escape attempt fails",
          "note": "Without root or docker.sock the damage stays inside one container.",
          "kind": "ok"
        }
      ]
    }
  ]
};
