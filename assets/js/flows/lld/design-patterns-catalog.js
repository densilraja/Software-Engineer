FLOWS["lld/design-patterns-catalog"] = {
  "title": "Picking the right GoF pattern family",
  "nodes": [
    {
      "id": "problem",
      "label": "Your design problem",
      "sub": "what hurts?",
      "icon": "🤔",
      "x": 110,
      "y": 260,
      "w": 170
    },
    {
      "id": "create",
      "label": "Creational (5)",
      "sub": "how objects are made",
      "icon": "🏭",
      "x": 450,
      "y": 90,
      "w": 180
    },
    {
      "id": "struct",
      "label": "Structural (7)",
      "sub": "how objects fit together",
      "icon": "🧩",
      "x": 450,
      "y": 260,
      "w": 190
    },
    {
      "id": "behave",
      "label": "Behavioral (11)",
      "sub": "how objects talk",
      "icon": "💬",
      "x": 450,
      "y": 430,
      "w": 190
    },
    {
      "id": "c1",
      "label": "Singleton, Factory Method,",
      "sub": "Abstract Factory, Builder, Prototype",
      "icon": "🔧",
      "x": 800,
      "y": 90,
      "w": 250
    },
    {
      "id": "s1",
      "label": "Adapter, Bridge, Composite,",
      "sub": "Decorator, Facade, Flyweight, Proxy",
      "icon": "🔌",
      "x": 800,
      "y": 260,
      "w": 250
    },
    {
      "id": "b1",
      "label": "Observer, Strategy, Command, State…",
      "sub": "+ Iterator, Mediator, Memento, Visitor…",
      "icon": "📣",
      "x": 800,
      "y": 430,
      "w": 260
    }
  ],
  "scenarios": [
    {
      "name": "Choose a family",
      "steps": [
        {
          "from": "problem",
          "to": "create",
          "label": "\"new\" is messy",
          "note": "If creating objects is complicated, repeated or tied to concrete classes, look at creational patterns."
        },
        {
          "from": "create",
          "to": "c1",
          "label": "5 patterns",
          "kind": "ok",
          "note": "Singleton, Factory Method, Abstract Factory, Builder and Prototype.",
          "vars": {
            "Family": "Creational (5)"
          }
        },
        {
          "from": "problem",
          "to": "struct",
          "label": "classes don't fit",
          "note": "If you need to wrap, combine or simplify existing classes, look at structural patterns."
        },
        {
          "from": "struct",
          "to": "s1",
          "label": "7 patterns",
          "kind": "ok",
          "note": "Adapter, Bridge, Composite, Decorator, Facade, Flyweight and Proxy.",
          "vars": {
            "Family": "Structural (7)"
          }
        },
        {
          "from": "problem",
          "to": "behave",
          "label": "logic is tangled",
          "note": "If the hard part is who does what and who tells whom, look at behavioral patterns."
        },
        {
          "from": "behave",
          "to": "b1",
          "label": "11 patterns",
          "kind": "ok",
          "note": "Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method and Visitor.",
          "vars": {
            "Family": "Behavioral (11)"
          }
        }
      ]
    }
  ]
};
