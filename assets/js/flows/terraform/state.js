FLOWS["terraform/state"] = {
  "title": "Alice and Bob change the food app infrastructure at the same time",
  "nodes": [
    {
      "id": "alice",
      "label": "Alice",
      "sub": "terraform apply",
      "icon": "👩‍💻",
      "x": 110,
      "y": 120
    },
    {
      "id": "bob",
      "label": "Bob",
      "sub": "terraform apply",
      "icon": "👨‍💻",
      "x": 110,
      "y": 400
    },
    {
      "id": "lock",
      "label": "Lock",
      "sub": "S3 lockfile / DynamoDB",
      "icon": "🔒",
      "w": 180,
      "x": 450,
      "y": 260
    },
    {
      "id": "s3",
      "label": "S3 state",
      "sub": "versioned + encrypted",
      "icon": "🗄️",
      "w": 170,
      "x": 720,
      "y": 120
    },
    {
      "id": "aws",
      "label": "AWS",
      "sub": "resources",
      "icon": "☁️",
      "x": 880,
      "y": 400,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Locked apply",
      "steps": [
        {
          "from": "alice",
          "to": "lock",
          "label": "acquire lock",
          "kind": "ok",
          "note": "Before touching state, Terraform takes a lock.",
          "vars": {
            "Lock": "Alice"
          }
        },
        {
          "from": "alice",
          "to": "s3",
          "label": "read state",
          "note": "Latest state: which real IDs are managed."
        },
        {
          "from": "bob",
          "to": "lock",
          "label": "acquire lock",
          "kind": "err",
          "note": "Bob's run fails fast: 'Error acquiring the state lock'.",
          "vars": {
            "Bob": "blocked"
          }
        },
        {
          "from": "alice",
          "to": "aws",
          "label": "apply changes",
          "note": "Apply changes"
        },
        {
          "from": "alice",
          "to": "s3",
          "label": "write new state (v42)",
          "kind": "ok",
          "note": "S3 versioning keeps v41 in case you need to recover.",
          "vars": {
            "State_version": "v42"
          }
        },
        {
          "from": "alice",
          "to": "lock",
          "label": "release",
          "kind": "ok",
          "note": "Bob can now run, and will see Alice's changes in his plan.",
          "vars": {
            "Lock": "free"
          }
        }
      ]
    },
    {
      "name": "Lost state",
      "steps": [
        {
          "at": "s3",
          "label": "state deleted",
          "kind": "err",
          "note": "Without state Terraform thinks nothing exists."
        },
        {
          "from": "bob",
          "to": "aws",
          "label": "plan: +25 to add",
          "kind": "err",
          "note": "It would try to create duplicates.",
          "vars": {
            "Plan": "+25 duplicates!"
          }
        },
        {
          "from": "bob",
          "to": "s3",
          "label": "restore previous version",
          "kind": "ok",
          "note": "Recover from S3 versioning, or re-import resources.",
          "vars": {
            "State": "restored v42"
          }
        }
      ]
    }
  ]
};
