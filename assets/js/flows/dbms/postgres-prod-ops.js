FLOWS["dbms/postgres-prod-ops"] = {
  "title": "PgBouncer + pg_stat_statements keeping Postgres fast",
  "nodes": [
    {
      "id": "pods",
      "label": "40 App Pods",
      "sub": "800 Hikari conns",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "pgb",
      "label": "PgBouncer",
      "sub": "tx pooling",
      "icon": "🔀",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "pg",
      "label": "PostgreSQL",
      "sub": "40 real conns",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "vac",
      "label": "Autovacuum",
      "sub": "clears dead rows",
      "icon": "🧹",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Pooled + tuned",
      "steps": [
        {
          "from": "pods",
          "to": "pgb",
          "label": "800 app conns",
          "note": "40 Spring Boot pods open connections to PgBouncer.",
          "vars": {
            "App_Conns": "800",
            "DB_CPU": "22%"
          }
        },
        {
          "from": "pgb",
          "to": "pg",
          "label": "40 DB conns",
          "kind": "ok",
          "note": "PgBouncer hands out real Postgres connections only during active transactions.",
          "vars": {
            "PG_Conns": "40",
            "DB_CPU": "22%"
          }
        },
        {
          "from": "vac",
          "to": "pg",
          "label": "reclaim tuples",
          "kind": "ok",
          "note": "Autovacuum quietly cleans dead rows so indexes stay fast.",
          "vars": {
            "Bloat": "Low"
          }
        }
      ]
    }
  ]
};
