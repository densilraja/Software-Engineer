FLOWS["java/overloading"] = {
  "title": "How the compiler picks an overloaded method",
  "nodes": [
    {
      "id": "call",
      "label": "Call site",
      "sub": "calc.add(…)",
      "icon": "⌨️",
      "x": 110,
      "y": 260,
      "w": 150
    },
    {
      "id": "compiler",
      "label": "Compiler",
      "sub": "overload resolution",
      "icon": "⚙️",
      "w": 170,
      "x": 360,
      "y": 260
    },
    {
      "id": "m1",
      "label": "add(int, int)",
      "icon": "➕",
      "w": 200,
      "x": 795,
      "y": 70
    },
    {
      "id": "m2",
      "label": "add(int, int, int)",
      "icon": "➕",
      "w": 200,
      "x": 795,
      "y": 160
    },
    {
      "id": "m3",
      "label": "add(double, double)",
      "icon": "➕",
      "w": 200,
      "x": 795,
      "y": 250
    },
    {
      "id": "m4",
      "label": "add(String, String)",
      "icon": "➕",
      "w": 200,
      "x": 795,
      "y": 340
    },
    {
      "id": "m5",
      "label": "add(int... nums)",
      "sub": "varargs",
      "icon": "➕",
      "w": 200,
      "x": 795,
      "y": 440
    },
    {
      "id": "err",
      "label": "Compile error",
      "sub": "ambiguous / duplicate",
      "icon": "⛔",
      "kind": "bad",
      "w": 160,
      "x": 360,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Match by arguments",
      "steps": [
        {
          "from": "call",
          "to": "compiler",
          "label": "add(2, 3)",
          "note": "The compiler looks at the number and static types of the arguments.",
          "code": "calc.add(2, 3);"
        },
        {
          "from": "compiler",
          "to": "m1",
          "label": "(int, int) exact",
          "kind": "ok",
          "note": "Exact match: add(int, int).",
          "vars": {
            "Picked": "add(int, int) = 5"
          }
        },
        {
          "from": "call",
          "to": "compiler",
          "label": "add(2, 3, 4)",
          "note": "Three ints…",
          "code": "calc.add(2, 3, 4);"
        },
        {
          "from": "compiler",
          "to": "m2",
          "label": "3 params",
          "kind": "ok",
          "note": "…match the 3-parameter version.",
          "vars": {
            "Picked": "3 ints = 9"
          }
        },
        {
          "from": "call",
          "to": "compiler",
          "label": "add(2.5, 3.1)",
          "note": "Two doubles…"
        },
        {
          "from": "compiler",
          "to": "m3",
          "label": "(double, double)",
          "kind": "ok",
          "note": "…match add(double, double).",
          "vars": {
            "Picked": "doubles = 5.6"
          }
        },
        {
          "from": "call",
          "to": "compiler",
          "label": "add(\"a\", \"b\")",
          "note": "Two Strings…"
        },
        {
          "from": "compiler",
          "to": "m4",
          "label": "(String, String)",
          "kind": "ok",
          "note": "…match the String version: returns \"ab\".",
          "vars": {
            "Picked": "Strings = \"ab\""
          }
        },
        {
          "from": "call",
          "to": "compiler",
          "label": "add(1, 2, 3, 4, 5)",
          "note": "Five ints: no fixed-arity method takes 5…"
        },
        {
          "from": "compiler",
          "to": "m5",
          "label": "varargs (last resort)",
          "kind": "warn",
          "note": "…so the varargs version is used.",
          "vars": {
            "Picked": "varargs = 15"
          }
        }
      ]
    },
    {
      "name": "Widening vs boxing",
      "steps": [
        {
          "from": "call",
          "to": "compiler",
          "label": "add(2, 3L)",
          "note": "An int and a long.",
          "code": "calc.add(2, 3L);"
        },
        {
          "at": "compiler",
          "label": "phase 1: widening",
          "note": "Phase 1 allows primitive widening (int → long → float → double), no boxing, no varargs."
        },
        {
          "from": "compiler",
          "to": "m3",
          "label": "→ (double, double)",
          "kind": "ok",
          "note": "Both widen to double, so add(double, double) is chosen.",
          "vars": {
            "Picked": "add(double, double)"
          }
        }
      ]
    },
    {
      "name": "Invalid overloads",
      "steps": [
        {
          "from": "call",
          "to": "compiler",
          "label": "long add(int, int)",
          "kind": "warn",
          "note": "Someone adds a method that differs only by return type.",
          "code": "int  add(int a, int b) { … }\nlong add(int a, int b) { … } // ❌"
        },
        {
          "from": "compiler",
          "to": "err",
          "label": "already defined",
          "kind": "err",
          "note": "Return type isn't part of the signature, so this is a duplicate method.",
          "vars": {
            "Result": "already defined"
          }
        },
        {
          "from": "call",
          "to": "compiler",
          "label": "show(null)",
          "note": "With show(String) and show(Integer), null fits both equally.",
          "code": "void show(String s) {}\nvoid show(Integer i) {}\nshow(null);"
        },
        {
          "from": "compiler",
          "to": "err",
          "label": "ambiguous call",
          "kind": "err",
          "note": "Neither is more specific, so the compiler refuses.",
          "vars": {
            "Result": "ambiguous call"
          }
        }
      ]
    }
  ]
};
