FLOWS["prometheus/exporters"] = {
  "title": "Exporters translate, apps instrument, blackbox probes, batch jobs push",
  "nodes": [
    {
      "id": "pg",
      "label": "PostgreSQL",
      "sub": "pg_stat_*",
      "icon": "🐘",
      "x": 110,
      "y": 80
    },
    {
      "id": "pgx",
      "label": "postgres_exporter",
      "sub": ":9187",
      "icon": "🔌",
      "w": 180,
      "x": 360,
      "y": 80
    },
    {
      "id": "app",
      "label": "Spring app",
      "sub": "Micrometer",
      "icon": "☕",
      "x": 360,
      "y": 220
    },
    {
      "id": "bb",
      "label": "blackbox_exporter",
      "sub": "probe https://shop",
      "icon": "📡",
      "w": 190,
      "x": 360,
      "y": 360
    },
    {
      "id": "job",
      "label": "Nightly backup",
      "sub": "runs 2 min",
      "icon": "🕑",
      "x": 110,
      "y": 460
    },
    {
      "id": "pgw",
      "label": "Pushgateway",
      "icon": "📮",
      "x": 360,
      "y": 470
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "icon": "🔥",
      "x": 760,
      "y": 270
    }
  ],
  "scenarios": [
    {
      "name": "Sources",
      "steps": [
        {
          "from": "pgx",
          "to": "pg",
          "label": "query stats",
          "note": "The exporter reads the DB's internal stats…",
          "vars": {
            "Source": "orders database stats"
          }
        },
        {
          "from": "prom",
          "to": "pgx",
          "label": "scrape",
          "note": "…and exposes them as Prometheus metrics.",
          "vars": {
            "Active_connections": "18"
          }
        },
        {
          "from": "prom",
          "to": "app",
          "label": "scrape /actuator/prometheus",
          "note": "Your own code exposes RED metrics directly.",
          "vars": {
            "Checkouts_per_min": "2,280"
          }
        },
        {
          "from": "prom",
          "to": "bb",
          "label": "/probe?target=https://shop",
          "note": "Blackbox checks from the outside: up, latency, TLS expiry.",
          "vars": {
            "Site_up": "yes, TLS expires in 41 days"
          }
        },
        {
          "from": "job",
          "to": "pgw",
          "label": "push last_success_timestamp",
          "note": "Short jobs push before exiting…",
          "vars": {
            "Backup_finished": "2:14 AM"
          }
        },
        {
          "from": "prom",
          "to": "pgw",
          "label": "scrape",
          "kind": "ok",
          "note": "…and Prometheus scrapes the gateway.",
          "vars": {
            "Last_backup_age": "6h"
          }
        }
      ]
    }
  ]
};
