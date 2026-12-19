# Database Migrations (Flyway & Liquibase)

> **Level:** Beginner · Version-control every `CREATE TABLE` and `ALTER TABLE` script in Git so Flyway or Liquibase applies them once, in order, across every environment.

## In one line

Version-control every `CREATE TABLE` and `ALTER TABLE` script in Git so Flyway or Liquibase applies them once, in order, across every environment.

## Real-life analogy

Instead of verbally telling three branch chefs 'add ginger to the soup', you write numbered recipe cards (`V1`, `V2`, `V3`) and tick off each card in a notebook (`flyway_schema_history`) as soon as a kitchen applies it.

## Why it exists

- **Without it:** Developers run ad-hoc `ALTER TABLE` commands manually in prod, forget one column in staging, and nobody can recreate the database from scratch.
- **With it:** Every schema change is reviewed in a PR, tracked in `flyway_schema_history`, and applied automatically when Spring Boot starts.

## How it works

Each numbered step below matches one move in the animation above.

1. **Flyway** → **schema_history** (`check applied`): Sees V1 is applied and V2 is new.
2. **V2__coupon.sql** → **Postgres** (`run V2 SQL`): Adds coupon_code column cleanly.
3. **Flyway** → **schema_history** (`record checksum`): Logs V2 checksum so future restarts skip it.

## Small example

```sql
-- src/main/resources/db/migration/V2__add_coupon_code.sql
ALTER TABLE orders ADD COLUMN coupon_code VARCHAR(32);

-- src/main/resources/db/migration/V3__index_coupon_code.sql
-- Own file: CONCURRENTLY can't run inside a transaction, and Flyway refuses
-- to mix transactional and non-transactional statements in one migration.
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_coupon ON orders (coupon_code);
```

**Expected output:** On startup, Flyway runs `V2` and then `V3` once each, stores its SHA checksum in `flyway_schema_history`, and skips it on future restarts.

## Hands-on: more code and commands

```yaml
# Spring Boot application.yml
spring:
  jpa:
    hibernate:
      ddl-auto: validate   # NEVER use update/create in prod! Let Flyway own DDL.
  flyway:
    enabled: true
```

## Real project use

In our food delivery backend, every feature PR that adds a column ships a `V<num>__desc.sql` Flyway file, tested against real PostgreSQL via Testcontainers before merge.

## Common mistakes

- Editing an already-applied `V1__init.sql` file — Flyway immediately fails startup with a checksum mismatch! Always create a new `V3__fix.sql`.
- Leaving `spring.jpa.hibernate.ddl-auto=update` in production instead of `validate`.
- Mixing huge data backfills (updating 50M rows) inside a single startup migration, timing out pod health probes.

## Interview corner

<details><summary>Why should you NEVER use `hibernate.ddl-auto=update` in production?</summary>
Hibernate guesses schema diffs, never drops/renames columns safely, can lock large tables unexpectedly, and leaves no auditable version history. Use `validate` + Flyway/Liquibase.
</details>

<details><summary>What happens if someone edits an already-deployed Flyway migration file?</summary>
Flyway compares the file's checksum against `flyway_schema_history` and refuses to start, preventing silent schema drift.
</details>

<details><summary>Flyway vs Liquibase — how do you pick?</summary>
Flyway is SQL-first, tiny, and dead simple for 90% of teams. Liquibase adds XML/YAML database-agnostic changesets and built-in rollback blocks for multi-DB enterprise teams.
</details>

## Quick revision

- **Schema as code:** Every DDL change lives in Git as a numbered file (`V1__init.sql`, `V2__add_col.sql`).
- **History table:** Flyway records applied versions and checksums in `flyway_schema_history`.
- **Never edit old scripts:** Always add a new forward migration instead of modifying an applied one.
- **ddl-auto=validate:** Let Flyway own DDL and tell Hibernate only to validate entity mappings.
- **Test with Testcontainers:** Run migrations against a real Postgres container in CI before prod.
