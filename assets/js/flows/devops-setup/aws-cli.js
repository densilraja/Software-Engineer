FLOWS["devops-setup/aws-cli"] = {
  "title": "Where credentials come from",
  "nodes": [
    {
      "id": "cli",
      "label": "aws command",
      "sub": "needs creds",
      "icon": "⌨️",
      "x": 140,
      "y": 260
    },
    {
      "id": "env",
      "label": "Env vars",
      "sub": "AWS_*",
      "icon": "🌱",
      "x": 400,
      "y": 100
    },
    {
      "id": "prof",
      "label": "Profiles",
      "sub": "~/.aws",
      "icon": "📁",
      "x": 400,
      "y": 260
    },
    {
      "id": "role",
      "label": "Instance role",
      "sub": "metadata",
      "icon": "🪪",
      "x": 400,
      "y": 420
    },
    {
      "id": "api",
      "label": "AWS API",
      "sub": "signed call",
      "icon": "☁️",
      "x": 760,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Credential chain",
      "steps": [
        {
          "from": "cli",
          "to": "env",
          "label": "check env",
          "note": "Nothing set in the environment.",
          "vars": {
            "Env_keys": "none"
          }
        },
        {
          "from": "cli",
          "to": "prof",
          "label": "check files",
          "note": "No profile on this server.",
          "vars": {
            "Profile": "none"
          }
        },
        {
          "from": "cli",
          "to": "role",
          "label": "instance role",
          "note": "Found the EC2 role, temporary keys.",
          "kind": "ok",
          "vars": {
            "Using": "EC2 role"
          }
        },
        {
          "from": "cli",
          "to": "api",
          "label": "signed request",
          "note": "The call is signed and sent.",
          "kind": "ok",
          "code": "aws sts get-caller-identity",
          "lang": "bash",
          "vars": {
            "Call": "signed, ok"
          }
        }
      ]
    }
  ]
};
