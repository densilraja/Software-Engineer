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

Follow along with the animation above: each numbered step matches one move in the diagram:

**Write & read**

1. **Spring app** → **Writer** (`INSERT order`): Writes go to the cluster (writer) endpoint.
2. **Writer** → **Cluster volume** (`log records ×6`): Aurora ships only redo log records to storage; a write is durable when 4 of 6 copies acknowledge.
3. **Cluster volume** → **Writer** (`ack (4/6)`): Commit returns to the app.
4. **Spring app** → **Reader 1** (`SELECT via reader endpoint`): Read-heavy queries go to the reader endpoint, which balances across replicas.
5. **Cluster volume** → **Reader 1** (`same storage, lag ~10 ms`): Readers share the volume, so they see data almost immediately.
6. **Cluster volume** → **S3 backups** (`continuous backup`): Backups stream to S3 for point-in-time restore.

**Failover**

7. **Writer** (`AZ-a outage`): The writer instance becomes unreachable.
8. **Reader 1** (`promoted to writer`): Aurora picks a replica by failover priority.
9. **Cluster endpoint** → **Reader 1** (`endpoint now → AZ-b`): The cluster endpoint's DNS record is updated (~30 s).
10. **Spring app** → **Cluster endpoint** (`reconnect & retry`): The pool drops dead connections and reconnects using the same hostname.
11. **Spring app** → **Reader 1** (`writes resume`): No data loss: the storage layer was never affected.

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

**Expected output:** Config is loaded when the service/tool starts, no error means the syntax is valid.

## Hands-on: more code and commands

### Aurora architecture

```text
          writer instance  ── reader 1 ── reader 2 … (up to 15)
                 \            |            /
        shared cluster volume: 6 copies across 3 AZs, auto-grows to 128 TiB
```
- Writes need 4 of 6 copies, reads 3 of 6: survives losing an AZ.
- Replicas share storage, so lag is typically < 20 ms and failover ~30 s.
- **Cluster endpoint** (writer) and **reader endpoint** (load balanced across readers).
- **Aurora Serverless v2** scales capacity in fine steps; **Global Database** replicates to other regions in < 1 s.

### create a PostgreSQL RDS database

**Console steps**
1. RDS → **Subnet groups** → Create `shop-db-subnets` with the **2 private subnets**.
2. RDS → **Create database** → *Standard create* → **PostgreSQL 16**.
3. Templates: *Free tier* (lab) or *Production*. Deployment: **Multi-AZ DB instance** for production.
4. Identifier `orders-db`, master user `postgres`, **Manage master credentials in AWS Secrets Manager**.
5. Instance class `db.t4g.micro` (lab), storage gp3 20 GiB, enable storage autoscaling.
6. Connectivity: VPC `shop`, subnet group `shop-db-subnets`, **Public access: No**, security group `db-sg`.
7. Additional config: initial DB name `orders`, backups 7 days, enable encryption + Performance Insights.
8. Create (~10 min) → copy the **endpoint**.
9. Read replica: Actions → *Create read replica*.

**AWS CLI**
```bash
aws rds create-db-subnet-group --db-subnet-group-name shop-db-subnets \
  --db-subnet-group-description "private" --subnet-ids subnet-priv-a subnet-priv-b

aws rds create-db-instance --db-instance-identifier orders-db \
  --engine postgres --engine-version 16.4 --db-instance-class db.t4g.micro \
  --allocated-storage 20 --storage-type gp3 --db-name orders \
  --master-username postgres --manage-master-user-password \
  --db-subnet-group-name shop-db-subnets --vpc-security-group-ids $DB_SG \
  --multi-az --no-publicly-accessible --backup-retention-period 7 --storage-encrypted

aws rds wait db-instance-available --db-instance-identifier orders-db
aws rds describe-db-instances --db-instance-identifier orders-db --query "DBInstances[0].Endpoint.Address"
aws rds create-db-instance-read-replica --db-instance-identifier orders-db-ro \
  --source-db-instance-identifier orders-db
aws rds create-db-snapshot --db-instance-identifier orders-db --db-snapshot-identifier orders-before-migration
```

**Connect and check**
```bash
psql "host=orders-db.abc123.ap-south-1.rds.amazonaws.com port=5432 dbname=orders user=postgres sslmode=require"
```
```sql
SELECT version();
CREATE USER orders_app WITH PASSWORD '...';
GRANT CONNECT ON DATABASE orders TO orders_app;
```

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
