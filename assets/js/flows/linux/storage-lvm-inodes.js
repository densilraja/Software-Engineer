FLOWS["linux/storage-lvm-inodes"] = {
  "title": "Expanding a full EC2 EBS volume live",
  "nodes": [
    {
      "id": "aws",
      "label": "AWS EBS",
      "sub": "50G -> 100G",
      "icon": "☁️",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "gp",
      "label": "growpart",
      "sub": "resize partition",
      "icon": "⚙️",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "fs",
      "label": "resize2fs / XFS",
      "sub": "grow filesystem",
      "icon": "💾",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "ok",
      "label": "df -h",
      "sub": "50% free!",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Zero-downtime resize",
      "steps": [
        {
          "from": "aws",
          "to": "gp",
          "label": "modify volume",
          "note": "Expand EBS volume online in AWS console or CLI.",
          "vars": {
            "Disk_Used": "98%",
            "Downtime": "0s"
          }
        },
        {
          "from": "gp",
          "to": "fs",
          "label": "growpart + resize2fs",
          "note": "Partition and ext4/XFS expand immediately while apps keep writing.",
          "vars": {
            "Size": "100 GB"
          }
        },
        {
          "from": "fs",
          "to": "ok",
          "label": "verified",
          "kind": "ok",
          "note": "Disk drops from 98% to 49% with zero reboot.",
          "vars": {
            "Disk_Used": "49%",
            "Downtime": "0s"
          }
        }
      ]
    }
  ]
};
