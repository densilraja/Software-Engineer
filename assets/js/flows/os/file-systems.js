FLOWS["os/file-systems"] = {
  "title": "Resolving a path and a journaled write",
  "nodes": [
    {
      "id": "app",
      "label": "Process",
      "sub": "open notes.md",
      "icon": "📝",
      "x": 100,
      "y": 240
    },
    {
      "id": "vfs",
      "label": "VFS",
      "sub": "dentry cache",
      "icon": "🗂️",
      "x": 330,
      "y": 240
    },
    {
      "id": "root",
      "label": "/ (inode 2)",
      "sub": "home → 131",
      "icon": "📁",
      "x": 560,
      "y": 70
    },
    {
      "id": "home",
      "label": "home (131)",
      "sub": "densil → 402",
      "icon": "📁",
      "x": 560,
      "y": 190
    },
    {
      "id": "user",
      "label": "densil (402)",
      "sub": "notes.md → 812",
      "icon": "📁",
      "x": 560,
      "y": 310
    },
    {
      "id": "inode",
      "label": "inode 812",
      "sub": "perms · extents",
      "icon": "🧾",
      "x": 560,
      "y": 440
    },
    {
      "id": "journal",
      "label": "Journal",
      "sub": "write-ahead log",
      "icon": "📓",
      "x": 860,
      "y": 130
    },
    {
      "id": "blocks",
      "label": "Data blocks",
      "sub": "extent 9000+2",
      "icon": "🧱",
      "x": 860,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Path lookup",
      "steps": [
        {
          "from": "app",
          "to": "vfs",
          "label": "open(\"/home/densil/notes.md\")",
          "note": "The VFS resolves the path component by component.",
          "vars": {
            "Path": "/home/densil/notes.md"
          }
        },
        {
          "from": "vfs",
          "to": "root",
          "label": "lookup \"home\"",
          "note": "Start at the root inode and read its directory entries."
        },
        {
          "from": "root",
          "to": "home",
          "label": "inode 131",
          "note": "Each directory maps names to inode numbers.",
          "vars": {
            "Inode": "131 (home)"
          }
        },
        {
          "from": "home",
          "to": "user",
          "label": "inode 402",
          "note": "Results are cached in the dentry cache for next time.",
          "vars": {
            "Inode": "402"
          }
        },
        {
          "from": "user",
          "to": "inode",
          "label": "notes.md → 812",
          "note": "Permissions are checked against the process's uid.",
          "vars": {
            "Inode": "812"
          }
        },
        {
          "from": "vfs",
          "to": "app",
          "label": "fd = 3",
          "kind": "ok",
          "note": "A file descriptor references the open file.",
          "vars": {
            "fd": "3"
          }
        }
      ]
    },
    {
      "name": "Journaled append",
      "steps": [
        {
          "from": "app",
          "to": "vfs",
          "label": "write + fsync",
          "note": "Appending needs new data blocks, a bitmap update and an inode size change."
        },
        {
          "from": "vfs",
          "to": "blocks",
          "label": "write data first",
          "note": "In ordered mode, data goes to its final location before the metadata commits.",
          "vars": {
            "Data": "written"
          }
        },
        {
          "from": "vfs",
          "to": "journal",
          "label": "log: bitmap, inode 812 size",
          "note": "Metadata changes are written to the journal and committed.",
          "vars": {
            "Journal": "committed"
          }
        },
        {
          "at": "journal",
          "label": "power loss here?",
          "kind": "warn",
          "note": "After reboot, committed transactions are replayed; incomplete ones are discarded.",
          "vars": {
            "After_crash": "replayed, file safe"
          }
        },
        {
          "from": "journal",
          "to": "inode",
          "label": "checkpoint to real location",
          "kind": "ok",
          "note": "Later the changes are applied in place and the journal space is reused.",
          "vars": {
            "Journal": "space freed"
          }
        }
      ]
    }
  ]
};
