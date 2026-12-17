# Singleton

> Ensure a class has **only one instance** and provide a global access point to it. Useful for shared resources (config, registry, connection pool), but overuse creates hidden global state.

## Implementations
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
      synchronized (Registry.class) {
        r = instance;
        if (r == null) instance = r = new Registry();
      }
    }
    return r;
  }
}

// 3. Initialization-on-demand holder (lazy, no locking)
public final class IdGenerator {
  private IdGenerator() {}
  private static class Holder { static final IdGenerator INSTANCE = new IdGenerator(); }
  public static IdGenerator getInstance() { return Holder.INSTANCE; }
}

// 4. Enum: serialization- and reflection-safe (Effective Java)
public enum Metrics { INSTANCE; public void inc(String name) { ... } }
```

## Pitfalls
| Pitfall | Why |
|---|---|
| Non-thread-safe lazy init | Two threads both see null and create two instances |
| Missing `volatile` in DCL | Another thread may see a partially constructed object |
| Reflection / serialization | Can create extra instances (enum prevents it) |
| Multiple class loaders | One instance per loader |
| Global mutable state | Hidden coupling, hard to test, order-dependent tests |

## Singleton in Spring
Spring beans are singletons **per container** by default; you get the benefit (one instance) without static access, and can still inject mocks. Prefer this over hand-written singletons.

## Interview questions
<details><summary>Why is volatile needed in double-checked locking?</summary>Without it, instruction reordering can publish the reference before the constructor finishes, so another thread sees a half-initialized object.</details>
<details><summary>Why is the enum singleton considered best?</summary>The JVM guarantees one instance, thread-safe initialization, and protection against reflection and serialization attacks.</details>
<details><summary>Why is Singleton sometimes called an anti-pattern?</summary>It introduces global state and hidden dependencies that make testing and reasoning hard; DI-managed single instances avoid this.</details>

## Quick recap
- One instance + global access.
- Holder idiom or enum for thread-safe Java singletons.
- Prefer DI-managed singletons over static ones.
