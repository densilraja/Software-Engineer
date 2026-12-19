# Singleton

> **Level:** Beginner · Ensure a class has only one instance and provide a global access point to it.

## In one line

Ensure a class has only one instance and provide a global access point to it.

## Real-life analogy

Think of a design pattern like a standard travel plug adapter: a proven, reusable shape so you don't reinvent a solution from scratch every time.

## Why it exists

- **Without it:** Without **Singleton**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Ensure a class has only one instance and provide a global access point to it.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Broken lazy init**

1. **Thread 1** → **if (instance == null)** (`null → create`): Thread 1 sees no instance.
2. **Thread 2** → **if (instance == null)** (`null → create`): Thread 2 checks before Thread 1 assigns.
3. **Thread 1** → **Registry #1** (`new Registry()`): First instance.
4. **Thread 2** → **Registry #2** (`new Registry()`): Second instance: the singleton guarantee is broken.

**Double-checked locking**

5. **Thread 1** → **if (instance == null)** (`null`): Fast path check without locking.
6. **Thread 1** → **synchronized block** (`enter lock`): Only one thread inside.
7. **Thread 2** → **synchronized block** (`waits`): Thread 2 also saw null and now blocks.
8. **synchronized block** → **Registry #1** (`check again → null → create`): Volatile ensures the fully constructed object is published.
9. **Thread 2** → **synchronized block** (`enter: check again → not null`): The second check prevents a duplicate.
10. **Thread 2** → **Registry #1** (`same instance`): Later calls take the fast path without locking.

## Small example

```java
// 1. Eager
public final class AppConfig {
  private static final AppConfig INSTANCE = new AppConfig();
  private AppConfig() {}
  public static AppConfig getInstance() { return INSTANCE; }
}

// 2. Lazy, thread-safe: double-checked locking (volatile is essential)
public final class Registry {
  private static volatile Registry instance;
  private Registry() {}
  public static Registry getInstance() {
    Registry r = instance;
    if (r == null) {
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Singleton** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Singleton** locally.
- Copying a snippet from the internet without checking how **Singleton** behaves under real production load.

## Interview corner

<details><summary>Why is volatile needed in double-checked locking?</summary>
Without it, instruction reordering can publish the reference before the constructor finishes, so another thread sees a half-initialized object.
</details>

<details><summary>Why is the enum singleton considered best?</summary>
The JVM guarantees one instance, thread-safe initialization, and protection against reflection and serialization attacks.
</details>

<details><summary>Why is Singleton sometimes called an anti-pattern?</summary>
It introduces global state and hidden dependencies that make testing and reasoning hard; DI-managed single instances avoid this.
</details>

## Quick revision

- **What it is:** Ensure a class has only one instance and provide a global access point to it.
- One instance + global access.
- Holder idiom or enum for thread-safe Java singletons.
- Prefer DI-managed singletons over static ones.
- **Watch out:** Skipping the basics of Singleton and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Pitfall | Why |
|---|---|
| Non-thread-safe lazy init | Two threads both see null and create two instances |
| Missing `volatile` in DCL | Another thread may see a partially constructed object |
| Reflection / serialization | Can create extra instances (enum prevents it) |
| Multiple class loaders | One instance per loader |
| Global mutable state | Hidden coupling, hard to test, order-dependent tests |

</details>
