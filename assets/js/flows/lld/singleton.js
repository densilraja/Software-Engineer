FLOWS["lld/singleton"] = {
  "title": "Two threads race to create a lazy singleton",
  "nodes": [
    {
      "id": "t1",
      "label": "Thread 1",
      "sub": "getInstance()",
      "icon": "🧵",
      "x": 110,
      "y": 110
    },
    {
      "id": "t2",
      "label": "Thread 2",
      "sub": "getInstance()",
      "icon": "🧵",
      "x": 110,
      "y": 400
    },
    {
      "id": "check",
      "label": "if (instance == null)",
      "sub": "unsynchronized check",
      "icon": "❓",
      "w": 200,
      "x": 420,
      "y": 250
    },
    {
      "id": "lock",
      "label": "synchronized block",
      "sub": "Registry.class",
      "icon": "🔒",
      "w": 180,
      "x": 420,
      "y": 430
    },
    {
      "id": "inst1",
      "label": "Registry #1",
      "sub": "",
      "icon": "🏛️",
      "x": 780,
      "y": 110
    },
    {
      "id": "inst2",
      "label": "Registry #2",
      "sub": "duplicate!",
      "icon": "🏛️",
      "x": 780,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Broken lazy init",
      "steps": [
        {
          "from": "t1",
          "to": "check",
          "label": "null → create",
          "note": "Thread 1 sees no instance."
        },
        {
          "from": "t2",
          "to": "check",
          "label": "null → create",
          "kind": "warn",
          "note": "Thread 2 checks before Thread 1 assigns."
        },
        {
          "from": "t1",
          "to": "inst1",
          "label": "new Registry()",
          "note": "First instance.",
          "vars": {
            "Instances": "1"
          }
        },
        {
          "from": "t2",
          "to": "inst2",
          "label": "new Registry()",
          "kind": "err",
          "note": "Second instance: the singleton guarantee is broken.",
          "vars": {
            "Instances": "2 (broken)"
          }
        }
      ]
    },
    {
      "name": "Double-checked locking",
      "steps": [
        {
          "from": "t1",
          "to": "check",
          "label": "null",
          "note": "Fast path check without locking."
        },
        {
          "from": "t1",
          "to": "lock",
          "label": "enter lock",
          "note": "Only one thread inside.",
          "vars": {
            "Lock_owner": "Thread 1"
          }
        },
        {
          "from": "t2",
          "to": "lock",
          "label": "waits",
          "kind": "warn",
          "note": "Thread 2 also saw null and now blocks."
        },
        {
          "from": "lock",
          "to": "inst1",
          "label": "check again → null → create",
          "kind": "ok",
          "note": "Volatile ensures the fully constructed object is published.",
          "vars": {
            "Instances": "1"
          }
        },
        {
          "from": "t2",
          "to": "lock",
          "label": "enter: check again → not null",
          "kind": "ok",
          "note": "The second check prevents a duplicate."
        },
        {
          "from": "t2",
          "to": "inst1",
          "label": "same instance",
          "kind": "ok",
          "note": "Later calls take the fast path without locking.",
          "vars": {
            "Instances": "1 (shared)"
          }
        }
      ]
    }
  ]
};
