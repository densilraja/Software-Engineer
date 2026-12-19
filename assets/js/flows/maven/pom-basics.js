FLOWS["maven/pom-basics"] = {
  "title": "Effective POM = super POM + parent + your pom.xml",
  "nodes": [
    {
      "id": "super",
      "label": "Super POM",
      "sub": "Maven defaults",
      "icon": "🧬",
      "x": 120,
      "y": 90
    },
    {
      "id": "parent",
      "label": "spring-boot-starter-parent",
      "sub": "versions, plugin config",
      "icon": "👪",
      "w": 230,
      "x": 120,
      "y": 250
    },
    {
      "id": "pom",
      "label": "your pom.xml",
      "sub": "com.acme:orders:1.5.0",
      "icon": "📄",
      "w": 190,
      "x": 120,
      "y": 410
    },
    {
      "id": "eff",
      "label": "Effective POM",
      "sub": "help:effective-pom",
      "icon": "🧾",
      "w": 180,
      "x": 520,
      "y": 250
    },
    {
      "id": "src",
      "label": "src/main/java",
      "sub": "standard layout",
      "icon": "📁",
      "x": 850,
      "y": 110
    },
    {
      "id": "target",
      "label": "target/",
      "sub": "classes, jar",
      "icon": "📦",
      "x": 850,
      "y": 390
    }
  ],
  "scenarios": [
    {
      "name": "Merge",
      "steps": [
        {
          "from": "super",
          "to": "eff",
          "label": "default dirs, Central repo",
          "note": "Every POM inherits Maven's super POM.",
          "vars": {
            "Repo": "Maven Central"
          }
        },
        {
          "from": "parent",
          "to": "eff",
          "label": "dependency & plugin versions",
          "note": "The parent adds managed versions and plugin setup.",
          "vars": {
            "Spring_Boot": "3.5 versions managed"
          }
        },
        {
          "from": "pom",
          "to": "eff",
          "label": "GAV, dependencies, overrides",
          "note": "Your POM adds and overrides.",
          "vars": {
            "Artifact": "com.shop:orders:1.5.0"
          }
        },
        {
          "from": "eff",
          "to": "src",
          "label": "compile from src/main/java",
          "note": "Convention: no need to configure source folders."
        },
        {
          "from": "eff",
          "to": "target",
          "label": "write output",
          "kind": "ok",
          "note": "Inspect the merged result with mvn help:effective-pom.",
          "vars": {
            "Output": "target/orders-1.5.0.jar"
          }
        }
      ]
    }
  ]
};
