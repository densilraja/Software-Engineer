FLOWS["microservices/service-discovery"] = {
  "title": "How order-service finds a restaurant-service instance during dinner rush",
  "nodes": [
    {
      "id": "i1",
      "label": "restaurant #1",
      "sub": "10.0.3.11",
      "icon": "🍛",
      "x": 140,
      "y": 100
    },
    {
      "id": "i2",
      "label": "restaurant #2",
      "sub": "10.0.4.27",
      "icon": "🍛",
      "x": 140,
      "y": 260
    },
    {
      "id": "i3",
      "label": "restaurant #3",
      "sub": "new at 7:55 PM",
      "icon": "🍛",
      "x": 140,
      "y": 420
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "Eureka / K8s DNS",
      "icon": "📇",
      "x": 480,
      "y": 260
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "needs a restaurant",
      "icon": "🧾",
      "x": 820,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Register and find",
      "steps": [
        {
          "from": "i1",
          "to": "reg",
          "label": "register + heartbeat",
          "note": "When restaurant-service #1 starts, it tells the registry \"I am restaurant-service at 10.0.3.11:8080\".",
          "vars": {
            "Healthy": "1"
          }
        },
        {
          "from": "i2",
          "to": "reg",
          "label": "register + heartbeat",
          "note": "Instance #2 does the same. Both send a heartbeat every 30 seconds.",
          "vars": {
            "Healthy": "2"
          }
        },
        {
          "from": "order",
          "to": "reg",
          "label": "where is restaurant-service?",
          "note": "Ravi's order needs a restaurant check. order-service only knows the name, not any IP."
        },
        {
          "from": "reg",
          "to": "order",
          "label": "[10.0.3.11, 10.0.4.27]",
          "note": "The registry returns only healthy instances. order-service caches the list."
        },
        {
          "from": "order",
          "to": "i2",
          "label": "POST /accept (round robin)",
          "note": "Client side load balancing picks #2 this time, #1 next time.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Dinner rush changes things",
      "steps": [
        {
          "from": "i3",
          "to": "reg",
          "label": "register",
          "note": "At 7:55 PM traffic doubles and autoscaling starts instance #3.",
          "vars": {
            "Healthy": "3"
          }
        },
        {
          "at": "i1",
          "label": "crash, heartbeats stop",
          "note": "Instance #1 runs out of memory and dies.",
          "kind": "err"
        },
        {
          "at": "reg",
          "label": "remove #1 after 90 s",
          "note": "No heartbeat for 90 seconds, so its entry expires.",
          "vars": {
            "Healthy": "2"
          }
        },
        {
          "from": "reg",
          "to": "order",
          "label": "refreshed list [#2, #3]",
          "note": "order-service gets the new list. Ravi's next order never goes to the dead instance.",
          "kind": "ok"
        }
      ]
    }
  ]
};
