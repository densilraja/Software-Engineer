FLOWS["hld/chat-system"] = {
  "title": "Alice messages Bob on a WhatsApp style app",
  "nodes": [
    {
      "id": "alice",
      "label": "Alice",
      "sub": "sender",
      "icon": "🙋",
      "x": 90,
      "y": 150
    },
    {
      "id": "gw1",
      "label": "Chat server A",
      "sub": "WebSocket",
      "icon": "🔌",
      "x": 290,
      "y": 150,
      "w": 150
    },
    {
      "id": "chat",
      "label": "Message service",
      "sub": "ids, storage",
      "icon": "💬",
      "x": 520,
      "y": 150,
      "w": 160
    },
    {
      "id": "msgdb",
      "label": "Messages DB",
      "sub": "Cassandra",
      "icon": "🗄️",
      "x": 520,
      "y": 360,
      "w": 150
    },
    {
      "id": "presence",
      "label": "Session store",
      "sub": "Redis: user → server",
      "icon": "🟢",
      "x": 800,
      "y": 60,
      "w": 180
    },
    {
      "id": "gw2",
      "label": "Chat server B",
      "sub": "WebSocket",
      "icon": "🔌",
      "x": 800,
      "y": 230,
      "w": 150
    },
    {
      "id": "bob",
      "label": "Bob",
      "sub": "receiver",
      "icon": "🙆",
      "x": 800,
      "y": 400
    },
    {
      "id": "push",
      "label": "Push service",
      "sub": "FCM / APNs",
      "icon": "🔔",
      "x": 290,
      "y": 400,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Bob is online",
      "steps": [
        {
          "from": "alice",
          "to": "gw1",
          "label": "send \"Dinner at 8?\"",
          "note": "Alice's phone keeps one WebSocket open to chat server A.",
          "vars": {
            "Ticks": "none",
            "Seq": "41"
          }
        },
        {
          "from": "gw1",
          "to": "chat",
          "label": "forward",
          "note": "Server A passes it to the message service."
        },
        {
          "from": "chat",
          "to": "msgdb",
          "label": "store as seq 42",
          "note": "It gets the next number in the conversation and is saved before delivery.",
          "vars": {
            "Seq": "42"
          }
        },
        {
          "from": "chat",
          "to": "alice",
          "label": "one tick",
          "note": "Alice sees one grey tick: the server has it.",
          "vars": {
            "Ticks": "1 (sent)"
          }
        },
        {
          "from": "chat",
          "to": "presence",
          "label": "where is Bob?",
          "note": "The session store says Bob is on chat server B."
        },
        {
          "from": "chat",
          "to": "gw2",
          "label": "route",
          "note": "Routed to server B."
        },
        {
          "from": "gw2",
          "to": "bob",
          "label": "deliver",
          "note": "Bob's phone gets it and acks. Alice sees two ticks.",
          "kind": "ok",
          "vars": {
            "Ticks": "2 (delivered)"
          }
        }
      ]
    },
    {
      "name": "Bob is offline",
      "steps": [
        {
          "from": "alice",
          "to": "gw1",
          "label": "send \"Call me\"",
          "note": "Bob's phone is off.",
          "vars": {
            "Ticks": "none",
            "Seq": "42"
          }
        },
        {
          "from": "gw1",
          "to": "chat",
          "label": "forward",
          "note": "Same path."
        },
        {
          "from": "chat",
          "to": "msgdb",
          "label": "store seq 43",
          "note": "Saved and marked not delivered.",
          "vars": {
            "Seq": "43",
            "Ticks": "1 (sent)"
          }
        },
        {
          "from": "chat",
          "to": "presence",
          "label": "Bob?",
          "note": "No live session."
        },
        {
          "from": "chat",
          "to": "push",
          "label": "notify",
          "note": "A push notification is sent."
        },
        {
          "from": "push",
          "to": "bob",
          "label": "new message",
          "note": "When Bob's phone wakes up it asks for everything after seq 42.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Chat server crashes",
      "steps": [
        {
          "at": "gw2",
          "label": "server B dies",
          "note": "200,000 connections drop at once.",
          "kind": "err"
        },
        {
          "from": "bob",
          "to": "gw1",
          "label": "reconnect",
          "note": "Phones reconnect with random delays to other servers, so no reconnect storm."
        },
        {
          "from": "bob",
          "to": "chat",
          "label": "sync after seq 43",
          "note": "Messages were stored before delivery, so nothing is lost.",
          "kind": "ok"
        }
      ]
    }
  ]
};
