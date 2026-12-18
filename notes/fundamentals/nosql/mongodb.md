# MongoDB & Spring Data

> **Level:** Intermediate · MongoDB stores JSON-like BSON documents in collections.

## In one line

MongoDB stores JSON-like BSON documents in collections.

## Real-life analogy

MongoDB is like a hospital patient folder. One folder holds the patient's details, prescriptions, and lab reports together as one JSON document: no flipping across six tables.

## Why it exists

- **Without it:** Without **MongoDB & Spring Data**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** MongoDB stores JSON-like BSON documents in collections.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **orders** → **$match** (`IXSCAN`): Put $match FIRST so MongoDB uses an index and shrinks the stream early.
2. **$match** → **$group** (`200k paid docs`): Groups matching documents by userId and sums totals.
3. **$group** → **$sort** (`top spenders`): Returns sorted summary documents.

## Small example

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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **modern e-commerce or chat app**, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly.

## Common mistakes

- Every MongoDB document has a hard 16 MB limit: never push unbounded arrays (like logs or millions of comments) into a single document.
- Always check .explain("executionStats") to confirm queries use IXSCAN instead of slow COLLSCAN.
- Skipping the basics of **MongoDB & Spring Data** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Does MongoDB support ACID transactions?</summary>
Single-document writes have always been atomic. Since MongoDB 4.0/4.2, multi-document ACID transactions are supported too (including sharded clusters), though they carry extra overhead.
</details>

<details><summary>Explain MongoDB & Spring Data in simple words.</summary>
MongoDB stores JSON-like BSON documents in collections. Think of it like this: MongoDB is like a hospital patient folder.
</details>

<details><summary>When would you use MongoDB & Spring Data in a real backend project?</summary>
In a modern e-commerce or chat app, this helps store product catalogs, user sessions, or millions of daily activity logs cleanly. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** MongoDB stores JSON-like BSON documents in collections.
- Data that is accessed together should be stored together (embed).
- Compound index ESR rule: Equality → Sort → Range.
- In Spring Boot, extend MongoRepository<Order, String> and annotate @Document.
- **Embed:** 1-to-1 or bounded 1-to-few (e.g. an order's line items, a user's shipping addresses) → 1 atomic read/write.
