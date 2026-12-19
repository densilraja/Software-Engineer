FLOWS["terraform/workflow"] = {
  "title": "init → plan → apply: code, state and the cloud",
  "nodes": [
    {
      "id": "dev",
      "label": "You",
      "sub": "main.tf",
      "icon": "👩‍💻",
      "x": 100,
      "y": 250
    },
    {
      "id": "tf",
      "label": "terraform",
      "sub": "CLI core",
      "icon": "🟪",
      "x": 340,
      "y": 250
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "providers & modules",
      "icon": "📦",
      "x": 340,
      "y": 80
    },
    {
      "id": "state",
      "label": "State",
      "sub": "S3 backend",
      "icon": "🗄️",
      "x": 340,
      "y": 430
    },
    {
      "id": "prov",
      "label": "AWS provider",
      "sub": "plugin",
      "icon": "🔌",
      "x": 620,
      "y": 250
    },
    {
      "id": "aws",
      "label": "AWS APIs",
      "sub": "real infrastructure",
      "icon": "☁️",
      "x": 880,
      "y": 250
    },
    {
      "id": "plan",
      "label": "Plan",
      "sub": "+2 ~1 -0",
      "icon": "📝",
      "x": 620,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "init & plan",
      "steps": [
        {
          "from": "dev",
          "to": "tf",
          "label": "terraform init",
          "note": "Reads required_providers and backend config.",
          "code": "terraform init"
        },
        {
          "from": "reg",
          "to": "tf",
          "label": "download aws ~> 5.0",
          "note": "Providers are downloaded and versions pinned in .terraform.lock.hcl."
        },
        {
          "from": "tf",
          "to": "state",
          "label": "read state",
          "note": "Terraform plan loads the last known state."
        },
        {
          "from": "prov",
          "to": "aws",
          "label": "refresh: describe resources",
          "note": "Current attributes are read from the real cloud."
        },
        {
          "from": "tf",
          "to": "plan",
          "label": "diff code vs reality",
          "kind": "ok",
          "note": "The plan lists create (+), update (~), replace (-/+) and destroy (-).",
          "code": "terraform plan -out=tfplan",
          "vars": {
            "Plan": "+3 ~0 -0"
          }
        }
      ]
    },
    {
      "name": "apply",
      "steps": [
        {
          "from": "plan",
          "to": "tf",
          "label": "apply tfplan",
          "note": "Exactly the reviewed plan is executed.",
          "code": "terraform apply tfplan"
        },
        {
          "from": "tf",
          "to": "prov",
          "label": "walk dependency graph",
          "note": "Independent resources run in parallel."
        },
        {
          "from": "prov",
          "to": "aws",
          "label": "CreateBucket, RunInstances…",
          "kind": "ok",
          "note": "The provider calls the cloud APIs."
        },
        {
          "from": "tf",
          "to": "state",
          "label": "save new IDs",
          "kind": "ok",
          "note": "State records each resource's real ID and attributes.",
          "vars": {
            "State": "3 resources"
          }
        },
        {
          "at": "aws",
          "label": "plan again → No changes",
          "kind": "ok",
          "note": "Code, state and reality now match.",
          "vars": {
            "Plan": "No changes"
          }
        }
      ]
    }
  ]
};
