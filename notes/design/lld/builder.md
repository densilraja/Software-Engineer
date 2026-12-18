# Builder

> **Level:** Beginner · Builder constructs a complex object step by step with readable, named calls, and produces an immutable result.

## In one line

Builder constructs a complex object step by step with readable, named calls, and produces an immutable result.

## Real-life analogy

Think of a design pattern like a standard travel plug adapter—a proven, reusable shape so you don't reinvent a solution from scratch every time.

## Why it exists

- **Without it:** Without **Builder**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Builder constructs a complex object step by step with readable, named calls, and produces an immutable result.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Client code** → **Builder** (`builder(url)`): Required parameters go to the builder's constructor.
2. **Defaults** → **Builder** (`pre-filled`): Optional fields start with sensible defaults.
3. **Client code** → **Builder** (`.method("POST")`): Each step returns the builder for chaining.
4. **Client code** → **Builder** (`.header(…).timeout(2s).body(json)`): Named steps are self-documenting.
5. **Builder** → **build() validation** (`.build()`): Rules across fields are checked once.
6. **build() validation** → **HttpRequestSpec** (`new HttpRequestSpec(this)`): Fields are copied into a final, immutable object.

## Small example

```java
new Pizza("large", true, false, true, false, "thin", 2);   // what do these booleans mean?
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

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
Builder constructs a complex object step by step with readable, named calls, and produces an immutable result. Think of it like this: Think of a design pattern like a standard travel plug adapter—a proven, reusable shape so you don't reinvent a solution from scratch every time.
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
