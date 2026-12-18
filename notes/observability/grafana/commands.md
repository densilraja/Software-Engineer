# Grafana Commands & API Cheat Sheet

> Run Grafana, install plugins, automate dashboards and data sources with the HTTP API, and query Loki from the terminal.

## Run locally (with Prometheus)
```bash
docker run -d --name grafana -p 3000:3000 \
  -e GF_SECURITY_ADMIN_PASSWORD=admin \
  -v grafana-data:/var/lib/grafana \
  -v "$PWD/provisioning:/etc/grafana/provisioning" \
  grafana/grafana:11.4.0
open http://localhost:3000          # admin / admin
docker logs -f grafana
```

## Plugins & admin (grafana cli)
```bash
docker exec grafana grafana cli plugins list-remote | head
docker exec grafana grafana cli plugins install grafana-piechart-panel
docker exec grafana grafana cli plugins ls
docker restart grafana
docker exec grafana grafana cli admin reset-admin-password 'N3wPass!'
```

## HTTP API (service account token)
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

## Loki from the terminal (logcli)
```bash
export LOKI_ADDR=http://localhost:3100
logcli labels
logcli labels app
logcli query '{app="orders"} |= "ERROR"' --since=1h --limit=50
logcli query 'sum by (app) (rate({namespace="shop"} |= "ERROR" [5m]))' --since=30m
logcli query '{app="orders"}' --tail
```

## Terraform provider quick start
```bash
terraform init && terraform apply -var grafana_token=$TOKEN   # grafana_folder / grafana_dashboard / grafana_contact_point resources
```

## Interview questions
<details><summary>How would you add a deploy marker on every dashboard?</summary>From the CI pipeline, POST to /api/annotations with tags (e.g. deploy, service name); dashboards show annotations filtered by those tags.</details>

## Quick recap
docker run grafana, grafana cli for plugins/admin, /api/datasources /api/dashboards /api/annotations with a service-account token, logcli for Loki.
