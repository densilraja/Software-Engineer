FLOWS["prometheus/recording-rules"] = {
  "title": "Precompute with recording rules; scale out with remote write / Thanos",
  "nodes": [
    {
      "id": "raw",
      "label": "Raw series",
      "sub": "50k per service",
      "icon": "🧵",
      "x": 110,
      "y": 120
    },
    {
      "id": "rule",
      "label": "Recording rule",
      "sub": "every 30s",
      "icon": "🧮",
      "w": 170,
      "x": 380,
      "y": 120
    },
    {
      "id": "agg",
      "label": "service:http_errors:ratio_rate5m",
      "sub": "1 series per service",
      "icon": "📉",
      "w": 260,
      "x": 730,
      "y": 120
    },
    {
      "id": "dash",
      "label": "Dashboards & alerts",
      "sub": "instant",
      "icon": "📊",
      "w": 190,
      "x": 730,
      "y": 280
    },
    {
      "id": "p1",
      "label": "Prometheus A",
      "sub": "cluster 1",
      "icon": "🔥",
      "x": 110,
      "y": 400
    },
    {
      "id": "p2",
      "label": "Prometheus B",
      "sub": "cluster 2",
      "icon": "🔥",
      "x": 380,
      "y": 400
    },
    {
      "id": "lt",
      "label": "Thanos / Mimir",
      "sub": "S3, global view",
      "icon": "🏛️",
      "w": 170,
      "x": 730,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Recording rule",
      "steps": [
        {
          "from": "raw",
          "to": "rule",
          "label": "heavy query",
          "note": "Sum(rate(...)) by service over thousands of series.",
          "vars": {
            "Series_scanned": "12,000"
          }
        },
        {
          "from": "rule",
          "to": "agg",
          "label": "store result as new series",
          "kind": "ok",
          "note": "Computed once per interval, named level:metric:operation.",
          "vars": {
            "Saved_as": "service:checkout_errors:ratio_rate5m"
          }
        },
        {
          "from": "dash",
          "to": "agg",
          "label": "query the cheap series",
          "kind": "ok",
          "note": "Dashboards load instantly; alerts stay consistent.",
          "vars": {
            "Dashboard_load": "0.2s (was 6s)"
          }
        }
      ]
    },
    {
      "name": "Scale out",
      "steps": [
        {
          "from": "p1",
          "to": "lt",
          "label": "remote_write / sidecar upload",
          "note": "Each cluster's Prometheus ships data to long-term storage.",
          "vars": {
            "Cluster": "Mumbai"
          }
        },
        {
          "from": "p2",
          "to": "lt",
          "label": "remote_write",
          "note": "Remote_write",
          "vars": {
            "Cluster": "Bengaluru"
          }
        },
        {
          "from": "dash",
          "to": "lt",
          "label": "global query, 1 year retention",
          "kind": "ok",
          "note": "One view across clusters, deduplicated HA pairs.",
          "vars": {
            "Retention": "1 year, all cities"
          }
        }
      ]
    }
  ]
};
