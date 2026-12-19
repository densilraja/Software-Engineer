FLOWS["python/venv-pip"] = {
  "title": "Project setup",
  "nodes": [
    {
      "id": "sys",
      "label": "System Python",
      "sub": "apt managed",
      "icon": "🐍",
      "x": 140,
      "y": 260
    },
    {
      "id": "venv",
      "label": ".venv",
      "sub": "isolated",
      "icon": "📦",
      "x": 400,
      "y": 260
    },
    {
      "id": "pip",
      "label": "pip install",
      "sub": "requests, boto3",
      "icon": "⬇️",
      "x": 640,
      "y": 120
    },
    {
      "id": "req",
      "label": "requirements.txt",
      "sub": "pinned",
      "icon": "📄",
      "x": 640,
      "y": 400
    },
    {
      "id": "run",
      "label": "script.py",
      "sub": "runs",
      "icon": "▶️",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "New project",
      "steps": [
        {
          "from": "sys",
          "to": "venv",
          "label": "python3 -m venv",
          "note": "A private copy of the interpreter and site-packages.",
          "vars": {
            "Env": ".venv created"
          }
        },
        {
          "from": "venv",
          "to": "pip",
          "label": "install",
          "note": "Packages go only into .venv.",
          "vars": {
            "Installed": "boto3, requests"
          }
        },
        {
          "from": "pip",
          "to": "req",
          "label": "pip freeze",
          "note": "Exact versions are saved for others.",
          "kind": "ok",
          "vars": {
            "Saved": "requirements.txt (2 lines)"
          }
        },
        {
          "from": "venv",
          "to": "run",
          "label": ".venv/bin/python",
          "note": "The script uses only these packages.",
          "kind": "ok",
          "code": "python3 -m venv .venv && . .venv/bin/activate\npip install -r requirements.txt",
          "lang": "bash",
          "vars": {
            "Python": ".venv/bin/python"
          }
        }
      ]
    }
  ]
};
