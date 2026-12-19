FLOWS["aws/commands"] = {
  "title": "AWS CLI: credentials → API call → JSON → --query to what you need",
  "nodes": [
    {
      "id": "cli",
      "label": "aws CLI v2",
      "icon": "⌨️",
      "x": 110,
      "y": 250
    },
    {
      "id": "sso",
      "label": "IAM Identity Center",
      "sub": "aws configure sso",
      "icon": "🪪",
      "w": 190,
      "x": 380,
      "y": 80
    },
    {
      "id": "sts",
      "label": "Temporary credentials",
      "sub": "profile lab",
      "icon": "🎫",
      "w": 190,
      "x": 380,
      "y": 250
    },
    {
      "id": "api",
      "label": "AWS API",
      "sub": "ec2.ap-south-1",
      "icon": "☁️",
      "x": 680,
      "y": 250
    },
    {
      "id": "json",
      "label": "JSON response",
      "icon": "🧾",
      "x": 680,
      "y": 430
    },
    {
      "id": "out",
      "label": "Table / text",
      "sub": "--query --output",
      "icon": "📋",
      "x": 900,
      "y": 430,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Call",
      "steps": [
        {
          "from": "cli",
          "to": "sso",
          "label": "aws sso login --profile lab",
          "note": "Browser sign-in, no long-lived keys."
        },
        {
          "from": "sso",
          "to": "sts",
          "label": "short-lived creds",
          "note": "Short-lived creds",
          "vars": {
            "Creds": "short lived (1 h)"
          }
        },
        {
          "from": "cli",
          "to": "api",
          "label": "aws ec2 describe-instances --filters …",
          "note": "Signed request with those credentials."
        },
        {
          "from": "api",
          "to": "json",
          "label": "full JSON",
          "note": "Full JSON"
        },
        {
          "from": "json",
          "to": "out",
          "label": "--query \"Reservations[].Instances[].[InstanceId,State.Name]\" --output table",
          "kind": "ok",
          "note": "JMESPath picks just the fields you need.",
          "vars": {
            "Output": "table of instances"
          }
        }
      ]
    }
  ]
};
