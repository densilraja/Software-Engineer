# this & super

> **Level:** Beginner · this refers to the current object.

## In one line

this refers to the current object.

## Real-life analogy

Think of `this` as pointing at yourself ('my phone') and `super` as pointing at your parent ('my dad's phone') when both phones look identical.

## Why it exists

- **Without it:** Without **this & super**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** this refers to the current object.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Caller** → **Manager part** (`Manager(name, 4)`): The Manager constructor starts…
2. **Manager part** → **Employee part** (`super(name)`): …and its first statement initialises the Employee part of the SAME object.
3. **Employee part** (`this.name = "Ravi"`): Inside Employee's constructor, this.name means the field, not the parameter.
4. **Employee part** → **Manager part** (`back`): Control returns to the Manager constructor.
5. **this** → **Manager part** (`this.teamSize = 4`): This refers to the current object.
6. **Caller** → **Manager part** (`m.bonus()`): Manager overrides bonus().

## Small example

```java
class A { String label = "A"; }
class B extends A {
    String label = "B";                    // hides A.label (avoid this in real code)
    void show() {
        System.out.println(label);         // B
        System.out.println(this.label);    // B
        System.out.println(super.label);   // A
    }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Overrides that extend instead of replace parent behaviour: `super.configure(http)`, `super.onCreate()`.
- Skipping the basics of **this & super** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **this & super** locally.

## Interview corner

<details><summary>Can we use this() and super() in the same constructor?</summary>
No. Both must be the first statement, so only one is possible. this(...) eventually leads to a constructor that calls super(...).
</details>

<details><summary>Can this be used in a static method?</summary>
No. Static methods belong to the class; there is no current instance.
</details>

<details><summary>What happens if you don't call super() explicitly?</summary>
The compiler inserts super() as the first line. If the parent lacks a no-arg constructor, compilation fails.
</details>

<details><summary>How do you call a grandparent's method that the parent overrides?</summary>
You can't directly (no super.super). The parent must expose it, e.g. by calling super.method() in its own method.
</details>

## Quick revision

- **What it is:** this refers to the current object.
- Builders and fluent APIs return `this`: `new StringBuilder().append("a").append("b")`, `HttpRequest.newBuilder().uri(u).GET().build()`.
- Custom exceptions: `super(message, cause)`.
- Overrides that extend instead of replace parent behaviour: `super.configure(http)`, `super.onCreate()`.
- **Watch out:** Overrides that extend instead of replace parent behaviour: super.configure(http), super.onCreate().

<details><summary>Quick comparison table (extra reference)</summary>

| Rule | Detail |
|---|---|
| `this(...)` / `super(...)` | Only inside a constructor, only as the **first statement**, never both in the same constructor |
| Implicit `super()` | Added automatically if a constructor starts with neither; fails to compile if the parent has no no-arg constructor |
| Static context | Neither `this` nor `super` can be used |
| `super.super` | Not allowed: you can only reach the direct parent |
| Recursion | `this(...)` calls can't form a cycle (compile error) |

</details>
