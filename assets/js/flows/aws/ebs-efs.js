FLOWS["aws/ebs-efs"] = {
  "title": "EBS is one disk in one AZ, EFS is shared across AZs",
  "groups": [
    {
      "label": "AZ a",
      "x": 20,
      "y": 20,
      "w": 460,
      "h": 300
    },
    {
      "label": "AZ b",
      "x": 520,
      "y": 20,
      "w": 460,
      "h": 300
    }
  ],
  "nodes": [
    {
      "id": "ec2a",
      "label": "EC2 #1",
      "icon": "🖥️",
      "w": 140,
      "x": 140,
      "y": 90
    },
    {
      "id": "ebs",
      "label": "EBS gp3",
      "sub": "attached to #1 only",
      "icon": "💾",
      "w": 170,
      "x": 140,
      "y": 240
    },
    {
      "id": "store",
      "label": "Instance store",
      "sub": "ephemeral NVMe",
      "icon": "⚡",
      "w": 170,
      "x": 360,
      "y": 240
    },
    {
      "id": "ec2b",
      "label": "EC2 #2",
      "icon": "🖥️",
      "w": 140,
      "x": 640,
      "y": 90
    },
    {
      "id": "ebsb",
      "label": "New EBS volume",
      "sub": "from snapshot",
      "icon": "💾",
      "w": 180,
      "x": 640,
      "y": 240
    },
    {
      "id": "ec2c",
      "label": "EC2 #3",
      "icon": "🖥️",
      "w": 140,
      "x": 860,
      "y": 90
    },
    {
      "id": "snap",
      "label": "EBS snapshot",
      "sub": "incremental, in S3",
      "icon": "📸",
      "w": 180,
      "x": 500,
      "y": 430
    },
    {
      "id": "efs",
      "label": "EFS file system",
      "sub": "mount targets in each AZ",
      "icon": "🗂️",
      "w": 220,
      "x": 860,
      "y": 430
    },
    {
      "id": "efsa",
      "label": "EFS mount",
      "sub": "/mnt/shared",
      "icon": "📁",
      "w": 150,
      "x": 360,
      "y": 90
    }
  ],
  "scenarios": [
    {
      "name": "EBS & snapshots",
      "steps": [
        {
          "from": "ec2a",
          "to": "ebs",
          "label": "write /var/lib/data",
          "note": "EBS is a network-attached disk."
        },
        {
          "from": "ebs",
          "to": "snap",
          "label": "CreateSnapshot",
          "note": "Snapshots are incremental (only changed blocks) and stored durably in S3."
        },
        {
          "from": "ec2b",
          "to": "ebs",
          "label": "attach from AZ b?",
          "kind": "err",
          "note": "Not possible: an EBS volume lives in ONE AZ and attaches to one instance (except io2 Multi-Attach)."
        },
        {
          "from": "snap",
          "to": "ebsb",
          "label": "CreateVolume in AZ b",
          "kind": "ok",
          "note": "To move data, create a new volume from the snapshot in the other AZ (or another Region after copying it)."
        },
        {
          "from": "ebsb",
          "to": "ec2b",
          "label": "attach",
          "kind": "ok",
          "note": "EC2 #2 now has its own copy."
        }
      ]
    },
    {
      "name": "EFS shared files",
      "steps": [
        {
          "from": "ec2a",
          "to": "efsa",
          "label": "write report.pdf",
          "note": "Instances mount EFS over NFS through a mount target in their AZ."
        },
        {
          "from": "efsa",
          "to": "efs",
          "label": "stored regionally",
          "note": "Data is stored redundantly across AZs."
        },
        {
          "from": "efs",
          "to": [
            "ec2b",
            "ec2c"
          ],
          "label": "read report.pdf",
          "kind": "ok",
          "note": "Instances in other AZs see the same file immediately."
        }
      ]
    },
    {
      "name": "Instance store",
      "steps": [
        {
          "from": "ec2a",
          "to": "store",
          "label": "write cache",
          "note": "Instance store is a local NVMe disk on the host: extremely fast, no extra cost."
        },
        {
          "at": "ec2a",
          "label": "stop / host failure",
          "kind": "err",
          "note": "The instance is stopped or the host fails…"
        },
        {
          "at": "store",
          "label": "data lost",
          "kind": "err",
          "note": "…and instance store data is gone."
        }
      ]
    }
  ]
};
