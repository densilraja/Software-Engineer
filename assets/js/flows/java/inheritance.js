FLOWS["java/inheritance"] = {
  "title": "Inheritance: how a Car object finds its methods",
  "nodes": [
    {
      "id": "object",
      "label": "Object",
      "sub": "toString · equals · hashCode",
      "icon": "🌐",
      "w": 210,
      "x": 500,
      "y": 60
    },
    {
      "id": "vehicle",
      "label": "Vehicle",
      "sub": "accelerate() · describe()",
      "icon": "🚙",
      "w": 200,
      "x": 500,
      "y": 200
    },
    {
      "id": "car",
      "label": "Car extends Vehicle",
      "sub": "describe() override · openSunroof()",
      "icon": "🚗",
      "w": 250,
      "x": 330,
      "y": 350
    },
    {
      "id": "bike",
      "label": "Bike extends Vehicle",
      "sub": "describe() override",
      "icon": "🏍️",
      "w": 210,
      "x": 720,
      "y": 350
    },
    {
      "id": "caller",
      "label": "Caller",
      "sub": "Car c = new Car()",
      "icon": "⌨️",
      "x": 110,
      "y": 200,
      "w": 160
    },
    {
      "id": "result",
      "label": "Result",
      "icon": "📤",
      "x": 110,
      "y": 460,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Method lookup",
      "steps": [
        {
          "from": "caller",
          "to": "car",
          "label": "c.accelerate(40)",
          "note": "The JVM looks for accelerate() in the object's actual class first.",
          "code": "Car c = new Car(\"KA-01\", 5);\nc.accelerate(40);"
        },
        {
          "at": "car",
          "label": "not in Car",
          "kind": "warn",
          "note": "Car doesn't declare accelerate()…"
        },
        {
          "from": "car",
          "to": "vehicle",
          "label": "go up to parent",
          "note": "…so lookup continues in the superclass."
        },
        {
          "at": "vehicle",
          "label": "found accelerate()",
          "kind": "ok",
          "note": "Inherited behaviour: Car reuses Vehicle's code without rewriting it.",
          "vars": {
            "Ran": "Vehicle.accelerate"
          }
        },
        {
          "from": "caller",
          "to": "car",
          "label": "c.describe()",
          "note": "Now a method Car overrides."
        },
        {
          "at": "car",
          "label": "found in Car",
          "kind": "ok",
          "note": "The child's version wins: \"Car KA-01 with 5 seats\".",
          "vars": {
            "Ran": "Car.describe"
          }
        },
        {
          "from": "caller",
          "to": "car",
          "label": "c.hashCode()",
          "note": "A method neither Car nor Vehicle declares…"
        },
        {
          "from": "car",
          "to": "vehicle",
          "label": "not here",
          "note": "…isn't in Vehicle either…"
        },
        {
          "from": "vehicle",
          "to": "object",
          "label": "found in Object",
          "kind": "ok",
          "note": "Every class ultimately extends java.lang.Object.",
          "vars": {
            "Ran": "Object.hashCode"
          }
        },
        {
          "from": "object",
          "to": "result",
          "label": "returns",
          "kind": "ok",
          "note": "The chain is Car → Vehicle → Object."
        }
      ]
    },
    {
      "name": "Construction chain",
      "steps": [
        {
          "from": "caller",
          "to": "car",
          "label": "new Car(\"KA-01\", 5)",
          "note": "Constructing a Car…",
          "code": "public Car(String n, int seats) {\n    super(n);          // must be first\n    this.seats = seats;\n}"
        },
        {
          "from": "car",
          "to": "vehicle",
          "label": "super(number)",
          "note": "…first constructs the Vehicle part…"
        },
        {
          "from": "vehicle",
          "to": "object",
          "label": "super()",
          "note": "…which first constructs the Object part."
        },
        {
          "from": "object",
          "to": "vehicle",
          "label": "done",
          "kind": "ok",
          "note": "Then Vehicle's constructor body sets number."
        },
        {
          "from": "vehicle",
          "to": "car",
          "label": "done",
          "kind": "ok",
          "note": "Then Car's body sets seats.",
          "vars": {
            "Car": "KA-01, 5 seats"
          }
        }
      ]
    },
    {
      "name": "Hierarchical + upcast",
      "steps": [
        {
          "from": "caller",
          "to": "vehicle",
          "label": "Vehicle v = new Bike()",
          "note": "A parent reference can hold any child object (upcasting).",
          "code": "List<Vehicle> fleet = List.of(new Car(…), new Bike(…));"
        },
        {
          "from": "vehicle",
          "to": "bike",
          "label": "v.describe()",
          "note": "The call is dispatched to the actual object's class: Bike."
        },
        {
          "from": "bike",
          "to": "result",
          "label": "\"Bike KA-09\"",
          "kind": "ok",
          "note": "Same call, different behaviour per subclass.",
          "vars": {
            "Printed": "Bike KA-09"
          }
        },
        {
          "from": "caller",
          "to": "car",
          "label": "v.openSunroof()",
          "kind": "err",
          "note": "Compile error: the reference type Vehicle has no openSunroof().",
          "vars": {
            "Result": "compile error"
          }
        }
      ]
    }
  ]
};
