FLOWS["hld/chat-system"] = {
  "title": "Sending a WhatsApp-style message, online and offline",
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
          "label": "send(m, to Bob)",
          "note": "Alice's phone keeps one WebSocket open to a chat server. The message carries a client id for de-duplication."
        },
        {
          "from": "gw1",
          "to": "chat",
          "label": "forward",
          "note": "The chat server hands the message to the message service."
        },
        {
          "from": "chat",
          "to": "msgdb",
          "label": "append (conv, seq)",
          "kind": "ok",
          "note": "The message gets a per-conversation sequence number and is stored before anything else happens."
        },
        {
          "from": "chat",
          "to": "alice",
          "label": "✓ sent",
          "kind": "ok",
          "note": "Alice sees one tick once the server has stored it."
        },
        {
          "from": "chat",
          "to": "presence",
          "label": "where is Bob?",
          "note": "The session store says Bob is connected to chat server B."
        },
        {
          "from": "chat",
          "to": "gw2",
          "label": "route",
          "note": "The message is routed to server B (through a pub/sub channel or direct RPC)."
        },
        {
          "from": "gw2",
          "to": "bob",
          "label": "deliver",
          "kind": "ok",
          "note": "Bob's phone receives it and sends back a delivery ack, which becomes Alice's double tick."
        }
      ]
    },
    {
      "name": "Bob is offline",
      "steps": [
        {
          "from": "alice",
          "to": "gw1",
          "label": "send",
          "note": "Alice sends while Bob's phone is off."
        },
        {
          "from": "gw1",
          "to": "chat",
          "label": "forward",
          "note": "Same path as before."
        },
        {
          "from": "chat",
          "to": "msgdb",
          "label": "store",
          "kind": "ok",
          "note": "The message is stored and marked undelivered for Bob."
        },
        {
          "from": "chat",
          "to": "presence",
          "label": "Bob?",
          "kind": "warn",
          "note": "No live session for Bob."
        },
        {
          "from": "chat",
          "to": "push",
          "label": "notify",
          "note": "A push notification wakes Bob's phone."
        },
        {
          "from": "push",
          "to": "bob",
          "label": "🔔 new message",
          "note": "When Bob reconnects, his phone asks for everything after its last seen sequence number and acks it."
        }
      ]
    },
    {
      "name": "Chat server crashes",
      "steps": [
        {
          "at": "gw2",
          "label": "server B dies",
          "kind": "err",
          "note": "Every WebSocket on server B drops at once."
        },
        {
          "from": "bob",
          "to": "gw1",
          "label": "reconnect",
          "kind": "warn",
          "note": "Clients reconnect with jittered backoff to another server, and the session store is updated."
        },
        {
          "from": "bob",
          "to": "chat",
          "label": "sync after seq 41",
          "kind": "ok",
          "note": "Because messages were stored before delivery, nothing is lost. Bob simply syncs the gap."
        }
      ]
    }
  ]
};
