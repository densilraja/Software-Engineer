# RDS & Aurora

> **Level:** Beginner · Amazon RDS runs relational databases (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server) for you: provisioning, patching, backups, failover.

## In one line

Amazon RDS runs relational databases (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server) for you: provisioning, patching, backups, failover.

## Real-life analogy

Think of AWS like renting a fully furnished flat with electricity and water instead of buying land and constructing a building.

## Why it exists

- **Without it:** Without **RDS & Aurora**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Amazon RDS runs relational databases (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server) for you: provisioning, patching, backups, failover.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Spring app** → **Writer** (`INSERT order`): Writes go to the cluster (writer) endpoint.
2. **Writer** → **Cluster volume** (`log records ×6`): Aurora ships only redo log records to storage; a write is durable when 4 of 6 copies acknowledge.
3. **Cluster volume** → **Writer** (`ack (4/6)`): Commit returns to the app.
4. **Spring app** → **Reader 1** (`SELECT via reader endpoint`): Read-heavy queries go to the reader endpoint, which balances across replicas.
5. **Cluster volume** → **Reader 1** (`same storage, lag ~10 ms`): Readers share the volume, so they see data almost immediately.
6. **Cluster volume** → **S3 backups** (`continuous backup`): Backups stream to S3 for point-in-time restore.

## Small example

```yaml
spring:
  datasource:
    url: jdbc:postgresql://orders.cluster-abc.ap-south-1.rds.amazonaws.com:5432/orders
    username: app
    password: ${DB_PASSWORD}        # from Secrets Manager
    hikari:
      maximum-pool-size: 20
```

**Expected output:** Config is loaded when the service/tool starts—no error means the syntax is valid.

## Real project use

When deploying a **real startup or enterprise backend** to the cloud, this is one of the core building blocks in your AWS account.

## Common mistakes

- Skipping the basics of **RDS & Aurora** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **RDS & Aurora** locally.
- Copying a snippet from the internet without checking how **RDS & Aurora** behaves under real production load.

## Interview corner

<details><summary>Is a Multi-AZ standby used for reads?</summary>
Not in classic Multi-AZ: it exists only for failover. Use read replicas (or a Multi-AZ DB cluster / Aurora readers) for reads.
</details>

<details><summary>Why is Aurora failover faster than RDS?</summary>
Replicas already share the same storage volume, so promotion needs no data copy; only the endpoint changes.
</details>

<details><summary>RDS vs DynamoDB?</summary>
RDS for relational data, joins, transactions and ad-hoc SQL; DynamoDB for key-value access at any scale with predictable single-digit-ms latency.
</details>

## Quick revision

- **What it is:** Amazon RDS runs relational databases (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server) for you: provisioning, patching, backups, failover.
- RDS = managed relational DB; Aurora = shared, 6-way replicated storage.
- Multi-AZ for HA (sync), replicas for reads (async).
- Connect by endpoint, keep it private, encrypt, rotate secrets.
- Writes need 4 of 6 copies, reads 3 of 6: survives losing an AZ.

<details><summary>Quick comparison table (extra reference)</summary>

| AWS | You |
|---|---|
| Hardware, OS, engine install & patching | Schema, indexes, queries |
| Automated backups, point-in-time restore | Choosing instance size and storage |
| Multi-AZ failover | Connection pooling, retries in the app |
| Monitoring (Performance Insights) | Security groups, IAM, parameter groups |

</details>
