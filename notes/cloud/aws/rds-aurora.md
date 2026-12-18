# RDS & Aurora

> **Amazon RDS** runs relational databases (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server) for you: provisioning, patching, backups, failover. **Aurora** is AWS's cloud-native MySQL/PostgreSQL-compatible engine with a shared, self-healing storage layer.

## What AWS manages vs what you manage
| AWS | You |
|---|---|
| Hardware, OS, engine install & patching | Schema, indexes, queries |
| Automated backups, point-in-time restore | Choosing instance size and storage |
| Multi-AZ failover | Connection pooling, retries in the app |
| Monitoring (Performance Insights) | Security groups, IAM, parameter groups |

## Multi-AZ vs read replicas
| | Multi-AZ | Read replica |
|---|---|---|
| Purpose | **High availability** | **Read scaling** |
| Replication | **Synchronous** to standby | **Asynchronous** |
| Readable? | Standby is not (classic) | Yes, own endpoint |
| Failover | Automatic, DNS endpoint flips (~60–120 s) | Manual promote |
| Region | Same region | Same or cross-region |

Your app always connects to the **endpoint DNS name**, never an IP, so failover is transparent apart from a brief reconnect.

## Aurora architecture
```text
          writer instance  ── reader 1 ── reader 2 … (up to 15)
                 \            |            /
        shared cluster volume: 6 copies across 3 AZs, auto-grows to 128 TiB
```
- Writes need 4 of 6 copies, reads 3 of 6: survives losing an AZ.
- Replicas share storage, so lag is typically < 20 ms and failover ~30 s.
- **Cluster endpoint** (writer) and **reader endpoint** (load balanced across readers).
- **Aurora Serverless v2** scales capacity in fine steps; **Global Database** replicates to other regions in < 1 s.

## Backups
- Automated backups + transaction logs → **point-in-time restore** to any second in the retention window (1–35 days).
- Manual snapshots kept until you delete them; can be copied cross-region.
- Restores always create a **new** instance.

## Spring Boot connection
```yaml
spring:
  datasource:
    url: jdbc:postgresql://orders.cluster-abc.ap-south-1.rds.amazonaws.com:5432/orders
    username: app
    password: ${DB_PASSWORD}        # from Secrets Manager
    hikari:
      maximum-pool-size: 20
```
Use **RDS Proxy** to pool connections for Lambda or large fleets, and the AWS JDBC wrapper for faster failover detection.

## Security
- Private subnets only, `db-sg` allows 5432 from `app-sg`.
- Encryption at rest with KMS (choose at creation), TLS in transit.
- Credentials in **Secrets Manager** with automatic rotation, or **IAM database authentication**.

## Real-world view
Production: Aurora PostgreSQL, one writer + two readers across AZs, reads that tolerate slight staleness go to the reader endpoint, PITR enabled, snapshots copied to a second region for disaster recovery.

## Hands-on: create a PostgreSQL RDS database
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

## Interview questions
<details><summary>Is a Multi-AZ standby used for reads?</summary>Not in classic Multi-AZ: it exists only for failover. Use read replicas (or a Multi-AZ DB cluster / Aurora readers) for reads.</details>
<details><summary>Why is Aurora failover faster than RDS?</summary>Replicas already share the same storage volume, so promotion needs no data copy; only the endpoint changes.</details>
<details><summary>RDS vs DynamoDB?</summary>RDS for relational data, joins, transactions and ad-hoc SQL; DynamoDB for key-value access at any scale with predictable single-digit-ms latency.</details>

## Quick recap
- RDS = managed relational DB; Aurora = shared, 6-way replicated storage.
- Multi-AZ for HA (sync), replicas for reads (async).
- Connect by endpoint, keep it private, encrypt, rotate secrets.
