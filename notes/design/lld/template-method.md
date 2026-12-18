# Template Method

> **Level:** Beginner · Template Method puts the fixed steps of an algorithm in a base class method and lets subclasses fill in only the steps that differ.

## In one line

The base class owns the recipe; subclasses only supply the ingredients that change.

## Real-life analogy

Making tea in any Indian home: boil water, add tea, add milk, add sugar, strain. The steps never change. One house adds ginger, another adds elaichi. The "add flavour" step is the only one that varies.

## Why it exists

- **Without it:** a CSV importer and a JSON importer each copy the same open, validate, save and report code, and a bug fix in one is forgotten in the other.
- **With it:** the shared skeleton is written once and marked `final`; each format overrides only `parse()`.

## How it works

Each numbered step below matches one move in the animation above.

1. **Scheduler** → **DataImporter** (`run()`): The caller starts the algorithm. run() is final, so no subclass can change the order of steps.
2. **DataImporter** → **read()** (`1. read file`): Step one is provided by the subclass (local file, S3, SFTP).
3. **DataImporter** → **parse()** (`2. parse rows`): CsvProductImporter parses comma-separated lines; JsonProductImporter would parse JSON.
4. **DataImporter** → **validate()** (`3. validate`): A hook method: the base class has a default, and subclasses override it only if they need to.
5. **DataImporter** → **save()** (`4. save batch`): Saving is the same for every importer, so it lives in the base class.
6. **DataImporter** → **Scheduler** (`ImportReport`): The skeleton is written once; only the varying steps are duplicated per format.

## Small example

```java
abstract class DataImporter {
    // the template method: fixed order, cannot be overridden
    public final void run(String source) {
        String raw = read(source);
        List<String> rows = parse(raw);
        if (validate(rows)) save(rows);
    }

    protected String read(String source) { return source; }     // default
    protected abstract List<String> parse(String raw);          // must implement
    protected boolean validate(List<String> rows) { return !rows.isEmpty(); }  // hook
    private void save(List<String> rows) { System.out.println("saved " + rows); }
}

class CsvImporter extends DataImporter {
    protected List<String> parse(String raw) { return List.of(raw.split(",")); }
}

class PipeImporter extends DataImporter {
    protected List<String> parse(String raw) { return List.of(raw.split("\\|")); }
}

public class Main {
    public static void main(String[] args) {
        new CsvImporter().run("pen,book,bag");
        new PipeImporter().run("tea|coffee");
    }
}
```

**Expected output:**

```text
saved [pen, book, bag]
saved [tea, coffee]
```

## Hands-on: more code and commands

### Three kinds of steps

| Kind | In the base class | Subclass |
|---|---|---|
| Template method | `final`, defines the order | cannot change it |
| Abstract step | `abstract` | must implement |
| Hook | has a default (often empty or `true`) | may override |

### Template Method in Spring

```java
// JdbcTemplate is a template: it does connection, statement, close, exception translation.
// You only provide the varying step: how to map a row.
List<Product> products = jdbc.query(
    "SELECT id, name, price FROM products WHERE price < ?",
    (rs, rowNum) -> new Product(rs.getLong("id"), rs.getString("name"), rs.getBigDecimal("price")),
    1000);
```

Other examples: `HttpServlet.service()` calls your `doGet()`/`doPost()`; `AbstractRoutingDataSource` calls your `determineCurrentLookupKey()`; JUnit runs `@BeforeEach`, the test, then `@AfterEach`.

### Template Method vs Strategy

Template Method uses **inheritance**: the subclass is fixed at compile time. Strategy uses **composition**: you pass in a different object at runtime. Modern Java often turns template steps into lambdas, as `JdbcTemplate` does with `RowMapper`, which is really a strategy plugged into a template.

```java
// same importer with composition instead of inheritance
class Importer {
    private final Function<String, List<String>> parser;
    Importer(Function<String, List<String>> parser) { this.parser = parser; }
    final void run(String raw) { System.out.println("saved " + parser.apply(raw)); }
}
new Importer(s -> List.of(s.split(","))).run("a,b");
```

## Real project use

Batch jobs that import partner files (CSV from one bank, XML from another), report generators with a fixed header, body and footer, and payment provider integrations that share signing and retry logic but differ in request format.

## Common mistakes

- Not marking the template method `final`, so a subclass reorders or skips steps.
- Too many abstract steps; subclasses become hard to write. Prefer hooks with sensible defaults.
- Deep inheritance trees of importers; if the variations multiply, switch to Strategy.
- Calling overridable methods from a constructor, where subclass fields aren't set yet.

## Interview corner

<details><summary>What is a hook method?</summary>
A step in the template with a default implementation (often empty or returning true) that subclasses may override if they need to, for example validate() or beforeSave().
</details>

<details><summary>Template Method vs Strategy?</summary>
Template Method fixes the algorithm in a base class and varies steps through subclassing (inheritance, compile time). Strategy varies the whole algorithm by injecting a different object (composition, runtime).
</details>

<details><summary>Where does Spring use Template Method?</summary>
JdbcTemplate, RestTemplate, TransactionTemplate, JmsTemplate and KafkaTemplate handle the fixed resource and error-handling steps and call back into your code for the varying part.
</details>

## Quick revision

- **Template method:** `final` method that fixes the order of steps.
- **Abstract steps:** must be implemented by subclasses.
- **Hooks:** optional overrides with defaults.
- **Spring:** JdbcTemplate, RestTemplate, TransactionTemplate.
- **vs Strategy:** inheritance and fixed skeleton vs composition and swappable algorithm.
