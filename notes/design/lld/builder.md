# Builder

> **Builder** constructs a complex object step by step with readable, named calls, and produces an **immutable** result. It replaces "telescoping constructors" with many parameters.

## Problem
```java
new Pizza("large", true, false, true, false, "thin", 2);   // what do these booleans mean?
```

## Builder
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

## Benefits
| Benefit | How |
|---|---|
| Readability | Named steps instead of positional args |
| Immutability | All fields final, set once in `build()` |
| Validation | Cross-field checks in `build()` |
| Defaults | Optional params have sensible defaults |

## In practice
- Lombok `@Builder`, Java records + static builders.
- JDK: `StringBuilder`, `HttpRequest.newBuilder()`, `Stream.builder()`, `Locale.Builder`.
- Spring: `RestClient.builder()`, `ResponseEntity.ok().header(...).body(...)`, `UriComponentsBuilder`.
- Test data builders: `anOrder().withStatus(PAID).build()`.

## Interview questions
<details><summary>Builder vs telescoping constructors vs setters?</summary>Telescoping constructors are unreadable; setters leave objects mutable and possibly half-initialized; a builder is readable and produces a complete immutable object.</details>
<details><summary>Builder vs Factory?</summary>A factory decides which object to create in one call; a builder assembles one complex object over several steps.</details>

## Quick recap
- Fluent named steps → `build()` returns immutable object.
- Required params in builder constructor, optional ones as methods.
- Validate in `build()`.
