# Builder

> **Level:** Beginner · Builder constructs a complex object step by step with readable, named calls, and produces an immutable result.

## In one line

Builder constructs a complex object step by step with readable, named calls, and produces an immutable result.

## Real-life analogy

Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.

## Why it exists

- **Without it:** Without **Builder**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Builder constructs a complex object step by step with readable, named calls, and produces an immutable result.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Build**

1. **Client code** → **Builder** (`builder(url)`): Required parameters go to the builder's constructor.
2. **Defaults** → **Builder** (`pre-filled`): Optional fields start with sensible defaults.
3. **Client code** → **Builder** (`.method("POST")`): Each step returns the builder for chaining.
4. **Client code** → **Builder** (`.header(…).timeout(2s).body(json)`): Named steps are self-documenting.
5. **Builder** → **build() validation** (`.build()`): Rules across fields are checked once.
6. **build() validation** → **HttpRequestSpec** (`new HttpRequestSpec(this)`): Fields are copied into a final, immutable object.

**Invalid**

7. **Client code** → **Builder** (`.method("GET").body("…")`): An inconsistent combination.
8. **Builder** → **build() validation** (`.build()`): Validation runs.
9. **build() validation** → **Client code** (`IllegalStateException`): A half-valid object never exists, unlike with setters.

## Small example

```java
new Pizza("large", true, false, true, false, "thin", 2);   // what do these booleans mean?
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Builder

```java
public final class HttpRequestSpec {
  private final String url; private final String method;
  private final Map<String, String> headers; private final Duration timeout; private final String body;

  private HttpRequestSpec(Builder b) {
    this.url = b.url; this.method = b.method; this.headers = Map.copyOf(b.headers);
    this.timeout = b.timeout; this.body = b.body;
  }
  public static Builder builder(String url) { return new Builder(url); }

  public static final class Builder {
    private final String url;                         // required
    private String method = "GET";                    // defaults
    private final Map<String, String> headers = new HashMap<>();
    private Duration timeout = Duration.ofSeconds(5);
    private String body;
    private Builder(String url) { this.url = Objects.requireNonNull(url); }
    public Builder method(String m)              { this.method = m; return this; }
    public Builder header(String k, String v)    { headers.put(k, v); return this; }
    public Builder timeout(Duration t)           { this.timeout = t; return this; }
    public Builder body(String b)                { this.body = b; return this; }
    public HttpRequestSpec build() {
      if (body != null && method.equals("GET")) throw new IllegalStateException("GET can't have a body");
      return new HttpRequestSpec(this);
    }
  }
}

var req = HttpRequestSpec.builder("https://api.acme.com/orders")
    .method("POST").header("Content-Type", "application/json")
    .timeout(Duration.ofSeconds(2)).body("{...}").build();
```

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Builder** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Builder** locally.
- Copying a snippet from the internet without checking how **Builder** behaves under real production load.

## Interview corner

<details><summary>Builder vs telescoping constructors vs setters?</summary>
Telescoping constructors are unreadable; setters leave objects mutable and possibly half-initialized; a builder is readable and produces a complete immutable object.
</details>

<details><summary>Builder vs Factory?</summary>
A factory decides which object to create in one call; a builder assembles one complex object over several steps.
</details>

<details><summary>Explain Builder in simple words.</summary>
Builder constructs a complex object step by step with readable, named calls, and produces an immutable result. Think of it like this: Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.
</details>

## Quick revision

- **What it is:** Builder constructs a complex object step by step with readable, named calls, and produces an immutable result.
- Fluent named steps → `build()` returns immutable object.
- Required params in builder constructor, optional ones as methods.
- Validate in `build()`.
- Lombok `@Builder`, Java records + static builders.

<details><summary>Quick comparison table (extra reference)</summary>

| Benefit | How |
|---|---|
| Readability | Named steps instead of positional args |
| Immutability | All fields final, set once in `build()` |
| Validation | Cross-field checks in `build()` |
| Defaults | Optional params have sensible defaults |

</details>
