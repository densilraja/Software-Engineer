FLOWS["gradle/dependencies-catalogs"] = {
  "title": "order-service resolves its dependencies",
  "nodes": [
    {
      "id": "toml",
      "label": "libs.versions.toml",
      "sub": "one source",
      "icon": "📒",
      "x": 120,
      "y": 260
    },
    {
      "id": "build",
      "label": "build.gradle.kts",
      "sub": "order-service",
      "icon": "🧩",
      "x": 360,
      "y": 260
    },
    {
      "id": "bom",
      "label": "Spring Boot BOM",
      "sub": "platform()",
      "icon": "📐",
      "x": 600,
      "y": 120
    },
    {
      "id": "repo",
      "label": "Maven Central",
      "sub": "download",
      "icon": "🌐",
      "x": 600,
      "y": 420
    },
    {
      "id": "cp",
      "label": "Classpaths",
      "sub": "compile / runtime",
      "icon": "🗂️",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Resolve",
      "steps": [
        {
          "from": "toml",
          "to": "build",
          "label": "libs.bundles.web.data",
          "note": "Versions come from the catalog.",
          "vars": {
            "Spring_Boot": "3.5.0"
          }
        },
        {
          "from": "build",
          "to": "bom",
          "label": "platform(bom)",
          "note": "Starter versions aligned by the BOM.",
          "vars": {
            "Versions_pinned": "all starters"
          }
        },
        {
          "from": "bom",
          "to": "repo",
          "label": "fetch",
          "note": "Missing jars downloaded once and cached.",
          "vars": {
            "Downloaded": "64 jars"
          }
        },
        {
          "from": "repo",
          "to": "cp",
          "label": "sort into configurations",
          "note": "MySQL driver is runtime only; Lombok compile only.",
          "kind": "ok",
          "vars": {
            "Compile": "58 jars",
            "Runtime": "61 jars"
          },
          "code": "dependencies {\n    implementation(platform(libs.spring.boot.bom))\n    implementation(libs.bundles.web.data)\n    runtimeOnly(libs.mysql)\n}",
          "lang": "kotlin"
        }
      ]
    }
  ]
};
