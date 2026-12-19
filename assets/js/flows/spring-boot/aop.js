FLOWS["spring-boot/aop"] = {
  "title": "A @Timed call to build Ravi's bill passing through the AOP proxy",
  "nodes": [
    {
      "id": "caller",
      "label": "Controller",
      "sub": "calls build()",
      "icon": "🌐",
      "x": 100,
      "y": 240
    },
    {
      "id": "proxy",
      "label": "CGLIB proxy",
      "sub": "ReportService$$Spring",
      "icon": "🎭",
      "w": 200,
      "x": 360,
      "y": 240
    },
    {
      "id": "aspect",
      "label": "TimingAspect",
      "sub": "@Around @Timed",
      "icon": "⏱️",
      "w": 180,
      "x": 360,
      "y": 70
    },
    {
      "id": "tx",
      "label": "Tx interceptor",
      "sub": "@Transactional",
      "icon": "🧾",
      "w": 170,
      "x": 360,
      "y": 430
    },
    {
      "id": "target",
      "label": "ReportService",
      "sub": "real build()",
      "icon": "⚙️",
      "w": 170,
      "x": 660,
      "y": 240
    },
    {
      "id": "log",
      "label": "Logs / metrics",
      "sub": "build() took 84 ms",
      "icon": "📊",
      "w": 190,
      "x": 880,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "Around advice",
      "steps": [
        {
          "from": "caller",
          "to": "proxy",
          "label": "build()",
          "note": "The injected reference is the proxy.",
          "vars": {
            "Call": "buildBill(48213)"
          }
        },
        {
          "from": "proxy",
          "to": "aspect",
          "label": "pointcut matches @Timed",
          "note": "The proxy runs the advice chain for this method.",
          "vars": {
            "Matched": "@Timed"
          }
        },
        {
          "at": "aspect",
          "label": "start = nanoTime()",
          "note": "Code before proceed().",
          "vars": {
            "Start": "8:05:00.000"
          }
        },
        {
          "from": "aspect",
          "to": "tx",
          "label": "proceed() → next advice",
          "note": "Advice is chained in @Order; the transaction interceptor is another advice."
        },
        {
          "from": "tx",
          "to": "target",
          "label": "invoke real method",
          "kind": "ok",
          "note": "Business logic runs without knowing about timing.",
          "vars": {
            "Bill": "₹598 + ₹40 delivery"
          }
        },
        {
          "from": "aspect",
          "to": "log",
          "label": "finally: log duration",
          "kind": "ok",
          "note": "Cross-cutting behaviour added in one place.",
          "vars": {
            "Took": "34 ms"
          }
        },
        {
          "from": "proxy",
          "to": "caller",
          "label": "Report",
          "kind": "ok",
          "note": "The return value passes back unchanged."
        }
      ]
    },
    {
      "name": "Not intercepted",
      "steps": [
        {
          "from": "caller",
          "to": "target",
          "label": "helper() calls this.build()",
          "kind": "warn",
          "note": "Internal calls use this, not the proxy.",
          "vars": {
            "Call": "this.buildBill() inside the class"
          }
        },
        {
          "at": "aspect",
          "label": "advice skipped",
          "kind": "err",
          "note": "No timing, no transaction: same rule as @Transactional.",
          "vars": {
            "Timed": "no"
          }
        }
      ]
    }
  ]
};
