FLOWS["terraform/modules"] = {
  "title": "The food app's root module wiring VPC, database and service modules",
  "nodes": [
    {
      "id": "root",
      "label": "main.tf",
      "sub": "composition",
      "icon": "🧩",
      "x": 150,
      "y": 260
    },
    {
      "id": "vpc",
      "label": "module.vpc",
      "sub": "registry v5.8",
      "icon": "🌐",
      "x": 430,
      "y": 130
    },
    {
      "id": "db",
      "label": "module.rds",
      "sub": "git ?ref=v2.3.0",
      "icon": "🐘",
      "x": 430,
      "y": 380
    },
    {
      "id": "svc",
      "label": "module.orders",
      "sub": "ecs-service",
      "icon": "📦",
      "x": 760,
      "y": 260
    },
    {
      "id": "vpcout",
      "label": "outputs",
      "sub": "vpc_id, private_subnets",
      "icon": "📤",
      "w": 190,
      "x": 760,
      "y": 110
    }
  ],
  "scenarios": [
    {
      "name": "Wiring",
      "steps": [
        {
          "from": "root",
          "to": "vpc",
          "label": "cidr, azs",
          "note": "The root passes variables into the VPC module."
        },
        {
          "from": "vpc",
          "to": "vpcout",
          "label": "return IDs",
          "note": "The module exposes outputs.",
          "vars": {
            "Subnets": "3 private"
          }
        },
        {
          "from": "vpcout",
          "to": "db",
          "label": "subnet_ids",
          "note": "Module.vpc.private_subnets is passed to the RDS module, also creating the dependency."
        },
        {
          "from": "vpcout",
          "to": "svc",
          "label": "vpc_id, subnets",
          "note": "And to the service module."
        },
        {
          "from": "db",
          "to": "svc",
          "label": "db endpoint",
          "kind": "ok",
          "note": "Modules never call each other directly; the root wires outputs to inputs.",
          "vars": {
            "Service": "wired to DB endpoint"
          }
        }
      ]
    },
    {
      "name": "Upgrade a module",
      "steps": [
        {
          "from": "root",
          "to": "db",
          "label": "ref v2.3.0 → v2.4.0",
          "note": "Pinned versions make upgrades explicit.",
          "vars": {
            "db_module": "v2.4.0"
          }
        },
        {
          "at": "db",
          "label": "plan shows changes",
          "kind": "warn",
          "note": "Review the plan in dev first, then promote the version to prod."
        },
        {
          "at": "svc",
          "label": "other modules untouched",
          "kind": "ok",
          "note": "Only the upgraded module's resources change.",
          "vars": {
            "Other_modules": "unchanged"
          }
        }
      ]
    }
  ]
};
