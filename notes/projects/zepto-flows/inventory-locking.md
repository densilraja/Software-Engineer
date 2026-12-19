# Stock Locking Under Concurrency

> How the Zepto clone guarantees that 12 people racing for 5 units produce exactly 5 orders.

## In one line

Lock the inventory rows with `SELECT ... FOR UPDATE` in product-id order, check `total - reserved >= q`, and move stock between total and reserved with four operations: reserve, commit, release, restock.

## The repository method

```java
@Lock(LockModeType.PESSIMISTIC_WRITE)
@QueryHints(@QueryHint(name = "jakarta.persistence.lock.timeout", value = "5000"))
@EntityGraph(attributePaths = "product")
@Query("select i from Inventory i where i.product.id in :productIds order by i.product.id")
List<Inventory> lockByProductIds(@Param("productIds") Collection<Long> productIds);
```

- `PESSIMISTIC_WRITE` becomes `SELECT ... FOR UPDATE` in MySQL: other transactions that want the same rows wait.
- `order by i.product.id`: every transaction locks rows in the same order, so two orders for products {7, 3} and {3, 7} cannot deadlock.
- Lock timeout 5 seconds: a stuck lock fails fast instead of piling up threads.

## The four stock movements

```java
public void reserve(int q) {          // place order
  if (q > getAvailableQuantity()) throw new InsufficientStockException(...);
  reservedQuantity += q;  refreshStatus();
}
public void commit(int q) {           // payment success
  reservedQuantity -= q;  totalQuantity -= q;  refreshStatus();
}
public void release(int q) {          // payment failed, expired, cancelled before payment
  reservedQuantity -= q;  refreshStatus();
}
public void restock(int q) {          // paid order cancelled
  totalQuantity += q;     refreshStatus();
}
```

`refreshStatus()` sets IN_STOCK, LOW_STOCK (available at or below `low_stock_threshold`, default 10) or OUT_OF_STOCK, which drives admin stock alerts.

## Example

| Event | total | reserved | available |
| --- | --- | --- | --- |
| Start | 5 | 0 | 5 |
| A orders 2 | 5 | 2 | 3 |
| B orders 3 | 5 | 5 | 0 |
| C orders 1 | rejected, 422 INSUFFICIENT_STOCK | | |
| A pays | 3 | 3 | 0 |
| B never pays, expires | 3 | 0 | 3 |

## Why not optimistic locking here

Every other entity uses the `@Version` column. For hot stock, optimistic locking makes concurrent buyers fail at random with a retry error, even when stock is available for both. Pessimistic locks make them queue for a few milliseconds and both succeed. ADR 0004 records this.

## The proof: a concurrency integration test

`InventoryConcurrencyIT` starts real MySQL in Testcontainers, sets stock to 5, and fires 12 concurrent checkouts from different users. It asserts exactly 5 orders succeed, 7 get INSUFFICIENT_STOCK, and `reserved_quantity` ends at 5.

```java
CountDownLatch start = new CountDownLatch(1);
ExecutorService pool = Executors.newFixedThreadPool(CUSTOMERS);   // 12
for (int i = 0; i < CUSTOMERS; i++) {
  Long customer = customers.get(i);
  Long address = addresses.get(i);
  results.add(pool.submit(() -> {
    start.await();                       // everyone waits at the gate
    try {
      orderService.placeOrder(customer, new PlaceOrderRequest(address, null), null);
      return true;
    } catch (InsufficientStockException ex) {
      return false;
    }
  }));
}
start.countDown();                       // all 12 go at once
// count successes ...
assertThat(placed).isEqualTo(STOCK);     // 5
assertThat(jdbc.queryForObject("select reserved_quantity from inventory", Integer.class))
    .isEqualTo(STOCK);
assertThat(jdbc.queryForObject("select count(*) from orders", Integer.class)).isEqualTo(STOCK);
```

## Interview corner

<details><summary>What is a deadlock and how did you prevent it?</summary>

Transaction 1 locks product 3 and waits for 7; transaction 2 locks 7 and waits for 3. Neither can continue. MySQL would detect it and kill one. Locking all rows in one query ordered by product id means everyone acquires locks in the same order, so the cycle cannot form.
</details>

<details><summary>How would you handle a flash sale where 50,000 people want 1,000 units?</summary>

Row locks would serialise everyone on one row. I would keep a Redis counter per product and do an atomic `DECRBY` in a Lua script as a gate: only requests that get a unit proceed to the database checkout, the rest fail fast. The database stays the source of truth; Redis just stops the stampede. Queueing orders through Kafka is another option.
</details>

<details><summary>Why `Propagation.MANDATORY` on reserve?</summary>

Locks only live as long as the transaction. If someone called `reserve` without a transaction, the lock would be released right away and the check would be meaningless. MANDATORY makes that mistake throw immediately.
</details>

## Quick revision

- `@Lock(PESSIMISTIC_WRITE)` = `SELECT ... FOR UPDATE`, ordered by product id, 5 s timeout.
- reserve (order), commit (paid), release (failed/expired), restock (paid then cancelled).
- available = total - reserved; status IN_STOCK, LOW_STOCK, OUT_OF_STOCK.
- Proven by a 12-buyers-5-units Testcontainers test.
