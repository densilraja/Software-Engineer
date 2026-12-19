FLOWS["java/modern-java"] = {
  "title": "Modern Java: sealed types + records + pattern matching, and virtual threads",
  "nodes": [
    {
      "id": "payment",
      "label": "sealed Payment",
      "sub": "permits Upi, Card, Wallet",
      "icon": "🔏",
      "w": 230,
      "x": 160,
      "y": 90
    },
    {
      "id": "switch",
      "label": "switch (p)",
      "sub": "pattern matching",
      "icon": "🔀",
      "w": 170,
      "x": 160,
      "y": 270
    },
    {
      "id": "upi",
      "label": "case Upi(vpa)",
      "sub": "record pattern",
      "icon": "📱",
      "w": 180,
      "x": 470,
      "y": 90
    },
    {
      "id": "card",
      "label": "case Card(last4)",
      "sub": "record pattern",
      "icon": "💳",
      "w": 190,
      "x": 470,
      "y": 200
    },
    {
      "id": "wallet",
      "label": "case Wallet w when …",
      "sub": "guard",
      "icon": "👛",
      "w": 210,
      "x": 470,
      "y": 320
    },
    {
      "id": "compiler",
      "label": "Compiler",
      "sub": "exhaustiveness check",
      "icon": "⚙️",
      "w": 180,
      "x": 160,
      "y": 440
    },
    {
      "id": "tasks",
      "label": "10,000 tasks",
      "sub": "callRemoteApi(i)",
      "icon": "📨",
      "w": 170,
      "x": 760,
      "y": 90
    },
    {
      "id": "vthreads",
      "label": "Virtual threads",
      "sub": "one per task",
      "icon": "🪶",
      "w": 170,
      "x": 760,
      "y": 260
    },
    {
      "id": "carriers",
      "label": "Carrier threads",
      "sub": "≈ CPU cores",
      "icon": "🧠",
      "w": 170,
      "x": 760,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Sealed + records + switch",
      "steps": [
        {
          "at": "payment",
          "label": "closed hierarchy",
          "note": "A sealed interface lists ALL its implementations.",
          "code": "sealed interface Payment permits Upi, Card, Wallet {}\nrecord Upi(String vpa) implements Payment {}\nrecord Card(String last4) implements Payment {}\nrecord Wallet(String id) implements Payment {}"
        },
        {
          "from": "payment",
          "to": "switch",
          "label": "describe(p)",
          "note": "A switch expression matches on the type and deconstructs the record in one step.",
          "code": "return switch (p) {\n  case Upi(String vpa)    -> \"UPI \" + vpa;\n  case Card(String last4) -> \"Card ****\" + last4;\n  case Wallet w when w.id().startsWith(\"PROMO\") -> \"Promo\";\n  case Wallet w           -> \"Wallet \" + w.id();\n};"
        },
        {
          "from": "switch",
          "to": "upi",
          "label": "p is Upi",
          "kind": "ok",
          "note": "Record pattern: vpa is extracted directly; no cast, no getter call.",
          "vars": {
            "Paid_by": "UPI ravi@okbank"
          }
        },
        {
          "from": "switch",
          "to": "card",
          "label": "p is Card",
          "kind": "ok",
          "note": "Each case binds the components it needs.",
          "vars": {
            "Paid_by": "card ending 4821"
          }
        },
        {
          "from": "switch",
          "to": "wallet",
          "label": "p is Wallet + guard",
          "kind": "ok",
          "note": "When adds a condition to a case."
        },
        {
          "from": "switch",
          "to": "compiler",
          "label": "no default needed",
          "kind": "ok",
          "note": "Because Payment is sealed, the compiler knows every case is covered.",
          "vars": {
            "Default_needed": "no"
          }
        }
      ]
    },
    {
      "name": "Virtual threads (21)",
      "steps": [
        {
          "from": "tasks",
          "to": "vthreads",
          "label": "newVirtualThreadPerTaskExecutor()",
          "note": "Create one cheap virtual thread per task: 10,000 is fine (platform threads would need ~10 GB of stacks).",
          "code": "try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {\n  IntStream.range(0, 10_000)\n         .forEach(i -> exec.submit(() -> callRemoteApi(i)));\n}",
          "vars": {
            "Tasks": "10,000 order lookups"
          }
        },
        {
          "from": "vthreads",
          "to": "carriers",
          "label": "mount & run",
          "note": "The JVM mounts virtual threads onto a few carrier (platform) threads.",
          "vars": {
            "Carriers": "8 OS threads"
          }
        },
        {
          "from": "carriers",
          "to": "vthreads",
          "label": "blocking I/O → unmount",
          "kind": "warn",
          "note": "When a virtual thread blocks on I/O, it's unmounted and its carrier immediately runs another one."
        },
        {
          "at": "carriers",
          "label": "high throughput",
          "kind": "ok",
          "note": "Simple blocking code with async-level scalability.",
          "vars": {
            "Throughput": "high, simple code"
          }
        }
      ]
    }
  ]
};
