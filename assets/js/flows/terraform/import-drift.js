FLOWS["terraform/import-drift"] = {
  "title": "Someone opened SSH in the console; Terraform puts it back",
  "nodes": [
    {
      "id": "code",
      "label": "Code",
      "sub": "SG: 443 only",
      "icon": "📄",
      "x": 110,
      "y": 120
    },
    {
      "id": "state",
      "label": "State",
      "sub": "sg-0a1b",
      "icon": "🗄️",
      "x": 110,
      "y": 380
    },
    {
      "id": "tf",
      "label": "terraform plan",
      "icon": "🟪",
      "x": 420,
      "y": 250,
      "w": 170
    },
    {
      "id": "sg",
      "label": "Security group",
      "sub": "real AWS object",
      "icon": "🛡️",
      "x": 760,
      "y": 120,
      "w": 170
    },
    {
      "id": "human",
      "label": "Console user",
      "sub": "opens port 22",
      "icon": "🙋",
      "x": 760,
      "y": 400,
      "w": 160
    },
    {
      "id": "bucket",
      "label": "legacy bucket",
      "sub": "made by hand",
      "icon": "🪣",
      "x": 420,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Detect drift",
      "steps": [
        {
          "from": "human",
          "to": "sg",
          "label": "add 22 from 0.0.0.0/0",
          "kind": "err",
          "note": "A manual change outside Terraform.",
          "vars": {
            "Port_22": "open to the world"
          }
        },
        {
          "from": "tf",
          "to": "sg",
          "label": "refresh",
          "note": "Plan reads the real security group."
        },
        {
          "from": "code",
          "to": "tf",
          "label": "desired: 443 only",
          "note": "Desired: 443 only"
        },
        {
          "from": "tf",
          "to": "state",
          "label": "~ ingress: - port 22",
          "kind": "warn",
          "note": "The diff shows the rule will be removed.",
          "vars": {
            "Plan": "remove port 22"
          }
        },
        {
          "from": "tf",
          "to": "sg",
          "label": "apply → back to code",
          "kind": "ok",
          "note": "Apply restores the declared state.",
          "vars": {
            "Port_22": "closed"
          }
        }
      ]
    },
    {
      "name": "Import",
      "steps": [
        {
          "from": "code",
          "to": "tf",
          "label": "import { to = aws_s3_bucket.logs }",
          "note": "Declare which existing object to adopt.",
          "code": "import {\n  to = aws_s3_bucket.logs\n  id = \"acme-legacy-logs\"\n}"
        },
        {
          "from": "tf",
          "to": "bucket",
          "label": "read existing bucket",
          "note": "Plan -generate-config-out can write the HCL for you."
        },
        {
          "from": "tf",
          "to": "state",
          "label": "add to state",
          "kind": "ok",
          "note": "No changes in AWS, it's now managed by Terraform.",
          "vars": {
            "logs_bucket": "managed by Terraform"
          }
        }
      ]
    }
  ]
};
