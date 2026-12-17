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

## Interview questions
<details><summary>Is a Multi-AZ standby used for reads?</summary>Not in classic Multi-AZ: it exists only for failover. Use read replicas (or a Multi-AZ DB cluster / Aurora readers) for reads.</details>
<details><summary>Why is Aurora failover faster than RDS?</summary>Replicas already share the same storage volume, so promotion needs no data copy; only the endpoint changes.</details>
<details><summary>RDS vs DynamoDB?</summary>RDS for relational data, joins, transactions and ad-hoc SQL; DynamoDB for key-value access at any scale with predictable single-digit-ms latency.</details>

## Quick recap
- RDS = managed relational DB; Aurora = shared, 6-way replicated storage.
- Multi-AZ for HA (sync), replicas for reads (async).
- Connect by endpoint, keep it private, encrypt, rotate secrets.
