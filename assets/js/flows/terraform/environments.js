FLOWS["terraform/environments"] = {
  "title": "Shipping a VPC module change: dev, then stage, then prod",
  "nodes": [
    {
      "id": "mods",
      "label": "modules/",
      "sub": "vpc · rds · service",
      "icon": "🧩",
      "x": 120,
      "y": 260
    },
    {
      "id": "dev",
      "label": "envs/dev",
      "sub": "dev.tfvars · t3.micro",
      "icon": "🧪",
      "w": 170,
      "x": 420,
      "y": 90
    },
    {
      "id": "stage",
      "label": "envs/stage",
      "sub": "stage.tfvars",
      "icon": "🧫",
      "w": 170,
      "x": 420,
      "y": 260
    },
    {
      "id": "prod",
      "label": "envs/prod",
      "sub": "prod.tfvars · m6i.large",
      "icon": "🏭",
      "w": 190,
      "x": 420,
      "y": 430
    },
    {
      "id": "sdev",
      "label": "dev account",
      "sub": "state dev/…",
      "icon": "☁️",
      "x": 780,
      "y": 90
    },
    {
      "id": "sstage",
      "label": "stage account",
      "sub": "state stage/…",
      "icon": "☁️",
      "x": 780,
      "y": 260
    },
    {
      "id": "sprod",
      "label": "prod account",
      "sub": "state prod/…",
      "icon": "☁️",
      "x": 780,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Promote a change",
      "steps": [
        {
          "from": "mods",
          "to": "dev",
          "label": "module v1.3",
          "note": "A module change is first used in dev."
        },
        {
          "from": "dev",
          "to": "sdev",
          "label": "apply dev",
          "kind": "ok",
          "note": "Separate state and AWS account: mistakes stay in dev.",
          "vars": {
            "dev": "v1.3"
          }
        },
        {
          "from": "mods",
          "to": "stage",
          "label": "bump to v1.3",
          "note": "Then promoted to stage."
        },
        {
          "from": "stage",
          "to": "sstage",
          "label": "apply stage",
          "kind": "ok",
          "note": "Apply stage",
          "vars": {
            "stage": "v1.3"
          }
        },
        {
          "from": "mods",
          "to": "prod",
          "label": "bump to v1.3",
          "note": "Finally prod, with approval."
        },
        {
          "from": "prod",
          "to": "sprod",
          "label": "apply prod",
          "kind": "ok",
          "note": "Each environment is sized by its own tfvars.",
          "vars": {
            "prod": "v1.3"
          }
        }
      ]
    },
    {
      "name": "Workspace mistake",
      "steps": [
        {
          "at": "dev",
          "label": "workspace select prod (forgot)",
          "kind": "warn",
          "note": "With CLI workspaces, the same directory targets any env."
        },
        {
          "from": "dev",
          "to": "sprod",
          "label": "apply dev-sized changes to prod",
          "kind": "err",
          "note": "Easy to hit the wrong environment, why long-lived envs often use separate directories and accounts.",
          "vars": {
            "Damage": "prod resized by mistake"
          }
        }
      ]
    }
  ]
};
