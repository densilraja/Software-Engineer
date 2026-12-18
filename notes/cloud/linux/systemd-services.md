# systemd Services

> systemd (PID 1) starts, restarts and monitors background daemons on modern Linux. Manage units with systemctl and read their logs with journalctl.

## Runnable example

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

## Common pitfalls (watch out)

- **Watch out:** After editing any .service file, always run `sudo systemctl daemon-reload` before restarting, otherwise systemd keeps the old config.

## Interview questions

<details><summary>What is the difference between `systemctl start` and `systemctl enable`?</summary>
`start` launches the service right now. `enable` configures it to start automatically on boot. Use `enable --now` to do both.
</details>

## Quick recap

- systemctl status|start|stop|restart|reload|enable <unit>.
- journalctl -u orders -f --since '10 min ago' to follow logs.
