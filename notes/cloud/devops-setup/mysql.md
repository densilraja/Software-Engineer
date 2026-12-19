# MySQL with Remote Access

> **Level:** Beginner · Install MySQL 8 on Ubuntu and let an app server connect from another machine.

## In one line

Install `mysql-server`, run the secure setup, change `bind-address` so it listens on the network, create a user allowed from the app's host, and open 3306 only to that host.

## Real-life analogy

By default the shop only answers the inside phone line (localhost). You add an outside line (bind-address) and a list of callers it will pick up for (user@host).

## Why it exists

The default install only accepts local connections, so a separate app or Jenkins server cannot reach it.

## How it works

```bash
sudo apt install -y mysql-server
sudo systemctl enable --now mysql
sudo mysql_secure_installation
sudo sed -i 's/^bind-address.*/bind-address = 0.0.0.0/' /etc/mysql/mysql.conf.d/mysqld.cnf
sudo systemctl restart mysql
```

```sql
-- sudo mysql
CREATE DATABASE appdb;
CREATE USER 'app'@'10.0.1.%' IDENTIFIED BY 'Use-A-Strong-Password-1';
GRANT ALL PRIVILEGES ON appdb.* TO 'app'@'10.0.1.%';
FLUSH PRIVILEGES;
```

Labs often do `root@'%'`. That lets root log in from anywhere: fine on a throwaway box, not on anything real. A per app user limited to the app subnet is the safe habit.

## Small example

From the app server: `mysql -h 10.0.2.10 -u app -p appdb`.

## Hands-on: more code and commands

```bash
sudo ss -tlpn | grep 3306            # should show 0.0.0.0:3306
sudo ufw allow from 10.0.1.0/24 to any port 3306
sudo mysql -e "SELECT user, host FROM mysql.user;"
mysqldump -u root -p appdb > appdb.sql
```

Spring Boot: `spring.datasource.url=jdbc:mysql://10.0.2.10:3306/appdb`.

## Real project use

On AWS, prefer RDS. If you self host, keep MySQL in a private subnet and allow 3306 only from the app security group.

## Common mistakes

- Changing bind-address but not restarting.
- User created as 'app'@'localhost' and wondering why remote login fails.
- Security group open to 0.0.0.0/0 on 3306.

## Interview corner

<details><summary>Remote MySQL login fails with "Host is not allowed". Why?</summary>

MySQL users are user plus host. There is no row for that user from your client's IP, so create or alter the user with the right host pattern.
</details>

## Quick revision

- mysql_secure_installation, bind-address 0.0.0.0, restart.
- CREATE USER 'app'@'subnet' and GRANT on one DB.
- Open 3306 only to the app.
