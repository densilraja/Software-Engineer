FLOWS["java"] = {
  "title": "How the food app's order-service runs on the JVM",
  "nodes": [
    {
      "id": "src",
      "label": "Main.java",
      "sub": "source code",
      "icon": "📄",
      "x": 120,
      "y": 90
    },
    {
      "id": "javac",
      "label": "javac",
      "sub": "compiler",
      "icon": "⚙️",
      "x": 120,
      "y": 240
    },
    {
      "id": "cls",
      "label": "Main.class",
      "sub": "bytecode",
      "icon": "📦",
      "x": 120,
      "y": 400
    },
    {
      "id": "loader",
      "label": "ClassLoader",
      "sub": "load · link · init",
      "icon": "📥",
      "x": 400,
      "y": 110
    },
    {
      "id": "method",
      "label": "Metaspace",
      "sub": "class metadata",
      "icon": "🗂️",
      "x": 640,
      "y": 110
    },
    {
      "id": "stack",
      "label": "Thread Stack",
      "sub": "frames · locals",
      "icon": "🥞",
      "x": 400,
      "y": 280
    },
    {
      "id": "exec",
      "label": "Execution Engine",
      "sub": "interpreter + JIT",
      "icon": "🚀",
      "w": 170,
      "x": 640,
      "y": 280
    },
    {
      "id": "native",
      "label": "Native code",
      "sub": "hot methods",
      "icon": "⚡",
      "x": 870,
      "y": 280
    },
    {
      "id": "eden",
      "label": "Eden",
      "sub": "young gen",
      "icon": "🌱",
      "x": 400,
      "y": 440
    },
    {
      "id": "survivor",
      "label": "Survivor S0/S1",
      "sub": "young gen",
      "icon": "🔄",
      "x": 640,
      "y": 440
    },
    {
      "id": "old",
      "label": "Old Gen",
      "sub": "tenured",
      "icon": "🏛️",
      "x": 870,
      "y": 440
    },
    {
      "id": "gc",
      "label": "Garbage Collector",
      "sub": "G1 / ZGC",
      "icon": "🧹",
      "w": 170,
      "x": 870,
      "y": 110
    }
  ],
  "scenarios": [
    {
      "name": "Compile & run",
      "steps": [
        {
          "from": "src",
          "to": "javac",
          "label": "javac Main.java",
          "note": "The compiler checks syntax and types and turns source into platform-independent bytecode.",
          "vars": {
            "File": "Main.java"
          }
        },
        {
          "from": "javac",
          "to": "cls",
          "label": "bytecode",
          "note": "Output is a .class file.",
          "vars": {
            "Output": "Main.class (bytecode)"
          }
        },
        {
          "from": "cls",
          "to": "loader",
          "label": "java Main",
          "note": "The JVM starts and the ClassLoader subsystem loads the class (Bootstrap → Platform → Application loaders, parent-first delegation).",
          "vars": {
            "Loaded": "Main"
          }
        },
        {
          "at": "loader",
          "label": "verify · prepare · resolve",
          "note": "Linking: the verifier checks the bytecode is safe, static fields get default values, symbolic references are resolved."
        },
        {
          "from": "loader",
          "to": "method",
          "label": "class metadata",
          "note": "Class structure, method bytecode and the runtime constant pool are stored in Metaspace (native memory since Java 8).",
          "vars": {
            "Metaspace": "Main class info"
          }
        },
        {
          "from": "exec",
          "to": "stack",
          "label": "push main() frame",
          "note": "Every thread has its own stack.",
          "vars": {
            "Stack": "main() frame"
          }
        },
        {
          "from": "stack",
          "to": "eden",
          "label": "new User()",
          "note": "Objects are allocated on the heap, almost always in Eden.",
          "vars": {
            "Heap": "1 object"
          }
        },
        {
          "at": "exec",
          "label": "interpret bytecode",
          "note": "The interpreter starts executing bytecode immediately while counting how often each method runs."
        },
        {
          "from": "exec",
          "to": "native",
          "label": "JIT compile",
          "note": "Hot methods are compiled to optimized machine code by C1, then C2 (inlining, escape analysis, loop unrolling).",
          "vars": {
            "Hot_method": "calculateTotal (JIT)"
          }
        },
        {
          "at": "stack",
          "label": "pop frame",
          "note": "When a method returns its frame is popped, so local references disappear and objects may become unreachable."
        }
      ]
    },
    {
      "name": "Garbage collection",
      "steps": [
        {
          "at": "eden",
          "label": "Eden full",
          "note": "Allocation is fast (pointer bump) until Eden fills up.",
          "vars": {
            "Eden": "100% full (dinner rush)"
          }
        },
        {
          "from": "gc",
          "to": "stack",
          "label": "find GC roots",
          "note": "GC starts from roots: stack locals, static fields, JNI references, active threads."
        },
        {
          "from": "eden",
          "to": "survivor",
          "label": "copy live objects",
          "note": "Live objects are copied to a Survivor space and their age is incremented.",
          "vars": {
            "Survivors": "Ravi's cart, session"
          }
        },
        {
          "at": "survivor",
          "label": "age++",
          "note": "Objects bounce between S0 and S1 on each minor GC."
        },
        {
          "from": "survivor",
          "to": "old",
          "label": "promote (age ≥ 15)",
          "note": "Objects that survive enough collections are promoted to the Old Generation.",
          "vars": {
            "Old_gen": "menu cache"
          }
        },
        {
          "at": "old",
          "label": "Old Gen filling",
          "note": "When the old generation fills, a Major/Mixed GC runs."
        },
        {
          "from": "gc",
          "to": "old",
          "label": "mark · sweep · compact",
          "kind": "warn",
          "note": "Mark reachable objects, sweep the dead ones and compact to avoid fragmentation.",
          "vars": {
            "Old_gen": "compacted"
          }
        }
      ]
    }
  ]
};
