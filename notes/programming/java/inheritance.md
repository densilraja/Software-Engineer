# Inheritance

> **Level:** Beginner · Inheritance lets a class (subclass/child) acquire the fields and methods of another (superclass/parent) with extends, modelling an IS-A relationship: a Car is a Vehicle.

## In one line

Inheritance lets a class (subclass/child) acquire the fields and methods of another (superclass/parent) with extends, modelling an IS-A relationship: a Car is a Vehicle.

## Real-life analogy

Inheritance is like a basic smartphone and a Pro smartphone. The Pro model gets calling, camera, and Wi-Fi for free, and only adds its extra zoom lens.

## Why it exists

- **Without it:** Without **Inheritance**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Inheritance lets a class (subclass/child) acquire the fields and methods of another (superclass/parent) with extends, modelling an IS-A relationship: a Car is a Vehicle.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Caller** → **Car extends Vehicle** (`c.accelerate(40)`): The JVM looks for accelerate() in the object's actual class first.
2. **Car extends Vehicle** (`not in Car`): Car doesn't declare accelerate()…
3. **Car extends Vehicle** → **Vehicle** (`go up to parent`): …so lookup continues in the superclass.
4. **Vehicle** (`found accelerate()`): Inherited behaviour: Car reuses Vehicle's code without rewriting it.
5. **Caller** → **Car extends Vehicle** (`c.describe()`): Now a method Car overrides.
6. **Car extends Vehicle** (`found in Car`): The child's version wins: "Car KA-01 with 5 seats".

## Small example

```java
Vehicle v = new Car("KA-01", 5);   // upcast: always safe, implicit
v.describe();                      // runs Car's version (runtime polymorphism)
// v.openSunroof();                // ❌ compile error: reference type is Vehicle

if (v instanceof Car car) {        // pattern matching (Java 16+)
    car.openSunroof();             // safe downcast
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Inheritance** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Inheritance** locally.
- Copying a snippet from the internet without checking how **Inheritance** behaves under real production load.

## Interview corner

<details><summary>Why doesn't Java support multiple inheritance of classes?</summary>
To avoid the diamond problem (ambiguous inherited implementations and state). Multiple inheritance of type is allowed through interfaces.
</details>

<details><summary>Are private members inherited?</summary>
They are part of the child object's memory but not accessible to the child's code. Access them through protected/public methods.
</details>

<details><summary>Can a constructor be inherited?</summary>
No. Each class declares its own constructors and calls the parent's with super(...).
</details>

<details><summary>What is the difference between IS-A and HAS-A?</summary>
IS-A is inheritance (Car is a Vehicle). HAS-A is composition/aggregation (Car has an Engine).
</details>

<details><summary>What is method hiding?</summary>
A static method with the same signature in the child hides the parent's. Which one runs depends on the reference type, not the object, because statics aren't polymorphic.
</details>

## Quick revision

- **What it is:** Inheritance lets a class (subclass/child) acquire the fields and methods of another (superclass/parent) with extends, modelling an IS-A relationship: a Car is a Vehicle.
- `final class String` → cannot be extended.
- `final` method → cannot be overridden.
- `sealed` classes (Java 17) → only listed subclasses allowed: `sealed class Shape permits Circle, Square`.
- Framework base classes: `extends RuntimeException` for custom exceptions, `extends OncePerRequestFilter` in Spring Security.

<details><summary>Quick comparison table (extra reference)</summary>

| Inherited | Not inherited |
|---|---|
| `public` and `protected` members | Constructors |
| Package-private members (same package only) | `private` members (they exist in the object but aren't accessible) |
| Static members (accessible, but *hidden*, not overridden) | |

</details>
