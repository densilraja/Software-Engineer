FLOWS["terraform"] = {
  "title": "Creating the food app's network and servers with Terraform, then a change",
  "nodes": [
    {
      "id": "code",
      "label": "main.tf",
      "sub": "HCL · desired state",
      "icon": "📄",
      "x": 110,
      "y": 100
    },
    {
      "id": "cli",
      "label": "terraform CLI",
      "sub": "core engine",
      "icon": "🛠️",
      "x": 380,
      "y": 260,
      "w": 160
    },
    {
      "id": "registry",
      "label": "Registry",
      "sub": "providers · modules",
      "icon": "📚",
      "x": 110,
      "y": 420
    },
    {
      "id": "provider",
      "label": "AWS provider",
      "sub": "plugin",
      "icon": "🔌",
      "x": 640,
      "y": 420
    },
    {
      "id": "state",
      "label": "State (S3)",
      "sub": "terraform.tfstate",
      "icon": "🗃️",
      "x": 640,
      "y": 100
    },
    {
      "id": "lock",
      "label": "DynamoDB lock",
      "sub": "state locking",
      "icon": "🔒",
      "x": 880,
      "y": 100,
      "w": 160
    },
    {
      "id": "cloud",
      "label": "AWS APIs",
      "sub": "real infrastructure",
      "icon": "☁️",
      "x": 880,
      "y": 420,
      "w": 160
    },
    {
      "id": "plan",
      "label": "Plan",
      "sub": "+ create ~ update - destroy",
      "icon": "📝",
      "w": 190,
      "x": 640,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "First apply",
      "steps": [
        {
          "from": "code",
          "to": "cli",
          "label": "terraform init",
          "note": "Init reads required_providers and the backend block.",
          "vars": {
            "Resources": "0",
            "Lock": "-"
          }
        },
        {
          "from": "registry",
          "to": "cli",
          "label": "download hashicorp/aws",
          "note": "Provider plugins and modules are downloaded into .terraform and pinned in .terraform.lock.hcl."
        },
        {
          "from": "cli",
          "to": "state",
          "label": "configure S3 backend",
          "note": "Remote state so the whole team (and CI) share one source of truth."
        },
        {
          "from": "cli",
          "to": "lock",
          "label": "acquire lock",
          "note": "Locking prevents two people applying at the same time and corrupting state.",
          "vars": {
            "Lock": "held by you"
          }
        },
        {
          "from": "state",
          "to": "cli",
          "label": "current state (empty)",
          "note": "Nothing exists yet."
        },
        {
          "from": "cli",
          "to": "provider",
          "label": "refresh",
          "note": "The provider reads real infrastructure to detect drift (changes made outside Terraform)."
        },
        {
          "at": "cli",
          "label": "build dependency graph",
          "note": "References like aws_subnet.a.id create a DAG, so Terraform knows to create the VPC before the subnet and runs independent resources in parallel."
        },
        {
          "from": "cli",
          "to": "plan",
          "label": "diff desired vs actual",
          "note": "Plan: 5 to add, 0 to change, 0 to destroy.",
          "vars": {
            "Plan": "+5 ~0 -0"
          }
        },
        {
          "from": "plan",
          "to": "provider",
          "label": "terraform apply",
          "note": "Apply executes exactly the saved plan."
        },
        {
          "from": "provider",
          "to": "cloud",
          "label": "CreateVpc, RunInstances…",
          "note": "The provider translates resources into API calls."
        },
        {
          "from": "cloud",
          "to": "state",
          "label": "ids + attributes",
          "kind": "ok",
          "note": "Results (vpc-0ab…, i-07c…) are written to state, which maps code to real resources.",
          "vars": {
            "Resources": "5"
          }
        },
        {
          "from": "cli",
          "to": "lock",
          "label": "release lock",
          "kind": "ok",
          "note": "Done.",
          "vars": {
            "Lock": "free"
          }
        }
      ]
    },
    {
      "name": "Change + drift",
      "steps": [
        {
          "at": "code",
          "label": "instance_type t3.micro → t3.small",
          "note": "You edit the desired state.",
          "vars": {
            "Change": "t3.micro to t3.small"
          }
        },
        {
          "from": "cli",
          "to": "provider",
          "label": "refresh",
          "note": "Someone also added a tag in the console (drift).",
          "vars": {
            "Drift": "manual tag found"
          }
        },
        {
          "from": "cli",
          "to": "plan",
          "label": "~ update in-place",
          "kind": "warn",
          "note": "Plan shows the type change and that the manual tag will be removed."
        },
        {
          "from": "plan",
          "to": "cloud",
          "label": "apply",
          "note": "Use lifecycle { create_before_destroy = true } to avoid downtime on replacement."
        },
        {
          "from": "cloud",
          "to": "state",
          "label": "updated",
          "kind": "ok",
          "note": "State matches reality again.",
          "vars": {
            "Drift": "none"
          }
        }
      ]
    }
  ]
};
