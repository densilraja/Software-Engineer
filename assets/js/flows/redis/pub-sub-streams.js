FLOWS["redis/pub-sub-streams"] = {
  "title": "Pub/Sub forgets; Streams remember and track acks",
  "nodes": [
    {
      "id": "pub",
      "label": "Order service",
      "sub": "publisher",
      "icon": "🛒",
      "w": 160,
      "x": 110,
      "y": 250
    },
    {
      "id": "chan",
      "label": "Channel",
      "sub": "order.created",
      "icon": "📢",
      "x": 400,
      "y": 90
    },
    {
      "id": "s1",
      "label": "Subscriber A",
      "sub": "online",
      "icon": "🟢",
      "x": 700,
      "y": 50,
      "w": 150
    },
    {
      "id": "s2",
      "label": "Subscriber B",
      "sub": "offline",
      "icon": "⚫",
      "x": 900,
      "y": 140,
      "w": 150
    },
    {
      "id": "stream",
      "label": "Stream orders",
      "sub": "XADD log",
      "icon": "📚",
      "w": 160,
      "x": 400,
      "y": 380
    },
    {
      "id": "w1",
      "label": "billing: worker-1",
      "icon": "👷",
      "w": 170,
      "x": 720,
      "y": 300
    },
    {
      "id": "w2",
      "label": "billing: worker-2",
      "icon": "👷",
      "w": 170,
      "x": 720,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Pub/Sub",
      "steps": [
        {
          "from": "pub",
          "to": "chan",
          "label": "PUBLISH order.created",
          "note": "Delivered only to currently connected subscribers."
        },
        {
          "from": "chan",
          "to": "s1",
          "label": "delivered",
          "kind": "ok",
          "note": "Delivered"
        },
        {
          "from": "chan",
          "to": "s2",
          "label": "lost (offline)",
          "kind": "err",
          "note": "No storage, no replay, no ack."
        }
      ]
    },
    {
      "name": "Streams",
      "steps": [
        {
          "from": "pub",
          "to": "stream",
          "label": "XADD orders * id 1001",
          "note": "Message stored with an ID."
        },
        {
          "from": "w1",
          "to": "stream",
          "label": "XREADGROUP billing >",
          "note": "Within a group, each message goes to one consumer."
        },
        {
          "at": "w1",
          "label": "crash before XACK",
          "kind": "err",
          "note": "Message stays in the Pending Entries List."
        },
        {
          "from": "w2",
          "to": "stream",
          "label": "XAUTOCLAIM after 60s",
          "kind": "warn",
          "note": "Another worker claims the stuck message."
        },
        {
          "from": "w2",
          "to": "stream",
          "label": "XACK",
          "kind": "ok",
          "note": "Processed at least once and acknowledged."
        }
      ]
    }
  ]
};
