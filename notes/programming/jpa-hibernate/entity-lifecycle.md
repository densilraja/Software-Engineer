# Entity Lifecycle & Persistence Context

> **Level:** Beginner · Every entity is in one of four states, transient, managed, detached or removed, and the state decides whether Hibernate tracks it.

## In one line

An entity is only watched by Hibernate while it is managed inside an open persistence context.

## Real-life analogy

A library book. On your shelf at home it is just a book (transient). Once it is checked into the library system it is tracked: any damage is noted (managed). When you borrow it and take it home, the system no longer sees what you do to it (detached). If it is marked for disposal, it disappears at the next stock-take (removed).

## Why it exists

- **Without it:** you would have to tell the database about every change yourself, and two parts of the code could load two different copies of the same row and overwrite each other.
- **With it:** inside one transaction the same row is always the same object, changes are tracked, and writes are grouped and sent at the right time.

## How it works

Each numbered step below matches one move in the animation above.

**Life of an entity**

1. **Your code** → **Transient** (`new Order()`): A new object knows nothing about Hibernate. It has no id and no row.
2. **Transient** → **Managed** (`em.persist(o)`): persist() makes it managed. The INSERT is queued, not sent yet.
3. **Managed** → **Database** (`flush: INSERT`): At flush or commit the INSERT goes to the database and the id is set.
4. **Managed** (`o.setPrice(399)`): Changes to a managed entity are tracked automatically.
5. **Managed** → **Detached** (`tx ends / em.clear()`): When the persistence context closes, the object is detached. Changes are no longer tracked.
6. **Detached** → **Managed** (`em.merge(o)`): merge() copies a detached object's state onto a managed copy and returns that copy.
7. **Managed** → **Removed** (`em.remove(o)`): remove() marks it for deletion.
8. **Removed** → **Database** (`flush: DELETE`): The DELETE runs at flush.

**Classic mistake**

9. **Detached** (`o.setStatus(PAID)`): Changing a detached object does nothing to the database.
10. **Detached** → **Managed** (`o.getItems()`): Touching a lazy collection on a detached entity throws LazyInitializationException.

## Small example

```java
@Transactional
public Long create() {
    Order o = new Order("book", 499);   // transient: no id, not tracked
    em.persist(o);                       // managed: INSERT queued
    o.setPrice(399);                     // still managed: tracked
    return o.getId();                    // id available after flush (IDENTITY flushes immediately)
}                                        // commit: INSERT (+ UPDATE if needed)

public void later(Order detached) {      // loaded in an earlier transaction
    detached.setPrice(299);              // not tracked, nothing happens
    Order managed = em.merge(detached);  // copy state onto a managed instance
    managed.setPrice(199);               // tracked
}
```

**Expected output:**

```text
insert into orders (name, price) values (?, ?)
update orders set price=? where id=?
```

## Hands-on: more code and commands

### persist vs merge vs save

| Method | Works on | Returns | Notes |
|---|---|---|---|
| `em.persist(e)` | new entity | void | `e` itself becomes managed |
| `em.merge(e)` | detached or new | managed copy | keep using the returned object |
| `repo.save(e)` | either | entity | calls persist if new, merge otherwise |
| `em.detach(e)` / `em.clear()` | managed | void | stop tracking one / all entities |
| `em.refresh(e)` | managed | void | reload state from the database |

### Check the state in a test

```java
@DataJpaTest
class LifecycleTest {
    @Autowired TestEntityManager tem;

    @Test
    void persistMakesManaged() {
        Order o = new Order("pen", 20);
        assertFalse(tem.getEntityManager().contains(o));
        tem.persist(o);
        assertTrue(tem.getEntityManager().contains(o));
        tem.detach(o);
        assertFalse(tem.getEntityManager().contains(o));
    }
}
```

## Real project use

An admin screen loads a product, the user edits it in a form, and a PUT request arrives later with the edited values. That object is detached. The service loads the managed entity by id, copies the allowed fields onto it (or uses merge), and lets dirty checking write the UPDATE.

## Common mistakes

- Changing a detached object and expecting the database to update.
- Calling `merge()` and then continuing to use the old object instead of the returned one.
- Touching a lazy relation after the transaction ended and getting `LazyInitializationException`.
- Keeping one EntityManager open for a long batch job, so the persistence context grows until memory runs out. Flush and clear every few hundred rows.

## Interview corner

<details><summary>What are the four entity states?</summary>
Transient (new, not associated), managed (in a persistence context and tracked), detached (was managed, context closed or cleared) and removed (scheduled for DELETE at flush).
</details>

<details><summary>What is the difference between persist and merge?</summary>
persist makes the given new instance managed and returns nothing. merge copies the state of a detached or new instance onto a managed instance and returns that managed instance; the argument stays detached.
</details>

<details><summary>When does an entity become detached?</summary>
When the transaction-scoped persistence context closes, or when you call detach, clear or close on the EntityManager, or when it is serialised and sent somewhere else.
</details>

<details><summary>How do you keep memory flat in a batch insert of a million rows?</summary>
Persist in chunks, then call flush and clear every N rows (matching hibernate.jdbc.batch_size), so the persistence context does not keep every entity.
</details>

## Quick revision

- **Transient:** a plain new object, unknown to Hibernate.
- **Managed:** tracked, and changes are written at flush.
- **Detached:** was managed, now ignored. Use `merge()` and keep the returned object.
- **Removed:** DELETE runs at flush.
- **Batch jobs:** flush and clear every few hundred rows.
