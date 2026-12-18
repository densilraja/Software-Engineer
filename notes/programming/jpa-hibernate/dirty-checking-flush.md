# Dirty Checking & Flush

> **Level:** Intermediate · Hibernate compares managed entities with a snapshot and sends only the changes, at flush time.

## In one line

Change a managed entity and Hibernate writes the UPDATE for you when it flushes, usually right before commit.

## Real-life analogy

A teacher photocopies your answer sheet when the exam starts. At the end, instead of reading every sheet line by line, they compare it with the photocopy and only mark the answers you changed.

## Why it exists

- **Without it:** you would call update for every changed object and could easily forget one.
- **With it:** you write normal Java setters, and all changes are grouped and sent once, in the right order, inside the transaction.

## How it works

Each numbered step below matches one move in the animation above.

**Commit flushes changes**

1. **Service** → **Product entity** (`load price=500`): Loading an entity also stores a snapshot of its loaded values.
2. **Product entity** → **Snapshot** (`copy values`): The snapshot is what Hibernate compares against later.
3. **Service** → **Product entity** (`setPrice(450)`): You only change the field.
4. **Session** → **Snapshot** (`compare at flush`): Before commit (or before a query that needs fresh data) Hibernate compares every managed entity with its snapshot.
5. **Session** → **Database** (`UPDATE price=450`): Only dirty entities get an UPDATE.

**Flush before a query**

6. **Service** → **Session** (`JPQL query`): With FlushMode.AUTO, a query that touches the products table triggers a flush first.
7. **Session** → **Database** (`UPDATE then SELECT`): So the query sees your own pending change.
8. **Service** → **Session** (`readOnly = true`): For read-only transactions Hibernate can skip snapshots and dirty checking, saving memory and CPU.

## Small example

```java
@Transactional
public void applyDiscount(Long id) {
    Product p = productRepo.findById(id).orElseThrow();  // snapshot: price=500
    p.setPrice(450);                                     // dirty
    log.info("about to commit");
}                                                        // flush: UPDATE product set price=450
```

**Expected output:**

```text
select ... from product p1_0 where p1_0.id=?
about to commit
update product set name=?, price=? where id=?
```

## Hands-on: more code and commands

### When does Hibernate flush?

| Trigger | Notes |
|---|---|
| Transaction commit | always |
| Before a JPQL/HQL or native query (FlushMode.AUTO) | only if the query may read affected tables |
| `em.flush()` / `repo.saveAndFlush()` | explicit, e.g. to get a DB error early |
| `FlushMode.COMMIT` | only at commit, fewer flushes |

### Update only changed columns

```java
@Entity
@DynamicUpdate          // UPDATE only the columns that changed (useful for wide tables)
public class Product { ... }
```

### Read-only work

```java
@Transactional(readOnly = true)
public List<ProductDto> list() {   // no snapshots kept, no dirty check at the end
    return productRepo.findAllProjectedBy();
}
```

### Bulk updates skip dirty checking

```java
@Modifying(clearAutomatically = true)
@Query("update Product p set p.price = p.price * 0.9 where p.category = :c")
int discountCategory(String c);   // one SQL statement; managed copies are stale until cleared
```

## Real project use

A pricing job updates thousands of products. Loading each entity and calling setters would dirty-check every one, so the job uses a bulk `@Modifying` query instead, and the service that edits one product at a time keeps using normal dirty checking.

## Common mistakes

- Calling `save()` after every setter on a managed entity. It does nothing useful and makes the code confusing.
- Expecting a database constraint error at the setter line. It only appears at flush, so call `saveAndFlush()` when you need the error right away.
- Running a bulk update and then reading stale managed entities in the same transaction without clearing.
- Accidentally changing an entity in a GET endpoint (for example, sorting a collection in place) and writing that change.

## Interview corner

<details><summary>What is dirty checking?</summary>
At flush, Hibernate compares each managed entity's current state with the snapshot taken when it was loaded and issues UPDATE statements for the ones that changed.
</details>

<details><summary>What is the difference between flush and commit?</summary>
Flush sends pending SQL to the database inside the current transaction. Commit ends the transaction and makes the changes permanent. A flushed change can still be rolled back.
</details>

<details><summary>Why use readOnly = true?</summary>
Hibernate can skip snapshots and dirty checking, which saves memory and CPU, and some drivers route the query to a read replica.
</details>

<details><summary>Do @Modifying bulk queries trigger dirty checking?</summary>
No. They run straight against the database and bypass the persistence context, so already loaded entities can be stale. Use clearAutomatically or clear the context.
</details>

## Quick revision

- **Snapshot:** taken at load. Compared at flush.
- **Flush triggers:** commit, queries touching the tables (AUTO), explicit `flush()`.
- **Flush is not commit:** flushed SQL can still roll back.
- **readOnly = true:** skips dirty checking for reads.
- **Bulk @Modifying queries:** bypass the persistence context, so clear it afterwards.
