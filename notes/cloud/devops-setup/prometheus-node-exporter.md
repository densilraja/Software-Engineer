# Prometheus and Node Exporter

> **Level:** Intermediate · Install Prometheus on a monitor box and Node Exporter on every server you want metrics from.

## In one line

Download the release tarballs, run each as its own system user with a systemd unit, and list the Node Exporter targets in prometheus.yml.

## Real-life analogy

Node Exporter is a meter on each house; Prometheus is the reader who walks past every 15 seconds and writes the numbers down.

## Why it exists

CPU, memory, disk and network graphs for every server, and alerts when they go bad.

## How it works

Node Exporter on each server (port 9100):

```bash
VER=1.X.Y      # check github.com/prometheus/node_exporter/releases
wget https://github.com/prometheus/node_exporter/releases/download/v$VER/node_exporter-$VER.linux-amd64.tar.gz
tar xzf node_exporter-$VER.linux-amd64.tar.gz
sudo mv node_exporter-$VER.linux-amd64/node_exporter /usr/local/bin/
sudo useradd -rs /bin/false node_exporter
```

```ini
# /etc/systemd/system/node_exporter.service
[Unit]
Description=Node Exporter
After=network.target
[Service]
User=node_exporter
ExecStart=/usr/local/bin/node_exporter
[Install]
WantedBy=multi-user.target
```

Prometheus on the monitor box (port 9090):

```bash
PVER=3.X.Y     # github.com/prometheus/prometheus/releases
wget https://github.com/prometheus/prometheus/releases/download/v$PVER/prometheus-$PVER.linux-amd64.tar.gz
tar xzf prometheus-$PVER.linux-amd64.tar.gz && cd prometheus-$PVER.linux-amd64
sudo useradd -rs /bin/false prometheus
sudo mkdir -p /etc/prometheus /var/lib/prometheus
sudo mv prometheus promtool /usr/local/bin/
sudo mv prometheus.yml /etc/prometheus/
sudo chown -R prometheus: /etc/prometheus /var/lib/prometheus
```

```ini
# /etc/systemd/system/prometheus.service, [Service] part
User=prometheus
ExecStart=/usr/local/bin/prometheus --config.file=/etc/prometheus/prometheus.yml --storage.tsdb.path=/var/lib/prometheus
```

## Small example

```yaml
# /etc/prometheus/prometheus.yml
global: { scrape_interval: 15s }
scrape_configs:
  - job_name: prometheus
    static_configs: [{ targets: ["localhost:9090"] }]
  - job_name: nodes
    static_configs: [{ targets: ["10.0.1.11:9100", "10.0.1.12:9100"] }]
```

## Hands-on: more code and commands

```bash
sudo systemctl daemon-reload && sudo systemctl enable --now node_exporter prometheus
curl -s localhost:9100/metrics | head
promtool check config /etc/prometheus/prometheus.yml
curl -X POST localhost:9090/-/reload     # needs --web.enable-lifecycle
```

Open Status, Targets in the UI: every node should be UP.

## Real project use

Security group on 9100 allows only the Prometheus server. On AWS use `ec2_sd_configs` to find instances by tag instead of listing IPs.

## Common mistakes

- 9100 blocked, target shows DOWN with "context deadline exceeded".
- Wrong ownership on /var/lib/prometheus, service fails to start.

## Interview corner

<details><summary>Pull vs push monitoring?</summary>

Prometheus pulls (scrapes) metrics from targets on a schedule, so it knows when a target is down. Short batch jobs that cannot be scraped push to a Pushgateway.
</details>

## Quick revision

- node_exporter on every server :9100, Prometheus :9090.
- Own user + systemd unit each.
- scrape_configs list targets, check Status > Targets.
