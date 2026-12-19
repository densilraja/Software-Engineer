# Project 6: Spring Boot with Amazon RDS

> **Level:** Intermediate · Run a Spring Boot app on EC2 and keep its data in a managed MySQL database.

## In one line

Create an RDS MySQL instance in private subnets, allow 3306 only from the app's security group, and point Spring Boot at the RDS endpoint with credentials from Secrets Manager or environment variables.

## Real-life analogy

Instead of keeping the shop's ledger in a drawer (MySQL on the same EC2), you rent a bank locker (RDS) with backups and a guard included.

## Why it exists

RDS handles backups, patching, failover (Multi-AZ) and monitoring, so you do not run MySQL yourself.

## How it works

1. DB subnet group with two private subnets in different AZs.
2. Security group `rds-sg`: inbound 3306 from `app-sg` only.
3. Create database: MySQL 8.x, db.t3.micro (free tier) for labs, no public access, initial DB name `appdb`, store the master password in Secrets Manager.
4. EC2 with Java 21 in `app-sg`, IAM role allowed to read that secret.
5. App config:

```yaml
spring:
  datasource:
    url: jdbc:mysql://${DB_HOST}:3306/appdb
    username: ${DB_USER}
    password: ${DB_PASS}
  jpa:
    hibernate:
      ddl-auto: validate
  flyway:
    enabled: true
```

6. Run: `DB_HOST=<endpoint> DB_USER=admin DB_PASS=... java -jar app.jar`, or a systemd unit with an EnvironmentFile.

## Small example

```bash
mysql -h <endpoint> -u admin -p -e "SHOW DATABASES;"     # from the app EC2 only
curl -s localhost:8080/actuator/health
```

## Hands-on: more code and commands

```bash
aws rds describe-db-instances --query "DBInstances[].{id:DBInstanceIdentifier,ep:Endpoint.Address,status:DBInstanceStatus}"
aws secretsmanager get-secret-value --secret-id <arn> --query SecretString --output text
aws rds create-db-snapshot --db-instance-identifier appdb --db-snapshot-identifier appdb-before-release
```

## Real project use

Multi-AZ for production, automated backups with point in time restore, a read replica for reports, and Flyway migrations run by the app or the pipeline.

## Common mistakes

- Public access on, 3306 open to the world.
- Connection timeouts because the app is not in the allowed security group.
- `ddl-auto: update` in production instead of migrations.

## Interview corner

<details><summary>Why RDS instead of MySQL on EC2?</summary>

Automated backups and point in time restore, Multi-AZ failover, managed patching, monitoring and easy scaling. You trade some control (no OS access) for much less ops work.
</details>

## Quick revision

- Private subnets, SG from app only, no public access.
- Endpoint and secret into Spring datasource.
- Snapshots, Multi-AZ, migrations.
