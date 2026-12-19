FLOWS["maven/nexus-deploy"] = {
  "title": "mvn deploy",
  "nodes": [
    {
      "id": "mvn",
      "label": "mvn deploy",
      "sub": "1.0.0-SNAPSHOT",
      "icon": "🧪",
      "x": 140,
      "y": 260
    },
    {
      "id": "pom",
      "label": "pom.xml",
      "sub": "distributionManagement",
      "icon": "📄",
      "x": 380,
      "y": 100
    },
    {
      "id": "set",
      "label": "settings.xml",
      "sub": "server id + login",
      "icon": "🔐",
      "x": 380,
      "y": 420
    },
    {
      "id": "snap",
      "label": "maven-snapshots",
      "sub": "stored",
      "icon": "🧪",
      "x": 680,
      "y": 160
    },
    {
      "id": "rel",
      "label": "maven-releases",
      "sub": "1.0.0",
      "icon": "🏷️",
      "x": 680,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Snapshot then release",
      "steps": [
        {
          "from": "mvn",
          "to": "pom",
          "label": "read target",
          "note": "Maven sees the version ends in -SNAPSHOT, so it picks snapshotRepository.",
          "vars": {
            "Version": "1.0.0-SNAPSHOT"
          }
        },
        {
          "from": "mvn",
          "to": "set",
          "label": "find credentials",
          "note": "The server with the same id gives the login.",
          "vars": {
            "Login": "from settings.xml"
          }
        },
        {
          "from": "mvn",
          "to": "snap",
          "label": "upload",
          "note": "The jar, pom and checksums upload with a timestamp.",
          "kind": "ok",
          "vars": {
            "Uploaded": "maven-snapshots"
          }
        },
        {
          "from": "mvn",
          "to": "rel",
          "label": "release 1.0.0",
          "note": "After versions:set 1.0.0 the same command uploads to releases.",
          "kind": "ok",
          "code": "mvn -B clean deploy -s settings.xml",
          "lang": "bash",
          "vars": {
            "Uploaded": "maven-releases 1.0.0"
          }
        }
      ]
    }
  ]
};
