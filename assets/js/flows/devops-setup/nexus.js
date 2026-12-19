FLOWS["devops-setup/nexus"] = {
  "title": "Nexus in the build chain",
  "nodes": [
    {
      "id": "ci",
      "label": "Jenkins",
      "sub": "mvn deploy",
      "icon": "🤵",
      "x": 140,
      "y": 260
    },
    {
      "id": "nexus",
      "label": "Nexus :8081",
      "sub": "repos",
      "icon": "📦",
      "x": 420,
      "y": 260
    },
    {
      "id": "rel",
      "label": "maven-releases",
      "sub": "1.0.0",
      "icon": "🏷️",
      "x": 700,
      "y": 100
    },
    {
      "id": "snap",
      "label": "maven-snapshots",
      "sub": "1.1-SNAPSHOT",
      "icon": "🧪",
      "x": 700,
      "y": 260
    },
    {
      "id": "central",
      "label": "Maven Central",
      "sub": "proxied",
      "icon": "🌍",
      "x": 700,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Publish and fetch",
      "steps": [
        {
          "from": "ci",
          "to": "nexus",
          "label": "upload",
          "note": "CI pushes the built jar to Nexus."
        },
        {
          "from": "nexus",
          "to": "rel",
          "label": "release version",
          "note": "Fixed versions go to the releases repo.",
          "kind": "ok"
        },
        {
          "from": "nexus",
          "to": "snap",
          "label": "snapshot",
          "note": "Work in progress versions go to snapshots."
        },
        {
          "from": "nexus",
          "to": "central",
          "label": "cache deps",
          "note": "Dependencies are fetched once from Central and cached.",
          "kind": "ok",
          "code": "sudo systemctl enable --now nexus\nsudo cat /opt/sonatype-work/nexus3/admin.password",
          "lang": "bash"
        }
      ]
    }
  ]
};
