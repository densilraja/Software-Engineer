FLOWS["java/abstraction"] = {
  "title": "Abstraction: callers see the contract, not the implementation",
  "nodes": [
    {
      "id": "service",
      "label": "OrderService",
      "sub": "depends on interface",
      "icon": "🧾",
      "w": 170,
      "x": 120,
      "y": 160
    },
    {
      "id": "iface",
      "label": "NotificationSender",
      "sub": "interface (contract)",
      "icon": "📜",
      "w": 190,
      "x": 420,
      "y": 160
    },
    {
      "id": "email",
      "label": "EmailSender",
      "sub": "implements",
      "icon": "📧",
      "x": 760,
      "y": 70
    },
    {
      "id": "sms",
      "label": "SmsSender",
      "sub": "implements",
      "icon": "💬",
      "x": 760,
      "y": 200
    },
    {
      "id": "fake",
      "label": "FakeSender",
      "sub": "used in tests",
      "icon": "🧪",
      "x": 760,
      "y": 330
    },
    {
      "id": "client",
      "label": "Report job",
      "sub": "calls generate()",
      "icon": "⏰",
      "w": 150,
      "x": 120,
      "y": 420
    },
    {
      "id": "abstract",
      "label": "ReportGenerator",
      "sub": "abstract class · template",
      "icon": "🧱",
      "w": 200,
      "x": 420,
      "y": 420
    },
    {
      "id": "pdf",
      "label": "PdfReport",
      "sub": "fetchData() · render()",
      "icon": "📄",
      "w": 180,
      "x": 760,
      "y": 460
    }
  ],
  "scenarios": [
    {
      "name": "Interface",
      "steps": [
        {
          "from": "service",
          "to": "iface",
          "label": "sender.send(to, msg)",
          "note": "OrderService only knows the interface.",
          "code": "class OrderService {\n  private final NotificationSender sender;\n  OrderService(NotificationSender s) { sender = s; }\n}",
          "vars": {
            "Message": "Order 48213 confirmed"
          }
        },
        {
          "from": "iface",
          "to": "email",
          "label": "prod config",
          "kind": "ok",
          "note": "In production an EmailSender is injected.",
          "vars": {
            "Sent_by": "Email"
          }
        },
        {
          "from": "iface",
          "to": "sms",
          "label": "switch to SMS",
          "kind": "ok",
          "note": "Switching to SMS means injecting a different implementation.",
          "vars": {
            "Sent_by": "SMS"
          }
        },
        {
          "from": "iface",
          "to": "fake",
          "label": "unit test",
          "kind": "ok",
          "note": "Tests inject a fake that just records messages: fast, no network.",
          "vars": {
            "Sent_by": "fake (test)"
          }
        }
      ]
    },
    {
      "name": "Abstract class (template)",
      "steps": [
        {
          "from": "client",
          "to": "abstract",
          "label": "generate(request)",
          "note": "The abstract class owns the algorithm skeleton (final generate()) and shared state like the clock.",
          "code": "public final byte[] generate(ReportRequest r) {\n  var data = fetchData(r);   // abstract\n  var body = render(data);   // abstract\n  return addFooter(body);    // shared\n}"
        },
        {
          "from": "abstract",
          "to": "pdf",
          "label": "fetchData(req)",
          "note": "Steps that vary are abstract; the concrete subclass fills them in.",
          "vars": {
            "Data": "tonight's 312 orders"
          }
        },
        {
          "from": "pdf",
          "to": "abstract",
          "label": "rows",
          "note": "Data comes back to the skeleton."
        },
        {
          "from": "abstract",
          "to": "pdf",
          "label": "render(rows)",
          "note": "Next varying step.",
          "vars": {
            "Pages": "4"
          }
        },
        {
          "at": "abstract",
          "label": "addFooter() shared",
          "note": "Common logic lives once in the abstract class."
        },
        {
          "from": "abstract",
          "to": "client",
          "label": "PDF bytes",
          "kind": "ok",
          "note": "New ReportGenerator() is impossible; you always work with a concrete subclass through the abstract type.",
          "vars": {
            "Output": "daily-sales.pdf"
          }
        }
      ]
    }
  ]
};
