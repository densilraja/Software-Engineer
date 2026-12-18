# Grafana Commands & API Cheat Sheet

> **Level:** Beginner · Run Grafana, install plugins, automate dashboards and data sources with the HTTP API, and query Loki from the terminal.

## In one line

Run Grafana, install plugins, automate dashboards and data sources with the HTTP API, and query Loki from the terminal.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Grafana Commands & API Cheat Sheet**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Run Grafana, install plugins, automate dashboards and data sources with the HTTP API, and query Loki from the terminal.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Script / CI** → **Grafana API** (`Authorization: Bearer glsa_…`): Service-account token, never an admin password.
2. **Grafana API** → **Data source** (`POST /api/datasources`): Create Prometheus data source.
3. **Grafana API** → **Dashboard** (`POST /api/dashboards/db (overwrite)`): Import dashboard JSON from Git.
4. **Grafana API** → **Annotation** (`POST /api/annotations`): Mark each deploy on all graphs.

## Small example

```bash
docker run -d --name grafana -p 3000:3000 \
  -e GF_SECURITY_ADMIN_PASSWORD=admin \
  -v grafana-data:/var/lib/grafana \
  -v "$PWD/provisioning:/etc/grafana/provisioning" \
  grafana/grafana:11.4.0
open http://localhost:3000          # admin / admin
docker logs -f grafana
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

Every **on-call engineer's war room** keeps Grafana open to watch live checkout health, latency, and error budgets.

## Common mistakes

- Skipping the basics of **Grafana Commands & API Cheat Sheet** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Grafana Commands & API Cheat Sheet** locally.
- Copying a snippet from the internet without checking how **Grafana Commands & API Cheat Sheet** behaves under real production load.

## Interview corner

<details><summary>How would you add a deploy marker on every dashboard?</summary>
From the CI pipeline, POST to /api/annotations with tags (e.g. deploy, service name); dashboards show annotations filtered by those tags.
</details>

<details><summary>Explain Grafana Commands & API Cheat Sheet in simple words.</summary>
Run Grafana, install plugins, automate dashboards and data sources with the HTTP API, and query Loki from the terminal. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

<details><summary>When would you use Grafana Commands & API Cheat Sheet in a real backend project?</summary>
Every on-call engineer's war room keeps Grafana open to watch live checkout health, latency, and error budgets. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Run Grafana, install plugins, automate dashboards and data sources with the HTTP API, and query Loki from the terminal.
- **Watch out:** Skipping the basics of Grafana Commands & API Cheat Sheet and jumping straight into advanced tuning before…
- **In the animation:** starts with `Authorization: Bearer glsa_…` and finishes at `POST /api/annotations`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Grafana Commands & API Cheat Sheet** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
docker exec grafana grafana cli plugins list-remote | head
docker exec grafana grafana cli plugins install grafana-piechart-panel
docker exec grafana grafana cli plugins ls
docker restart grafana
docker exec grafana grafana cli admin reset-admin-password 'N3wPass!'
```

```bash
# Administration → Users and access → Service accounts → add token
export G=http://localhost:3000 TOKEN=glsa_xxx
H="Authorization: Bearer $TOKEN"

curl -s -H "$H" $G/api/health
curl -s -H "$H" $G/api/datasources | jq '.[] | {name, type, url}'
curl -s -H "$H" -H 'Content-Type: application/json' -X POST $G/api/datasources -d '{
  "name":"Prometheus","type":"prometheus","url":"http://prom:9090","access":"proxy","isDefault":true}'

curl -s -H "$H" "$G/api/search?query=orders&type=dash-db" | jq '.[] | {title, uid, url}'
curl -s -H "$H" $G/api/dashboards/uid/orders-svc | jq '.dashboard' > orders.json     # export
jq '{dashboard: ., overwrite: true, folderUid: "services"}' orders.json | \
  curl -s -H "$H" -H 'Content-Type: application/json' -X POST $G/api/dashboards/db -d @-   # import

curl -s -H "$H" -H 'Content-Type: application/json' -X POST $G/api/annotations \
  -d '{"text":"Deployed orders v1.5.0","tags":["deploy","orders"]}'                  # deploy marker
curl -s -H "$H" $G/api/v1/provisioning/alert-rules | jq '.[].title'
curl -s -H "$H" $G/api/folders | jq '.[].title'
```

```bash
export LOKI_ADDR=http://localhost:3100
logcli labels
logcli labels app
logcli query '{app="orders"} |= "ERROR"' --since=1h --limit=50
logcli query 'sum by (app) (rate({namespace="shop"} |= "ERROR" [5m]))' --since=30m
logcli query '{app="orders"}' --tail
```

```bash
terraform init && terraform apply -var grafana_token=$TOKEN   # grafana_folder / grafana_dashboard / grafana_contact_point resources
```
