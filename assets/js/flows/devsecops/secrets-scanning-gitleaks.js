FLOWS["devsecops/secrets-scanning-gitleaks"] = {
  "title": "Gitleaks blocking a leaked AWS key before commit",
  "nodes": [
    {
      "id": "dev",
      "label": "Developer",
      "sub": "git commit",
      "icon": "💻",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 260
    },
    {
      "id": "gl",
      "label": "Gitleaks Hook",
      "sub": "regex + entropy",
      "icon": "🛡️",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "gh",
      "label": "GitHub",
      "sub": "stays clean",
      "icon": "🐙",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Block leak",
      "steps": [
        {
          "from": "dev",
          "to": "gl",
          "label": "commit .env",
          "kind": "err",
          "note": "Hook spots AKIA... AWS key in staged diff.",
          "vars": {
            "Leaks": "1",
            "Pushed": "No"
          }
        },
        {
          "at": "dev",
          "label": "move to Vault/.env",
          "note": "Developer removes key and adds .env to .gitignore.",
          "vars": {
            "Leaks": "0"
          }
        },
        {
          "from": "gl",
          "to": "gh",
          "label": "clean push",
          "kind": "ok",
          "note": "Zero secrets enter Git history.",
          "vars": {
            "Pushed": "Yes"
          }
        }
      ]
    }
  ]
};
