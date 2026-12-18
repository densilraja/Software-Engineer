# static & final

> **Level:** Beginner · static = belongs to the class, shared by all objects.

## In one line

static = belongs to the class, shared by all objects.

## Real-life analogy

A `static` field is the notice board in your hostel—one board shared by everyone. A `final` variable is your Aadhaar number—once assigned, it never changes.

## Why it exists

- **Without it:** Without **static & final**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** static = belongs to the class, shared by all objects.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Class loading** → **Order class** (`static { … }`): The first time Order is used, the class loads and its static block runs, exactly once.
2. **Your code** → **Order class** (`new Order()`): Each constructor increments the SHARED static counter…
3. **Order class** → **Order #1** (`id = 1`): …and copies the value into its own final instance field.
4. **Order class** → **Order #2** (`id = 2`): Second object: created is now 2 for everyone.
5. **Order class** → **Order #3** (`id = 3`): Third object.
6. **Your code** → **Order class** (`Order.totalCreated()`): Static methods are called on the class, no object needed.

## Small example

```java
final int MAX = 3;            // variable: assigned once
MAX = 4;                      // ❌

final List<String> names = new ArrayList<>();
names.add("Asha");            // ✅ the OBJECT can still change
names = new ArrayList<>();    // ❌ the REFERENCE can't

class Base { final void audit() { … } }   // method: can't be overridden
final class Money { … }                    // class: can't be extended (String, Integer…)
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- A static method can't use instance members: there is no object. `main` is static so the JVM can call it without creating one.
- Static collections that only grow are a classic **memory leak** (they're GC roots).
- `final` fields get a JMM guarantee: once the constructor finishes, other threads see their correct values without synchronization (safe publication).

## Interview corner

<details><summary>Can we override a static method?</summary>
No, it is hidden. The call is bound by the reference type at compile time.
</details>

<details><summary>Why is main static?</summary>
So the JVM can call it without creating an instance of the class.
</details>

<details><summary>Can a static method access instance variables?</summary>
Not directly: there's no this. It can through an object reference passed in or created.
</details>

<details><summary>Does final make an object immutable?</summary>
No. It only prevents the variable from pointing to another object. The object's own state can still change unless the class is immutable.
</details>

<details><summary>When is a static block executed?</summary>
Once, when the class is initialised (first active use: new, static method call, static field access), in textual order.
</details>

## Quick revision

- **What it is:** static = belongs to the class, shared by all objects.
- A static method can't use instance members: there is no object. `main` is static so the JVM can call it without creating one.
- Static methods are **not overridden** (only hidden) → no polymorphism.
- **Mutable static state is global state**: hard to test and not thread-safe. In web apps it's shared by all requests and users.
- Static collections that only grow are a classic **memory leak** (they're GC roots).

<details><summary>Quick comparison table (extra reference)</summary>

| Member | Meaning |
|---|---|
| static field | Shared by all instances; lives with the class (heap, referenced from class metadata) |
| static method | Called without an object (`Math.max`, `List.of`). **No `this`**, can't access instance fields directly |
| static block | One-time class initialisation (load config, populate a lookup map) |
| static nested class | Nested class that doesn't need an outer instance (`Map.Entry`, builders) |
| static import | `import static java.lang.Math.*;` |

</details>
