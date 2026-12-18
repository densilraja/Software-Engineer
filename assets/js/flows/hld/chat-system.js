FLOWS["hld/chat-system"] = {
  "title": "A message from A to B, online and offline",
  "nodes": [
    {
      "id": "a",
      "label": "Alice's phone",
      "sub": "WebSocket",
      "icon": "📱",
      "w": 160,
      "x": 100,
      "y": 100
    },
    {
      "id": "g1",
      "label": "Gateway 1",
      "sub": "Alice connected",
      "icon": "🔌",
      "x": 330,
      "y": 100
    },
    {
      "id": "chat",
      "label": "Chat service",
      "sub": "ids, ordering",
      "icon": "💬",
      "w": 160,
      "x": 560,
      "y": 250
    },
    {
      "id": "store",
      "label": "Message store",
      "sub": "Cassandra by convo",
      "icon": "🗄️",
      "w": 180,
      "x": 560,
      "y": 440
    },
    {
      "id": "registry",
      "label": "Session registry",
      "sub": "Redis: user → gw",
      "icon": "📇",
      "w": 180,
      "x": 330,
      "y": 440
    },
    {
      "id": "g7",
      "label": "Gateway 7",
      "sub": "Bob connected",
      "icon": "🔌",
      "x": 830,
      "y": 100
    },
    {
      "id": "b",
      "label": "Bob's phone",
      "sub": "",
      "icon": "📱",
      "x": 830,
      "y": 290
    },
    {
      "id": "push",
      "label": "Push (FCM/APNs)",
      "sub": "offline",
      "icon": "🔔",
      "w": 170,
      "x": 830,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Bob online",
      "steps": [
        {
          "from": "a",
          "to": "g1",
          "label": "send {clientMsgId, \"Hi\"}",
          "note": "Over the existing WebSocket."
        },
        {
          "from": "g1",
          "to": "chat",
          "label": "forward",
          "note": "The chat service assigns a message id and conversation sequence."
        },
        {
          "from": "chat",
          "to": "store",
          "label": "persist",
          "kind": "ok",
          "note": "Stored before delivery: never lose a message."
        },
        {
          "from": "chat",
          "to": "g1",
          "label": "ack: sent ✓",
          "note": "Alice sees one tick."
        },
        {
          "from": "chat",
          "to": "registry",
          "label": "where is Bob?",
          "note": "Lookup user → gateway."
        },
        {
          "from": "chat",
          "to": "g7",
          "label": "route to gateway 7",
          "note": "Gateways talk via internal RPC or pub/sub."
        },
        {
          "from": "g7",
          "to": "b",
          "label": "push over WebSocket",
          "kind": "ok",
          "note": "Bob's app acks → 'delivered' ✓✓ goes back to Alice."
        }
      ]
    },
    {
      "name": "Bob offline",
      "steps": [
        {
          "from": "chat",
          "to": "registry",
          "label": "where is Bob?",
          "note": "No live session."
        },
        {
          "from": "chat",
          "to": "push",
          "label": "notification",
          "kind": "warn",
          "note": "A push notification wakes the device."
        },
        {
          "from": "b",
          "to": "chat",
          "label": "reconnect: since seq 41",
          "note": "On reconnect the app asks for messages after its last seen sequence."
        },
        {
          "from": "store",
          "to": "b",
          "label": "messages 42…",
          "kind": "ok",
          "note": "History syncs; duplicates are ignored by message id."
        }
      ]
    }
  ]
};
