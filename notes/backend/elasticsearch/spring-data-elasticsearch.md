# Spring Data Elasticsearch

> **Level:** Intermediate · Map a document class, use an ElasticsearchRepository for simple queries, and keep the index in sync with the database through events.

## In one line

Spring Data Elasticsearch gives you repositories and templates for Elasticsearch, while your database stays the source of truth.

## Real-life analogy

A shop's display window. The stockroom (database) holds the real inventory. The window (search index) shows a copy arranged for customers to browse. Whenever stock changes, someone updates the window, a moment later, from the stockroom's records.

## Why it exists

- **Without it:** you write raw HTTP calls and JSON for every search.
- **With it:** you write a `@Document` class and repository methods, and drop down to `ElasticsearchOperations` with typed queries when you need the full DSL.

## How it works

Each numbered step below matches one move in the animation above.

**Write path**

1. **ProductController** → **ProductService** (`PUT /products/42`): A product is edited.
2. **ProductService** → **PostgreSQL** (`UPDATE product`): Write to the database first.
3. **ProductService** → **Outbox / Kafka** (`ProductChanged(42)`): Publish an event in the same transaction (outbox) so the index update can't be lost.
4. **Outbox / Kafka** → **Indexer** (`consume`): An indexer listens for changes.
5. **Indexer** → **Elasticsearch** (`save(ProductDoc)`): It writes a search-shaped document. The index is updated within about a second (refresh interval).

**Read path**

6. **ProductController** → **Elasticsearch** (`findByTitle("shoe")`): Searches go straight to Elasticsearch; details pages can still read Postgres.

## Small example

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-elasticsearch</artifactId>
</dependency>
```

```yaml
spring.elasticsearch.uris: http://localhost:9200
```

```java
@Document(indexName = "products")
public class ProductDoc {
    @Id private String id;
    @Field(type = FieldType.Text, analyzer = "english") private String title;
    @Field(type = FieldType.Keyword) private String brand;
    @Field(type = FieldType.Double) private double price;
    // constructors, getters
}

public interface ProductSearchRepo extends ElasticsearchRepository<ProductDoc, String> {
    List<ProductDoc> findByTitle(String text);
    Page<ProductDoc> findByBrandAndPriceLessThan(String brand, double max, Pageable p);
}

@Service
class ProductSearch {
    private final ElasticsearchOperations ops;
    ProductSearch(ElasticsearchOperations ops) { this.ops = ops; }

    SearchHits<ProductDoc> search(String text, String brand) {
        NativeQuery q = NativeQuery.builder()
            .withQuery(b -> b.bool(bb -> bb
                .must(m -> m.match(mm -> mm.field("title").query(text)))
                .filter(f -> f.term(t -> t.field("brand").value(brand)))))
            .withAggregation("brands", Aggregation.of(a -> a.terms(t -> t.field("brand"))))
            .withPageable(PageRequest.of(0, 10))
            .build();
        return ops.search(q, ProductDoc.class);
    }
}
```

**Expected output:**

```text
2 hits: [Nike Running Shoes (score 2.1), Nike Revolution Running Shoe (score 1.7)]
```

## Hands-on: more code and commands

### Keep the index in sync

| Approach | Pros | Cons |
|---|---|---|
| Write to DB and ES in the same method | simple | not atomic; ES write can fail after DB commit |
| `@TransactionalEventListener(AFTER_COMMIT)` | only indexes committed data | lost if the app crashes before indexing |
| Outbox table + relay or Kafka | reliable, retryable | more moving parts |
| CDC with Debezium → Kafka → indexer | no app changes, captures every change | infrastructure to run |

```java
@TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
public void on(ProductChanged e) {
    productRepo.findById(e.id()).map(ProductDoc::from).ifPresentOrElse(searchRepo::save, () -> searchRepo.deleteById(e.id().toString()));
}
```

### Full reindex job

```java
try (Stream<Product> all = productRepo.streamAll()) {
    Iterators.partition(all.iterator(), 500).forEachRemaining(batch ->
        searchRepo.saveAll(batch.stream().map(ProductDoc::from).toList()));
}
```

### Test with Testcontainers

```java
@Container @ServiceConnection
static ElasticsearchContainer es = new ElasticsearchContainer("docker.elastic.co/elasticsearch/elasticsearch:8.15.0")
    .withEnv("xpack.security.enabled", "false");
```

## Real project use

A marketplace stores listings in PostgreSQL. Every change writes an outbox row; a relay publishes `ListingChanged` to Kafka; an indexer service with Spring Data Elasticsearch updates the `listings` alias. A nightly job compares counts and triggers a full reindex into a new index if they drift.

## Common mistakes

- Treating the index as the source of truth and losing data when it is rebuilt.
- Letting Spring create the index from annotations in production instead of managing mappings explicitly.
- Indexing inside the database transaction, so a rolled-back order still appears in search.
- Using repository derived methods for complex searches; switch to `NativeQuery` early.

## Interview corner

<details><summary>How do you keep Elasticsearch in sync with your database?</summary>
Treat the database as the source of truth and propagate changes asynchronously: an after-commit event, a transactional outbox, or CDC (Debezium) into Kafka consumed by an indexer, plus periodic full reindexing for repair.
</details>

<details><summary>ElasticsearchRepository vs ElasticsearchOperations?</summary>
Repositories are convenient for CRUD and simple derived queries. ElasticsearchOperations with NativeQuery gives full Query DSL control including bool queries, aggregations, highlighting and search_after.
</details>

<details><summary>What consistency can users expect?</summary>
Eventual consistency: changes appear after the sync delay plus the index refresh interval, usually around a second. Pages that must show the latest data read from the database.
</details>

## Quick revision

- **@Document + @Field** define index and mapping.
- **ElasticsearchRepository** for simple queries; **NativeQuery** for real search.
- **DB is the source of truth;** index is a copy.
- **Sync** after commit, via outbox or CDC.
- **Testcontainers** for integration tests.
