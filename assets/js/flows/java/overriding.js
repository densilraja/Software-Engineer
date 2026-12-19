FLOWS["java/overriding"] = {
  "title": "Sending Ravi's OTP: the object decides which send() runs",
  "nodes": [
    {
      "id": "caller",
      "label": "Caller",
      "sub": "Notification n",
      "icon": "⌨️",
      "x": 110,
      "y": 260,
      "w": 150
    },
    {
      "id": "jvm",
      "label": "JVM",
      "sub": "invokevirtual",
      "icon": "🧭",
      "x": 340,
      "y": 260
    },
    {
      "id": "parent",
      "label": "Notification",
      "sub": "send(): Generic",
      "icon": "📣",
      "w": 170,
      "x": 600,
      "y": 80
    },
    {
      "id": "email",
      "label": "EmailNotification",
      "sub": "@Override send()",
      "icon": "📧",
      "w": 185,
      "x": 600,
      "y": 260
    },
    {
      "id": "sms",
      "label": "SmsNotification",
      "sub": "@Override send() + super",
      "icon": "💬",
      "w": 200,
      "x": 600,
      "y": 440
    },
    {
      "id": "out",
      "label": "Console",
      "sub": "output",
      "icon": "🖥️",
      "x": 880,
      "y": 260,
      "w": 140
    },
    {
      "id": "compiler",
      "label": "Compiler",
      "sub": "@Override check",
      "icon": "⚙️",
      "x": 340,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Runtime dispatch",
      "steps": [
        {
          "from": "caller",
          "to": "jvm",
          "label": "n.send(\"OTP\")",
          "note": "The reference type is Notification, but the object is an EmailNotification.",
          "code": "Notification n = new EmailNotification();\nn.send(\"OTP 4821\");"
        },
        {
          "from": "jvm",
          "to": "email",
          "label": "object's class first",
          "note": "At runtime the JVM checks the actual object's class."
        },
        {
          "from": "email",
          "to": "out",
          "label": "Email: OTP 4821",
          "kind": "ok",
          "note": "…so its version runs, not the parent's.",
          "vars": {
            "Printed": "Email: OTP 4821"
          }
        },
        {
          "from": "caller",
          "to": "jvm",
          "label": "n = new SmsNotification()",
          "note": "Same variable, different object.",
          "code": "n = new SmsNotification();\nn.send(\"OTP 4821\");"
        },
        {
          "from": "jvm",
          "to": "sms",
          "label": "SmsNotification.send",
          "note": "Dispatch goes to the SMS override.",
          "vars": {
            "Ran": "SmsNotification.send"
          }
        },
        {
          "from": "sms",
          "to": "parent",
          "label": "super.send(msg)",
          "note": "The override can reuse the parent behaviour with super."
        },
        {
          "from": "parent",
          "to": "out",
          "label": "Generic: OTP 4821",
          "note": "Parent version prints first…"
        },
        {
          "from": "sms",
          "to": "out",
          "label": "SMS: OTP 4821",
          "kind": "ok",
          "note": "…then the child adds its own behaviour.",
          "vars": {
            "Printed": "Generic, then SMS"
          }
        }
      ]
    },
    {
      "name": "Override rules",
      "steps": [
        {
          "from": "email",
          "to": "compiler",
          "label": "protected send()",
          "kind": "err",
          "note": "Reducing visibility from public to protected is rejected: code using the parent type could lose access.",
          "vars": {
            "Result": "rejected"
          }
        },
        {
          "from": "email",
          "to": "compiler",
          "label": "throws Exception",
          "kind": "err",
          "note": "Adding a broader checked exception is rejected."
        },
        {
          "from": "email",
          "to": "compiler",
          "label": "send(Object o)",
          "kind": "warn",
          "note": "Different parameter type = an OVERLOAD, not an override.",
          "code": "@Override\nvoid send(Object o) { … }  // ❌ method does not override",
          "vars": {
            "Result": "overload, not override"
          }
        },
        {
          "from": "email",
          "to": "compiler",
          "label": "Dog adopt()",
          "kind": "ok",
          "note": "Returning a subtype of the parent's return type is allowed (covariant return)."
        }
      ]
    }
  ]
};
