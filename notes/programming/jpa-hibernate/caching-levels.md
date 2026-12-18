# First-Level, Second-Level & Query Cache

> **Level:** Intermediate · Hibernate caches entities per session for free, and can optionally share them across sessions with a second-level cache.

## In one line

The first-level cache lives inside one transaction; the second-level cache is shared by the whole application and must be turned on per entity.

## Real-life analogy

Your desk drawer versus the office shelf. Papers you used today stay in your drawer until you go home (first level, private, cleared every day). Popular reference books sit on a shared shelf everyone can use (second level), but if someone edits the original in the archive without telling anyone, the shelf copy is out of date.

## Why it exists

- **Without caching:** the same product is read from the database again for every request.
- **With it:** repeated reads inside a transaction are free, and read-mostly data like countries, categories or product details can be served from memory across requests.

## How it works

Each numbered step below matches one move in the animation above.

**Two requests**

1. **Request A** → **1st-level cache** (`find(Product 7)`): Session 1 checks its own 1st-level cache. Empty.
2. **1st-level cache** → **2nd-level cache** (`miss → 2nd level`): If the entity is @Cacheable, Hibernate checks the shared 2nd-level cache next.
3. **2nd-level cache** → **Database** (`miss → SELECT`): Still a miss, so the row is read from the database and put in both caches.
4. **Request A** → **1st-level cache** (`find(Product 7) again`): Same session: answered from the 1st-level cache, no SQL.
5. **Request B** → **1st-level cache** (`find(Product 7)`): A different request has its own empty 1st-level cache.
6. **1st-level cache** → **2nd-level cache** (`2nd-level hit`): The shared cache answers, so the database is skipped.

**Stale data risk**

7. **Database** (`UPDATE by another app`): Another service updates the table directly, bypassing Hibernate.
8. **2nd-level cache** → **Request B** (`old price`): The 2nd-level cache still holds the old value until it expires. Cache only data that rarely changes or that only this app writes.

## Small example

```xml
<dependency>
  <groupId>org.hibernate.orm</groupId>
  <artifactId>hibernate-jcache</artifactId>
</dependency>
<dependency>
  <groupId>org.ehcache</groupId>
  <artifactId>ehcache</artifactId>
  <classifier>jakarta</classifier>
</dependency>
```

```properties
spring.jpa.properties.hibernate.cache.use_second_level_cache=true
spring.jpa.properties.hibernate.cache.region.factory_class=jcache
spring.jpa.properties.hibernate.generate_statistics=true
```

```java
@Entity
@Cacheable
@org.hibernate.annotations.Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
public class Category { @Id Long id; String name; }
```

**Expected output** (two requests reading category 7):

```text
request 1: select ... from category where id=?   (L2C puts: 1)
request 2: no SQL                                 (L2C hits: 1)
```

## Hands-on: more code and commands

### The three caches

| Cache | Scope | On by default | Stores |
|---|---|---|---|
| First level | one session / transaction | yes, always | managed entities |
| Second level | whole SessionFactory | no | entity data by id (and collections if annotated) |
| Query cache | whole SessionFactory | no | ids returned by a query + parameters |

### Concurrency strategies

| Strategy | Use for |
|---|---|
| `READ_ONLY` | data that never changes (countries) |
| `NONSTRICT_READ_WRITE` | rarely updated, small staleness OK |
| `READ_WRITE` | updated sometimes, needs consistency via soft locks |
| `TRANSACTIONAL` | JTA environments |

### Query cache

```java
@QueryHints(@QueryHint(name = "org.hibernate.cacheable", value = "true"))
List<Category> findByActiveTrue();
```

The query cache only stores ids, so the entities themselves must also be in the second-level cache, otherwise each id is loaded with its own query.

## Real project use

A catalogue service caches `Category` and `Brand` with `READ_ONLY` or `READ_WRITE` because they change a few times a day and are read on every page. It does not cache `Order` or `Inventory`, which change constantly and are written by other services. For data shared between many services, teams usually prefer an explicit Redis cache with Spring's `@Cacheable` so expiry and invalidation are visible in code.

## Common mistakes

- Turning on the second-level cache for everything, then serving stale data written by another service or a SQL script.
- Enabling the query cache without caching the entities, which causes N+1 lookups.
- Expecting the first-level cache to help across requests. It is cleared when the transaction ends.
- Running several app instances with a local in-memory L2 cache and no invalidation between them.

## Interview corner

<details><summary>What is the first-level cache?</summary>
The persistence context of a session. It is always on, scoped to one transaction, and guarantees one object per row within it.
</details>

<details><summary>What is the second-level cache and when would you use it?</summary>
An optional cache shared across sessions, enabled per entity with a provider like Ehcache or Infinispan. Use it for read-heavy, rarely changed data that only this application writes.
</details>

<details><summary>How does the query cache work?</summary>
It stores the list of ids for a query and its parameters. The entities are then loaded by id, ideally from the second-level cache. It is invalidated whenever any of the queried tables change.
</details>

<details><summary>Hibernate second-level cache or Spring @Cacheable with Redis?</summary>
The L2 cache is transparent and entity-shaped but hard to see and to invalidate across services. Spring @Cacheable on service methods with Redis is explicit, shared by all instances and can cache DTOs. Many teams prefer the latter for distributed systems.
</details>

## Quick revision

- **First level:** per transaction, always on, free.
- **Second level:** shared, opt-in per entity with `@Cacheable` and a provider.
- **Query cache:** stores ids only; pair it with entity caching.
- **Cache only read-mostly data** that this app owns.
- **Multiple instances** need a distributed cache or invalidation.
