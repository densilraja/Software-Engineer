# Wrapper Classes & Autoboxing

> **Level:** Beginner · Every primitive has an object wrapper (int → Integer).

## In one line

Every primitive has an object wrapper (int → Integer).

## Real-life analogy

Primitives (`int`) are loose 10-rupee coins in your pocket—fast and light. Wrappers (`Integer`) are coins sealed inside a plastic envelope so you can put them into a bank folder (`List`).

## Why it exists

- **Without it:** Without **Wrapper Classes & Autoboxing**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Every primitive has an object wrapper (int → Integer).

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Your code** → **Integer.valueOf()** (`Integer a = 127`): Assigning an int to an Integer compiles to Integer.valueOf(127).
2. **Integer.valueOf()** → **Integer(127)** (`in cache range`): 127 is in -128..127, so the pre-created cached object is returned.
3. **Your code** → **Integer.valueOf()** (`Integer b = 127`): Another 127…
4. **Integer.valueOf()** → **Integer(127)** (`same object`): …gets the SAME object, so a == b is true.
5. **Your code** → **Integer.valueOf()** (`Integer c = 128`): Now 128, outside the cache.
6. **Integer.valueOf()** → **Integer(128) #1** (`new Integer`): A new object is allocated…

## Small example

```java
Integer a = 127, b = 127;
a == b;            // true  (same cached object)

Integer c = 128, d = 128;
c == d;            // false (two different objects!)
c.equals(d);       // true  ✅
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- `Optional<Integer>` / `OptionalInt` instead of nullable wrappers in APIs.
- Skipping the basics of **Wrapper Classes & Autoboxing** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Wrapper Classes & Autoboxing** locally.

## Interview corner

<details><summary>What is autoboxing?</summary>
The compiler automatically converting a primitive to its wrapper (via valueOf) when an object is needed, and back (via xxxValue()) when a primitive is needed.
</details>

<details><summary>Why does Integer 127 == 127 return true but 128 == 128 false?</summary>
Integer.valueOf caches -128..127, so small values share objects; larger values create new objects and == compares references.
</details>

<details><summary>When can unboxing throw an exception?</summary>
When the wrapper is null: unboxing calls a method on it and throws NullPointerException.
</details>

<details><summary>Why can't generics use primitives?</summary>
Generics are erased to Object at runtime and only work with reference types. (Project Valhalla aims to change this.)
</details>

## Quick revision

- **What it is:** Every primitive has an object wrapper (int → Integer).
- **Collections and generics** only hold objects: `List<Integer>`, not `List<int>`.
- Representing "no value": `Integer age = null` (e.g. a nullable DB column).
- Utility methods: `Integer.parseInt("42")`, `Integer.valueOf`, `Integer.MAX_VALUE`, `Character.isDigit`, `Double.compare`.
- DTOs/entities use wrappers for optional fields (`Integer discount`), primitives for required ones.

<details><summary>Quick comparison table (extra reference)</summary>

| Primitive | Size | Wrapper | Default (field) |
|---|---|---|---|
| `byte` | 8 bit | `Byte` | 0 |
| `short` | 16 bit | `Short` | 0 |
| `int` | 32 bit | `Integer` | 0 |
| `long` | 64 bit | `Long` | 0L |
| `float` | 32 bit | `Float` | 0.0f |
| `double` | 64 bit | `Double` | 0.0 |
| `char` | 16 bit | `Character` | '\u0000' |
| `boolean` | JVM-dependent | `Boolean` | false |

</details>
