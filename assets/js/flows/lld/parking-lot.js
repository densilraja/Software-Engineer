FLOWS["lld/parking-lot"] = {
  "title": "Parking a car and paying on exit",
  "nodes": [
    {
      "id": "car",
      "label": "Car KA-01-1234",
      "sub": "vehicle",
      "icon": "🚗",
      "x": 100,
      "y": 250
    },
    {
      "id": "entry",
      "label": "Entry gate",
      "sub": "issues ticket",
      "icon": "🚧",
      "x": 300,
      "y": 250,
      "w": 150
    },
    {
      "id": "lot",
      "label": "ParkingLot",
      "sub": "singleton",
      "icon": "🅿️",
      "x": 530,
      "y": 120,
      "w": 150
    },
    {
      "id": "strategy",
      "label": "SpotStrategy",
      "sub": "nearest first",
      "icon": "🎯",
      "x": 800,
      "y": 120,
      "w": 160
    },
    {
      "id": "spot",
      "label": "Spot F1-C07",
      "sub": "COMPACT",
      "icon": "🔲",
      "x": 800,
      "y": 330,
      "w": 150
    },
    {
      "id": "exit",
      "label": "Exit gate",
      "sub": "fee + payment",
      "icon": "💳",
      "x": 530,
      "y": 420,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Park and leave",
      "steps": [
        {
          "from": "car",
          "to": "entry",
          "label": "arrive",
          "note": "A car arrives at the entry gate.",
          "vars": {
            "Car": "KA-01-1234"
          }
        },
        {
          "from": "entry",
          "to": "lot",
          "label": "findSpot(CAR)",
          "note": "The gate asks the lot for a free spot that fits the vehicle type."
        },
        {
          "from": "lot",
          "to": "strategy",
          "label": "pick spot",
          "note": "A strategy decides which spot: nearest to the gate, or fill lower floors first."
        },
        {
          "from": "strategy",
          "to": "spot",
          "label": "F1-C07",
          "kind": "ok",
          "note": "The spot is marked occupied atomically so two gates can't give it to two cars.",
          "vars": {
            "Spot": "F1-C07"
          }
        },
        {
          "from": "entry",
          "to": "car",
          "label": "ticket T-981, 10:02",
          "kind": "ok",
          "note": "A ticket records spot and entry time.",
          "vars": {
            "Ticket": "T-981 at 10:02"
          }
        },
        {
          "from": "car",
          "to": "exit",
          "label": "leave at 13:40",
          "note": "At the exit the ticket is scanned.",
          "vars": {
            "Exit": "13:40"
          }
        },
        {
          "from": "exit",
          "to": "spot",
          "label": "free spot, ₹80",
          "kind": "ok",
          "note": "A pricing strategy computes the fee (4 started hours × ₹20), payment is taken and the spot is freed.",
          "vars": {
            "Fee": "₹80 (4 h x ₹20)"
          }
        }
      ]
    },
    {
      "name": "Lot full",
      "steps": [
        {
          "from": "entry",
          "to": "lot",
          "label": "findSpot(TRUCK)",
          "note": "A truck arrives."
        },
        {
          "from": "lot",
          "to": "strategy",
          "label": "no LARGE spot",
          "kind": "err",
          "note": "No large spot is free. The gate shows FULL for trucks while cars can still enter.",
          "vars": {
            "Truck": "FULL"
          }
        }
      ]
    }
  ]
};
