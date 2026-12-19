# Grafana

> **Level:** Beginner · Install Grafana OSS from its apt repo and connect it to Prometheus.

## In one line

Add the Grafana apt repo, install `grafana`, start `grafana-server` on port 3000, add Prometheus as a data source and import a Node Exporter dashboard.

## Real-life analogy

Prometheus is the notebook full of numbers; Grafana turns those numbers into a car dashboard you can read at a glance.

## Why it exists

Nobody reads raw metrics. Dashboards and alerts make them useful.

## How it works

```bash
sudo apt install -y apt-transport-https software-properties-common wget
sudo mkdir -p /etc/apt/keyrings
wget -q -O - https://apt.grafana.com/gpg.key | gpg --dearmor | sudo tee /etc/apt/keyrings/grafana.gpg > /dev/null
echo "deb [signed-by=/etc/apt/keyrings/grafana.gpg] https://apt.grafana.com stable main" \
  | sudo tee /etc/apt/sources.list.d/grafana.list
sudo apt update && sudo apt install -y grafana
sudo systemctl enable --now grafana-server
```

1. Open `http://<ip>:3000`, log in as admin / admin, set a new password.
2. Connections, Data sources, Add, Prometheus, URL `http://<prometheus-ip>:9090`, Save and test.
3. Dashboards, New, Import, ID **1860** (Node Exporter Full), choose the Prometheus source.

## Small example

A panel query: `100 - (avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100)` shows CPU used per server.

## Hands-on: more code and commands

```bash
sudo journalctl -u grafana-server -f
sudo grafana-cli plugins install <plugin-id> && sudo systemctl restart grafana-server
sudo nano /etc/grafana/grafana.ini      # domain, root_url, SMTP for alerts
```

## Real project use

Provision data sources and dashboards from files under /etc/grafana/provisioning so a new server comes up ready.

## Common mistakes

- Using `localhost:9090` in the data source when Prometheus is on another server.
- Leaving admin/admin.

## Interview corner

<details><summary>Does Grafana store metrics?</summary>

No. It queries data sources like Prometheus, Loki or CloudWatch on the fly. It only stores dashboards, users and alert rules in its own small database.
</details>

## Quick revision

- Grafana apt repo, grafana-server, port 3000.
- Add Prometheus data source, import dashboard 1860.
- Change the admin password.
