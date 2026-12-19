FLOWS["tomcat/deploy-war"] = {
  "title": "From code to a live WAR",
  "nodes": [
    {
      "id": "git",
      "label": "GitHub",
      "sub": "source",
      "icon": "🐙",
      "x": 120,
      "y": 260
    },
    {
      "id": "mvn",
      "label": "Maven",
      "sub": "mvn package",
      "icon": "🧪",
      "x": 340,
      "y": 260
    },
    {
      "id": "war",
      "label": "shop.war",
      "sub": "target/",
      "icon": "📦",
      "x": 560,
      "y": 260
    },
    {
      "id": "mgr",
      "label": "Manager API",
      "sub": "/manager/text/deploy",
      "icon": "🧑‍💼",
      "x": 780,
      "y": 120
    },
    {
      "id": "app",
      "label": "/shop live",
      "sub": "webapps/shop",
      "icon": "✅",
      "x": 780,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Pipeline deploy",
      "steps": [
        {
          "from": "git",
          "to": "mvn",
          "label": "checkout",
          "note": "CI pulls the code.",
          "vars": {
            "Commit": "a1b2c3"
          }
        },
        {
          "from": "mvn",
          "to": "war",
          "label": "build WAR",
          "note": "Tests run and Maven writes target/shop.war.",
          "vars": {
            "Tests": "passed",
            "WAR": "shop.war"
          }
        },
        {
          "from": "war",
          "to": "mgr",
          "label": "curl -T",
          "note": "The WAR is uploaded with the manager-script user.",
          "vars": {
            "Uploaded": "yes"
          }
        },
        {
          "from": "mgr",
          "to": "app",
          "label": "unpack + start",
          "note": "Tomcat unpacks it and starts the context at /shop.",
          "kind": "ok",
          "code": "mvn clean package\ncurl -u deployer:$PASS -T target/shop.war \"http://server:8080/manager/text/deploy?path=/shop&update=true\"",
          "lang": "bash",
          "vars": {
            "Live": "/shop v1.4"
          }
        }
      ]
    }
  ]
};
