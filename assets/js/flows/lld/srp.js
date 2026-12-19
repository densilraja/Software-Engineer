FLOWS["lld/srp"] = {
  "title": "One change request hits a god class vs focused classes",
  "nodes": [
    {
      "id": "req",
      "label": "Change request",
      "sub": "new PDF layout",
      "icon": "📨",
      "w": 170,
      "x": 110,
      "y": 250
    },
    {
      "id": "god",
      "label": "Invoice (god class)",
      "sub": "total · save · pdf · email",
      "icon": "🐘",
      "w": 220,
      "x": 430,
      "y": 100
    },
    {
      "id": "tests",
      "label": "All invoice tests",
      "sub": "tax, DB, mail",
      "icon": "🧪",
      "w": 170,
      "x": 800,
      "y": 100
    },
    {
      "id": "pdf",
      "label": "InvoicePdfRenderer",
      "sub": "presentation only",
      "icon": "🖨️",
      "w": 200,
      "x": 430,
      "y": 330
    },
    {
      "id": "domain",
      "label": "Invoice",
      "sub": "totals only",
      "icon": "🧾",
      "x": 800,
      "y": 270
    },
    {
      "id": "mailer",
      "label": "InvoiceMailer",
      "sub": "untouched",
      "icon": "✉️",
      "w": 160,
      "x": 800,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "God class",
      "steps": [
        {
          "from": "req",
          "to": "god",
          "label": "edit toPdf()",
          "note": "The PDF code lives next to tax and DB code."
        },
        {
          "at": "god",
          "label": "shared fields changed",
          "kind": "warn",
          "note": "A helper field used by both PDF and total() is modified."
        },
        {
          "from": "god",
          "to": "tests",
          "label": "re-test everything",
          "kind": "err",
          "note": "A layout tweak breaks the tax calculation.",
          "vars": {
            "Broken": "tax calculation"
          }
        }
      ]
    },
    {
      "name": "SRP",
      "steps": [
        {
          "from": "req",
          "to": "pdf",
          "label": "edit renderer only",
          "kind": "ok",
          "note": "Presentation has its own class.",
          "vars": {
            "Changed": "InvoicePdfRenderer only"
          }
        },
        {
          "from": "pdf",
          "to": "domain",
          "label": "reads total()",
          "note": "The renderer depends on the domain, not the other way round."
        },
        {
          "at": "mailer",
          "label": "no change",
          "kind": "ok",
          "note": "Mailer and repository code are untouched."
        },
        {
          "at": "domain",
          "label": "tax tests unaffected",
          "kind": "ok",
          "note": "Only renderer tests need to change.",
          "vars": {
            "Tax_tests": "still green"
          }
        }
      ]
    }
  ]
};
