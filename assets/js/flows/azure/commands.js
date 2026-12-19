FLOWS["azure/commands"] = {
  "title": "CLI to ARM",
  "nodes": [
    {
      "id": "you",
      "label": "You",
      "sub": "az CLI",
      "icon": "🧑‍💻",
      "x": 140,
      "y": 260
    },
    {
      "id": "login",
      "label": "Entra ID",
      "sub": "az login",
      "icon": "🪪",
      "x": 400,
      "y": 100
    },
    {
      "id": "arm",
      "label": "ARM",
      "sub": "REST API",
      "icon": "🧭",
      "x": 400,
      "y": 400
    },
    {
      "id": "rg",
      "label": "rg-demo",
      "sub": "resources",
      "icon": "📁",
      "x": 700,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Run a command",
      "steps": [
        {
          "from": "you",
          "to": "login",
          "label": "sign in",
          "note": "The CLI gets a token for your account.",
          "vars": {
            "Token": "ok"
          }
        },
        {
          "from": "you",
          "to": "arm",
          "label": "az vm create",
          "note": "Every command becomes a REST call to Azure Resource Manager.",
          "vars": {
            "Call": "REST to ARM"
          }
        },
        {
          "from": "arm",
          "to": "rg",
          "label": "create",
          "note": "ARM creates the resource in the group.",
          "kind": "ok",
          "code": "az login\naz group list -o table",
          "lang": "bash",
          "vars": {
            "Created": "VM in rg-demo"
          }
        }
      ]
    }
  ]
};
