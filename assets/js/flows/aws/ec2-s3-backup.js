FLOWS["aws/ec2-s3-backup"] = {
  "title": "Nightly backup with no keys",
  "nodes": [
    {
      "id": "cron",
      "label": "cron 02:00",
      "sub": "backup.sh",
      "icon": "⏰",
      "x": 120,
      "y": 260
    },
    {
      "id": "ec2",
      "label": "EC2",
      "sub": "app server",
      "icon": "🖥️",
      "x": 340,
      "y": 260
    },
    {
      "id": "imds",
      "label": "Metadata",
      "sub": "169.254.169.254",
      "icon": "🏷️",
      "x": 340,
      "y": 440
    },
    {
      "id": "iam",
      "label": "IAM role",
      "sub": "s3:PutObject",
      "icon": "🪪",
      "x": 600,
      "y": 440
    },
    {
      "id": "s3",
      "label": "S3 bucket",
      "sub": "versioned",
      "icon": "🪣",
      "x": 600,
      "y": 260
    },
    {
      "id": "glacier",
      "label": "Glacier",
      "sub": "after 30 days",
      "icon": "🧊",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Back up and archive",
      "steps": [
        {
          "from": "cron",
          "to": "ec2",
          "label": "run script",
          "note": "cron starts the script: tar the logs and dump the database."
        },
        {
          "from": "ec2",
          "to": "imds",
          "label": "need credentials",
          "note": "The AWS CLI asks the metadata service for credentials."
        },
        {
          "from": "imds",
          "to": "iam",
          "label": "temporary keys",
          "note": "It returns short lived keys for the attached role. Nothing is stored on disk.",
          "kind": "ok",
          "vars": {
            "Keys_on_disk": "none"
          }
        },
        {
          "from": "ec2",
          "to": "s3",
          "label": "aws s3 cp",
          "note": "Files upload with server side encryption into a dated folder.",
          "vars": {
            "Uploaded": "yes"
          }
        },
        {
          "from": "s3",
          "to": "glacier",
          "label": "lifecycle rule",
          "note": "Old backups move to cheaper storage automatically.",
          "kind": "ok",
          "code": "aws sts get-caller-identity\naws s3 cp /tmp/backup s3://demo-backups-123/web1/ --recursive",
          "lang": "bash",
          "vars": {
            "Storage": "Glacier after 30 days"
          }
        }
      ]
    }
  ]
};
