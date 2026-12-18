FLOWS["dbms/replication"] = {
  "title": "Async replication, a stale read, and failover",
  "nodes": [
    {
      "id": "app",
      "label": "App",
      "sub": "writes + reads",
      "icon": "🖥️",
      "x": 100,
      "y": 250
    },
    {
      "id": "primary",
      "label": "Primary",
      "sub": "accepts writes",
      "icon": "👑",
      "x": 400,
      "y": 120
    },
    {
      "id": "r1",
      "label": "Replica 1",
      "sub": "lag 0.2 s",
      "icon": "📘",
      "x": 700,
      "y": 120
    },
    {
      "id": "r2",
      "label": "Replica 2",
      "sub": "lag 3 s",
      "icon": "📙",
      "x": 700,
      "y": 380
    },
    {
      "id": "orch",
      "label": "Failover manager",
      "sub": "Patroni / RDS",
      "icon": "🛟",
      "w": 180,
      "x": 400,
      "y": 400
    },
    {
      "id": "dns",
      "label": "Writer endpoint",
      "sub": "DNS / VIP",
      "icon": "🔗",
      "w": 160,
      "x": 880,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Lag",
      "steps": [
        {
          "from": "app",
          "to": "primary",
          "label": "UPDATE name = 'Densil R'",
          "note": "Writes always go to the primary."
        },
        {
          "from": "primary",
          "to": "app",
          "label": "COMMIT ok",
          "kind": "ok",
          "note": "Async: the commit doesn't wait for replicas."
        },
        {
          "from": "primary",
          "to": "r1",
          "label": "WAL stream",
          "note": "Changes are shipped continuously."
        },
        {
          "from": "app",
          "to": "r2",
          "label": "SELECT name (read replica)",
          "note": "The profile page reads from a replica."
        },
        {
          "from": "r2",
          "to": "app",
          "label": "old name",
          "kind": "err",
          "note": "Replica 2 is 3 s behind: the user doesn't see their own write."
        },
        {
          "at": "app",
          "label": "route own reads to primary for 5 s",
          "kind": "ok",
          "note": "Read-your-writes fix."
        }
      ]
    },
    {
      "name": "Failover",
      "steps": [
        {
          "at": "primary",
          "label": "crash",
          "kind": "err",
          "note": "The primary disappears."
        },
        {
          "from": "orch",
          "to": "primary",
          "label": "health checks fail",
          "note": "A quorum agrees it's down."
        },
        {
          "from": "orch",
          "to": "r1",
          "label": "promote (least lag)",
          "kind": "warn",
          "note": "Writes not yet replicated (async) may be lost."
        },
        {
          "from": "orch",
          "to": "dns",
          "label": "point writer → replica 1",
          "note": "Clients reconnect to the new primary."
        },
        {
          "from": "r1",
          "to": "r2",
          "label": "replicate from new primary",
          "kind": "ok",
          "note": "The old primary is fenced so it can't return as a second primary (split brain)."
        }
      ]
    }
  ]
};
