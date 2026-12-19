# Multi-Tenancy & Data Isolation

> **Level:** Advanced · Serve hundreds of B2B customer companies from one SaaS app while strictly isolating each tenant's data via Shared DB + Row-Level Security, Schema-per-tenant, or DB-per-tenant.

## In one line

Serve hundreds of B2B customer companies from one SaaS app while strictly isolating each tenant's data via Shared DB + Row-Level Security, Schema-per-tenant, or DB-per-tenant.

## Real-life analogy

**Shared DB + RLS** is an apartment building with locked doors (cheap, easy to manage). **Schema-per-tenant** is separate floors. **DB-per-tenant** is separate private bungalows (maximum isolation, highest cost).

## Why it exists

- **Without it:** One missing `WHERE tenant_id = ?` in a single SQL query leaks Company A's invoices straight onto Company B's screen!
- **With it:** PostgreSQL Row-Level Security (RLS) enforces `tenant_id = current_setting('app.tenant_id')` inside the database engine itself as a fail-safe.

## How it works

Each numbered step below matches one move in the animation above.

1. **Tenant A JWT** → **SaaS API** (`GET /invoices`): JWT carries tenant_id = acme.
2. **SaaS API** → **Postgres RLS** (`SET LOCAL + SELECT`): App sets transaction tenant before running SQL.
3. **Postgres RLS** (`return acme only`): Tenant B rows are invisible even without a manual WHERE clause.

## Small example

```sql
-- PostgreSQL Row-Level Security (fail-safe isolation in the DB engine!)
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON invoices
  USING (tenant_id = current_setting('app.current_tenant')::uuid);
-- App sets per-transaction context right after auth:
SET LOCAL app.current_tenant = '7c9e6679-7425-40de-944b-e07fc1f90ae7';
```

**Expected output:** Even if a developer forgets `WHERE tenant_id = ?`, PostgreSQL returns ONLY rows matching `app.current_tenant`.

## Real project use

Our B2B restaurant SaaS stores 2,000 small chains in one shared Postgres DB with RLS + composite indexes `(tenant_id, id)`, and offers dedicated DB-per-tenant for enterprise accounts.

## Common mistakes

- Connecting as a PostgreSQL `SUPERUSER` or table owner without `FORCE ROW LEVEL SECURITY` — superusers bypass RLS policies!
- Forgetting `SET LOCAL` (transaction-scoped) when using PgBouncer — plain `SET` leaks tenant A's ID onto the next pooled connection!
- Putting `tenant_id` second instead of FIRST in composite indexes `(tenant_id, created_at)`.

## Interview corner

<details><summary>Compare the 3 multi-tenancy DB models.</summary>
1) Shared DB + `tenant_id` (cheapest, easiest migrations, needs RLS + noisy-neighbor rate limits). 2) Schema-per-tenant (medium isolation, migrations slow past ~500 tenants). 3) DB-per-tenant (strongest isolation/compliance, highest cost).
</details>

<details><summary>Why is `SET LOCAL` mandatory with PgBouncer transaction pooling?</summary>
`SET LOCAL` resets automatically at COMMIT/ROLLBACK, preventing Tenant A's session variable from leaking into Tenant B's query on a reused connection.
</details>

<details><summary>How do you solve the 'noisy neighbor' problem in a shared multi-tenant app?</summary>
Enforce per-tenant rate limits, per-tenant queue partitions/fair scheduling, and move giant tenants to a dedicated DB/pool.
</details>

## Quick revision

- **3 models:** Shared DB + `tenant_id` (pool) · Schema-per-tenant (bridge) · DB-per-tenant (silo).
- **Postgres RLS:** Enforces tenant isolation inside the database even if app code misses a `WHERE`.
- **SET LOCAL:** Always scope tenant session variables to the transaction for safe connection pooling.
- **Composite indexes:** Lead with `tenant_id` — e.g. `(tenant_id, created_at DESC)`.
- **Noisy neighbor:** Guard shared infra with per-tenant rate limits and quotas.
