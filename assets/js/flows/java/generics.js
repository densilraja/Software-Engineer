FLOWS["java/generics"] = {
  "title": "Generics: checked by the compiler, erased at runtime",
  "nodes": [
    {
      "id": "src",
      "label": "Source",
      "sub": "List<String> names",
      "icon": "📄",
      "w": 170,
      "x": 110,
      "y": 120
    },
    {
      "id": "compiler",
      "label": "javac",
      "sub": "type checks",
      "icon": "⚙️",
      "x": 380,
      "y": 120
    },
    {
      "id": "error",
      "label": "Compile error",
      "sub": "names.add(42)",
      "icon": "⛔",
      "kind": "bad",
      "w": 160,
      "x": 380,
      "y": 290
    },
    {
      "id": "bytecode",
      "label": "Bytecode",
      "sub": "List (erased) + casts",
      "icon": "📦",
      "w": 190,
      "x": 660,
      "y": 120
    },
    {
      "id": "jvm",
      "label": "JVM at runtime",
      "sub": "sees raw List",
      "icon": "☕",
      "w": 170,
      "x": 880,
      "y": 290
    },
    {
      "id": "producer",
      "label": "List<Integer>",
      "sub": "producer (extends)",
      "icon": "📤",
      "w": 180,
      "x": 110,
      "y": 440
    },
    {
      "id": "sum",
      "label": "sum(List<? extends Number>)",
      "icon": "➕",
      "w": 240,
      "x": 420,
      "y": 440
    },
    {
      "id": "consumer",
      "label": "List<Object>",
      "sub": "consumer (super)",
      "icon": "📥",
      "w": 180,
      "x": 800,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Compile time vs runtime",
      "steps": [
        {
          "from": "src",
          "to": "compiler",
          "label": "names.add(\"Asha\")",
          "note": "The compiler knows names holds Strings.",
          "code": "List<String> names = new ArrayList<>();\nnames.add(\"Asha\");\nString s = names.get(0);  // no cast needed"
        },
        {
          "at": "compiler",
          "label": "String ✓",
          "kind": "ok",
          "note": "Type matches.",
          "vars": {
            "Type_check": "ok"
          }
        },
        {
          "from": "src",
          "to": "compiler",
          "label": "names.add(42)",
          "kind": "warn",
          "note": "Adding an Integer to a List…"
        },
        {
          "from": "compiler",
          "to": "error",
          "label": "incompatible types",
          "kind": "err",
          "note": "…is caught at compile time instead of blowing up later with ClassCastException.",
          "vars": {
            "Result": "compile error"
          }
        },
        {
          "from": "compiler",
          "to": "bytecode",
          "label": "type erasure",
          "note": "After checking, the compiler ERASES type arguments: List becomes plain List and a (String) cast is inserted at get()."
        },
        {
          "from": "bytecode",
          "to": "jvm",
          "label": "List",
          "note": "At runtime List and List are the same class.",
          "vars": {
            "Runtime_type": "List"
          }
        }
      ]
    },
    {
      "name": "PECS wildcards",
      "steps": [
        {
          "from": "producer",
          "to": "sum",
          "label": "pass List<Integer>",
          "note": "Sum() only READS numbers, so it accepts ?",
          "code": "static double sum(List<? extends Number> nums) {\n  double t = 0;\n  for (Number n : nums) t += n.doubleValue();\n  return t;\n}"
        },
        {
          "at": "sum",
          "label": "read as Number ✓",
          "kind": "ok",
          "note": "Producer Extends: you can read Numbers, but you can't add to it (it might be a List).",
          "vars": {
            "Sum": "read ok"
          }
        },
        {
          "from": "sum",
          "to": "consumer",
          "label": "addAll into ? super Integer",
          "note": "A method that WRITES Integers takes List: List, List or List.",
          "code": "static void fill(List<? super Integer> out) { out.add(1); }"
        },
        {
          "at": "consumer",
          "label": "add Integer ✓",
          "kind": "ok",
          "note": "Consumer Super.",
          "vars": {
            "Write": "ok"
          }
        }
      ]
    }
  ]
};
