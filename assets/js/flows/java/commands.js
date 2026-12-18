FLOWS["java/commands"] = {
  "title": "From source to running JVM, and the tools that look inside it",
  "nodes": [
    {
      "id": "src",
      "label": "App.java",
      "sub": "source",
      "icon": "📝",
      "x": 110,
      "y": 120
    },
    {
      "id": "javac",
      "label": "javac",
      "sub": "compiler",
      "icon": "⚙️",
      "x": 330,
      "y": 120
    },
    {
      "id": "cls",
      "label": "App.class",
      "sub": "bytecode",
      "icon": "🧩",
      "x": 550,
      "y": 120
    },
    {
      "id": "jar",
      "label": "app.jar",
      "sub": "jar cfe",
      "icon": "📦",
      "x": 770,
      "y": 120
    },
    {
      "id": "jvm",
      "label": "JVM process",
      "sub": "java -jar · pid 4242",
      "icon": "☕",
      "w": 180,
      "x": 550,
      "y": 330
    },
    {
      "id": "jcmd",
      "label": "jps / jcmd",
      "sub": "Thread.print, GC.heap_dump",
      "icon": "🩺",
      "w": 210,
      "x": 180,
      "y": 380
    },
    {
      "id": "jfr",
      "label": "JFR / Mission Control",
      "sub": "profiling",
      "icon": "🎥",
      "w": 200,
      "x": 880,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Build & run",
      "steps": [
        {
          "from": "src",
          "to": "javac",
          "label": "javac -d out App.java",
          "note": "Compile to bytecode."
        },
        {
          "from": "javac",
          "to": "cls",
          "label": ".class files",
          "note": "Inspect with javap -c."
        },
        {
          "from": "cls",
          "to": "jar",
          "label": "jar cfe app.jar com.acme.App -C out .",
          "note": "Package with a Main-Class."
        },
        {
          "from": "jar",
          "to": "jvm",
          "label": "java -Xmx512m -jar app.jar",
          "kind": "ok",
          "note": "A JVM process starts."
        }
      ]
    },
    {
      "name": "Troubleshoot",
      "steps": [
        {
          "from": "jcmd",
          "to": "jvm",
          "label": "jps -l → pid 4242",
          "note": "Find the process."
        },
        {
          "from": "jcmd",
          "to": "jvm",
          "label": "jcmd 4242 Thread.print",
          "kind": "warn",
          "note": "Thread dump: BLOCKED threads, deadlocks."
        },
        {
          "from": "jcmd",
          "to": "jvm",
          "label": "jcmd 4242 GC.heap_dump /tmp/h.hprof",
          "note": "Heap dump for memory leaks."
        },
        {
          "from": "jvm",
          "to": "jfr",
          "label": "jcmd 4242 JFR.start duration=2m",
          "kind": "ok",
          "note": "Low-overhead profiling of CPU, allocations, locks."
        }
      ]
    }
  ]
};
