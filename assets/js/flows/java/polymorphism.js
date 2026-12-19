FLOWS["java/polymorphism"] = {
  "title": "Ravi pays ₹598 at checkout: one call, many payment methods",
  "nodes": [
    {
      "id": "checkout",
      "label": "Checkout",
      "sub": "method.pay(total)",
      "icon": "🛒",
      "w": 170,
      "x": 120,
      "y": 260
    },
    {
      "id": "iface",
      "label": "PaymentMethod",
      "sub": "interface · pay()",
      "icon": "📜",
      "w": 170,
      "x": 380,
      "y": 260
    },
    {
      "id": "jvm",
      "label": "JVM dispatch",
      "sub": "vtable lookup",
      "icon": "🧭",
      "x": 380,
      "y": 90
    },
    {
      "id": "upi",
      "label": "UpiPayment",
      "sub": "pay(): via UPI",
      "icon": "📱",
      "w": 170,
      "x": 720,
      "y": 100
    },
    {
      "id": "card",
      "label": "CardPayment",
      "sub": "pay(): by card",
      "icon": "💳",
      "w": 170,
      "x": 720,
      "y": 260
    },
    {
      "id": "wallet",
      "label": "WalletPayment",
      "sub": "pay(): from wallet",
      "icon": "👛",
      "w": 170,
      "x": 720,
      "y": 420
    },
    {
      "id": "compiler",
      "label": "Compiler",
      "sub": "overload resolution",
      "icon": "⚙️",
      "x": 380,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Compile-time (overloading)",
      "steps": [
        {
          "from": "checkout",
          "to": "compiler",
          "label": "print(42)",
          "note": "With overloading, the choice is made by the compiler from argument types.",
          "code": "void print(int x)    { … }\nvoid print(String s) { … }\nprint(42);  print(\"hi\");"
        },
        {
          "at": "compiler",
          "label": "→ print(int)",
          "kind": "ok",
          "note": "The compiler binds the call to print(int).",
          "vars": {
            "Picked": "print(int)"
          }
        },
        {
          "from": "checkout",
          "to": "compiler",
          "label": "print(\"hi\")",
          "note": "Different argument type…"
        },
        {
          "at": "compiler",
          "label": "→ print(String)",
          "kind": "ok",
          "note": "…a different method, chosen at compile time.",
          "vars": {
            "Picked": "print(String)"
          }
        }
      ]
    },
    {
      "name": "Runtime (overriding)",
      "steps": [
        {
          "from": "checkout",
          "to": "iface",
          "label": "pay(598)",
          "note": "Checkout only knows the interface type.",
          "code": "void complete(PaymentMethod method, double total) {\n    method.pay(total);\n}",
          "vars": {
            "Total": "₹598"
          }
        },
        {
          "from": "iface",
          "to": "jvm",
          "label": "which pay()?",
          "note": "At runtime the JVM checks the ACTUAL object behind the reference."
        },
        {
          "from": "jvm",
          "to": "upi",
          "label": "object is UpiPayment",
          "kind": "ok",
          "note": "Complete(new UpiPayment(), 499) → UPI's pay() runs.",
          "vars": {
            "Paid_by": "UPI"
          }
        },
        {
          "from": "jvm",
          "to": "card",
          "label": "object is CardPayment",
          "kind": "ok",
          "note": "Same line of code, a CardPayment object → card's pay() runs.",
          "vars": {
            "Paid_by": "card"
          }
        },
        {
          "from": "jvm",
          "to": "wallet",
          "label": "object is WalletPayment",
          "kind": "ok",
          "note": "Add a new WalletPayment class and Checkout works with it without any change (Open/Closed principle).",
          "vars": {
            "Paid_by": "wallet (new class)"
          }
        }
      ]
    }
  ]
};
