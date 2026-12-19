FLOWS["lld"] = {
  "title": "LLD in action: a parking lot built with SOLID and patterns",
  "nodes": [
    {
      "id": "client",
      "label": "EntryGate",
      "sub": "client code",
      "icon": "🚗",
      "x": 100,
      "y": 260
    },
    {
      "id": "lot",
      "label": "ParkingLot",
      "sub": "Singleton",
      "icon": "🅿️",
      "x": 330,
      "y": 260
    },
    {
      "id": "strategy",
      "label": "SlotStrategy",
      "sub": "Strategy (nearest)",
      "icon": "🎯",
      "x": 330,
      "y": 80,
      "w": 165
    },
    {
      "id": "floor",
      "label": "ParkingFloor",
      "sub": "has many slots",
      "icon": "🏢",
      "x": 580,
      "y": 80
    },
    {
      "id": "factory",
      "label": "TicketFactory",
      "sub": "Factory",
      "icon": "🏭",
      "x": 580,
      "y": 260
    },
    {
      "id": "ticket",
      "label": "Ticket",
      "sub": "entity",
      "icon": "🎫",
      "x": 820,
      "y": 260
    },
    {
      "id": "pricing",
      "label": "PricingStrategy",
      "sub": "hourly / weekend",
      "icon": "💲",
      "w": 165,
      "x": 330,
      "y": 440
    },
    {
      "id": "payment",
      "label": "PaymentProcessor",
      "sub": "interface (DIP)",
      "icon": "💳",
      "w": 170,
      "x": 580,
      "y": 440
    },
    {
      "id": "display",
      "label": "DisplayBoard",
      "sub": "Observer",
      "icon": "📺",
      "x": 840,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Car enters",
      "steps": [
        {
          "from": "client",
          "to": "lot",
          "label": "park(vehicle)",
          "note": "Client code talks to one entry point.",
          "vars": {
            "Vehicle": "KA-01-1234 (car)"
          }
        },
        {
          "from": "lot",
          "to": "strategy",
          "label": "findSlot(CAR)",
          "note": "Slot selection is behind an interface."
        },
        {
          "from": "strategy",
          "to": "floor",
          "label": "getFreeSlots(CAR)",
          "note": "Each floor owns its slots (composition)."
        },
        {
          "from": "floor",
          "to": "lot",
          "label": "Slot F1-S07",
          "kind": "ok",
          "note": "A free compatible slot is returned and marked occupied (synchronized to avoid two cars getting the same slot).",
          "vars": {
            "Slot": "F1-S07",
            "Free_slots": "41"
          }
        },
        {
          "from": "lot",
          "to": "factory",
          "label": "create(vehicle, slot)",
          "note": "Object creation is centralized: id generation, timestamps and validation live in one place."
        },
        {
          "from": "factory",
          "to": "ticket",
          "label": "new Ticket(T-1001)",
          "note": "Ticket is a plain entity with a single responsibility: it records who parked where and when.",
          "vars": {
            "Ticket": "T-1001 at 10:02"
          }
        },
        {
          "from": "lot",
          "to": "display",
          "label": "slotChanged event",
          "note": "Observer pattern: display boards subscribe to slot changes, so ParkingLot doesn't need to know how many boards exist.",
          "vars": {
            "Board": "41 free"
          }
        },
        {
          "from": "ticket",
          "to": "client",
          "label": "T-1001",
          "kind": "ok",
          "note": "Driver gets the ticket."
        }
      ]
    },
    {
      "name": "Car exits",
      "steps": [
        {
          "from": "client",
          "to": "lot",
          "label": "unpark(T-1001)",
          "note": "Exit gate presents the ticket.",
          "vars": {
            "Exit_at": "13:40"
          }
        },
        {
          "from": "lot",
          "to": "pricing",
          "label": "calculate(ticket)",
          "note": "Pricing is a Strategy too."
        },
        {
          "from": "pricing",
          "to": "lot",
          "label": "₹120",
          "note": "Fee computed from entry time, exit time and vehicle type.",
          "vars": {
            "Fee": "₹120"
          }
        },
        {
          "from": "lot",
          "to": "payment",
          "label": "pay(₹120)",
          "note": "ParkingLot depends on the PaymentProcessor interface, not on UPI or Card classes: Dependency Inversion."
        },
        {
          "from": "payment",
          "to": "lot",
          "label": "SUCCESS",
          "kind": "ok",
          "note": "Payment succeeds.",
          "vars": {
            "Payment": "SUCCESS"
          }
        },
        {
          "from": "lot",
          "to": "floor",
          "label": "free(F1-S07)",
          "note": "Slot is released."
        },
        {
          "from": "lot",
          "to": "display",
          "label": "slotChanged event",
          "note": "Boards update the free count again.",
          "vars": {
            "Board": "42 free"
          }
        }
      ]
    }
  ]
};
