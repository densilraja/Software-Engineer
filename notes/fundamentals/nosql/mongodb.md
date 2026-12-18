# MongoDB & Spring Data

> MongoDB stores JSON-like BSON documents in collections. Embed data accessed together; reference data that grows unboundedly or is shared everywhere.

## Embed vs Reference

- **Embed:** 1-to-1 or bounded 1-to-few (e.g. an order's line items, a user's shipping addresses) → 1 atomic read/write.
- **Reference:** 1-to-millions (e.g. comments on a viral post) or many-to-many → avoids the **16 MB BSON document limit**.

## Runnable example

```javascript
// CRUD & compound index
db.orders.insertOne({ userId: "u1", status: "PAID", total: 120 });
db.orders.createIndex({ userId: 1, createdAt: -1 });

// Aggregation pipeline: total spend per user
db.orders.aggregate([
  { $match: { status: "PAID" } },
  { $group: { _id: "$userId", spent: { $sum: "$total" } } },
  { $sort: { spent: -1 } }
]);
```

## Common pitfalls (watch out)

- **Watch out:** Every MongoDB document has a hard 16 MB limit — never push unbounded arrays (like logs or millions of comments) into a single document.
- **Watch out:** Always check .explain("executionStats") to confirm queries use IXSCAN instead of slow COLLSCAN.

## Interview questions

<details><summary>Does MongoDB support ACID transactions?</summary>
Single-document writes have always been atomic. Since MongoDB 4.0/4.2, multi-document ACID transactions are supported too (including sharded clusters), though they carry extra overhead.
</details>

## Quick recap

- Data that is accessed together should be stored together (embed).
- Compound index ESR rule: Equality → Sort → Range.
- In Spring Boot, extend MongoRepository<Order, String> and annotate @Document.
