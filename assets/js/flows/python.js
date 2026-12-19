FLOWS["python"] = {
  "title": "Running a script",
  "nodes": [
    {
      "id": "file",
      "label": "disk.py",
      "sub": "source",
      "icon": "📄",
      "x": 140,
      "y": 260
    },
    {
      "id": "interp",
      "label": "python3",
      "sub": "interpreter",
      "icon": "🐍",
      "x": 380,
      "y": 260
    },
    {
      "id": "lib",
      "label": "Standard library",
      "sub": "shutil, os",
      "icon": "📚",
      "x": 380,
      "y": 440
    },
    {
      "id": "os",
      "label": "Operating system",
      "sub": "disk, files",
      "icon": "🖥️",
      "x": 640,
      "y": 260
    },
    {
      "id": "out",
      "label": "Output",
      "sub": "warning?",
      "icon": "📣",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Check the disk",
      "steps": [
        {
          "from": "file",
          "to": "interp",
          "label": "python3 disk.py",
          "note": "The interpreter reads the file and compiles it to bytecode in memory.",
          "vars": {
            "Script": "disk.py"
          }
        },
        {
          "from": "interp",
          "to": "lib",
          "label": "import shutil",
          "note": "Modules from the standard library load, no install needed."
        },
        {
          "from": "lib",
          "to": "os",
          "label": "disk_usage",
          "note": "The library asks the OS for disk numbers.",
          "vars": {
            "Disk": "82% used"
          }
        },
        {
          "from": "interp",
          "to": "out",
          "label": "print",
          "note": "The script prints the result and warns past 80 percent.",
          "kind": "ok",
          "code": "import shutil\ntotal, used, free = shutil.disk_usage(\"/\")\npct = used / total * 100\nprint(f\"Disk used: {pct:.1f}%\")",
          "lang": "python",
          "vars": {
            "Printed": "WARNING: disk over 80%"
          }
        }
      ]
    }
  ]
};
