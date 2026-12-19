FLOWS["maven/repositories"] = {
  "title": "Resolve: local cache → company mirror → Maven Central; publish with deploy",
  "nodes": [
    {
      "id": "build",
      "label": "Your build",
      "icon": "⌨️",
      "x": 110,
      "y": 250
    },
    {
      "id": "local",
      "label": "~/.m2/repository",
      "sub": "local cache",
      "icon": "🗄️",
      "w": 180,
      "x": 380,
      "y": 120
    },
    {
      "id": "nexus",
      "label": "Nexus / GitHub Packages",
      "sub": "mirror + hosted",
      "icon": "🏢",
      "w": 220,
      "x": 380,
      "y": 400
    },
    {
      "id": "central",
      "label": "Maven Central",
      "icon": "☁️",
      "x": 820,
      "y": 400
    },
    {
      "id": "team",
      "label": "Other team's build",
      "icon": "👥",
      "x": 820,
      "y": 120,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Resolve",
      "steps": [
        {
          "from": "build",
          "to": "local",
          "label": "guava 33 cached?",
          "note": "Local cache first.",
          "vars": {
            "Local": "miss"
          }
        },
        {
          "from": "build",
          "to": "nexus",
          "label": "miss → ask mirror",
          "note": "Settings.xml mirrors all requests to the company repo.",
          "vars": {
            "Asked": "company Nexus"
          }
        },
        {
          "from": "nexus",
          "to": "central",
          "label": "proxy download",
          "note": "Nexus fetches from Central once and caches it for everybody.",
          "vars": {
            "Downloaded": "once for the whole team"
          }
        },
        {
          "from": "nexus",
          "to": "local",
          "label": "jar + checksum",
          "kind": "ok",
          "note": "Jar + checksum",
          "vars": {
            "Local": "guava 33 cached"
          }
        }
      ]
    },
    {
      "name": "Publish",
      "steps": [
        {
          "from": "build",
          "to": "nexus",
          "label": "mvn deploy shop-common 2.0.0",
          "note": "Credentials come from in settings.xml.",
          "vars": {
            "Published": "shop-common 2.0.0"
          }
        },
        {
          "from": "team",
          "to": "nexus",
          "label": "depend on shop-common:2.0.0",
          "kind": "ok",
          "note": "Releases are immutable; SNAPSHOTs can be redeployed.",
          "vars": {
            "Payments_team": "uses 2.0.0"
          }
        }
      ]
    }
  ]
};
