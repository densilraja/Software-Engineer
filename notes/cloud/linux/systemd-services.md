# systemd Services

> **Level:** Intermediate · systemd (PID 1) starts, restarts and monitors background daemons on modern Linux.

## In one line

systemd (PID 1) starts, restarts and monitors background daemons on modern Linux.

## Real-life analogy

Think of the Linux shell like a chef's sharp knife: a few short moves get work done faster than clicking through ten menus.

## Why it exists

- **Without it:** Without **systemd Services**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** systemd (PID 1) starts, restarts and monitors background daemons on modern Linux.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **systemd** → **order-service** (`start as appuser`): systemd starts the jar at boot as a non root user.
2. **order-service** (`crash (exit 1)`): An out of memory error at 9 PM kills the process.
3. **systemd** → **order-service** (`restart after 5 s`): Restart=on-failure brings it back; journalctl shows why it died.

## Small example

```ini
# /etc/systemd/system/orders.service
[Unit]
Description=Orders API
After=network.target

[Service]
User=appuser
ExecStart=/usr/bin/java -jar /opt/orders.jar
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
```

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Real project use

When you **SSH into an EC2 server or inspect a Docker container** to debug a failing API, you run this directly.

## Common mistakes

- Skipping the basics of **systemd Services** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **systemd Services** locally.
- Copying a snippet from the internet without checking how **systemd Services** behaves under real production load.

## Interview corner

<details><summary>What is the difference between systemctl start and systemctl enable?</summary>
start launches the service right now. enable configures it to start automatically on boot. Use enable --now to do both.
</details>

<details><summary>Explain systemd Services in simple words.</summary>
systemd (PID 1) starts, restarts and monitors background daemons on modern Linux. Think of it like this: Think of the Linux shell like a chef's sharp knife, a few short moves get work done faster than clicking through ten menus.
</details>

<details><summary>When would you use systemd Services in a real backend project?</summary>
When you SSH into an EC2 server or inspect a Docker container to debug a failing API, you run this directly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** systemd (PID 1) starts, restarts and monitors background daemons on modern Linux.
- systemctl status|start|stop|restart|reload|enable <unit>.
- journalctl -u orders -f --since '10 min ago' to follow logs.
- After editing any .service file, always run `sudo systemctl daemon-reload` before restarting, otherwise systemd keeps the old config.
- **Watch out:** Skipping the basics of systemd Services and jumping straight into advanced tuning before measuring.
