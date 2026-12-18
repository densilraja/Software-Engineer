# Method Overloading

> **Level:** Beginner · Overloading = several methods with the same name in the same class (or inherited) but different parameter lists.

## In one line

Overloading = several methods with the same name in the same class (or inherited) but different parameter lists.

## Real-life analogy

Overloading is like calling a friend named Rahul: you can call him by phone, send a WhatsApp, or ring his doorbell. Same goal ('reach Rahul'), different inputs.

## Why it exists

- **Without it:** Without **Method Overloading**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Overloading = several methods with the same name in the same class (or inherited) but different parameter lists.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Call site** → **Compiler** (`add(2, 3)`): The compiler looks at the number and static types of the arguments.
2. **Compiler** → **add(int, int)** (`(int, int) exact`): Exact match: add(int, int).
3. **Call site** → **Compiler** (`add(2, 3, 4)`): Three ints…
4. **Compiler** → **add(int, int, int)** (`3 params`): …match the 3-parameter version.
5. **Call site** → **Compiler** (`add(2.5, 3.1)`): Two doubles…
6. **Compiler** → **add(double, double)** (`(double, double)`): …match add(double, double).

## Small example

```java
void g(Object o) { System.out.println("Object"); }
void g(String s) { System.out.println("String"); }
g(null);           // "String" (more specific than Object)

void h(String s)  { }
void h(Integer i) { }
h(null);           // ❌ ambiguous: neither is more specific
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Avoid overloads with the same number of parameters whose types can be converted into each other (`(int, long)` vs `(long, int)`): callers get surprises.
- Be careful mixing overloading with boxing and varargs.
- Skipping the basics of **Method Overloading** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Can we overload by changing only the return type?</summary>
No. The call site doesn't always use the return value, so the compiler couldn't decide. It's a compile error.
</details>

<details><summary>Is overloading possible across parent and child classes?</summary>
Yes. A child can add a method with the same name and a different parameter list; both are available on the child.
</details>

<details><summary>Can static methods be overloaded?</summary>
Yes. Overloading only depends on the parameter lists.
</details>

<details><summary>What is printed by f(5) if f(long) and f(Integer) exist?</summary>
"long". Primitive widening is tried before boxing.
</details>

<details><summary>Overloading vs overriding?</summary>
Overloading: same name, different parameters, resolved at compile time, same or related class. Overriding: same signature in a subclass, resolved at runtime by the object's class.
</details>

## Quick revision

- **What it is:** Overloading = several methods with the same name in the same class (or inherited) but different parameter lists.
- `main` can be overloaded; the JVM only calls `public static void main(String[] args)`.
- Constructor overloading is very common (see Constructors) and usually combined with `this(...)` chaining.
- Overloads should do **the same thing** for different inputs. If behaviour differs, use different names (`findById`, `findByEmail`).
- Avoid overloads with the same number of parameters whose types can be converted into each other (`(int, long)` vs `(long, int)`): callers get surprises.

<details><summary>Quick comparison table (extra reference)</summary>

| Changes signature (valid overload) | Does NOT (compile error) |
|---|---|
| Number of parameters | Only the **return type** |
| Parameter types | Only parameter **names** |
| Order of parameter types (`(int, String)` vs `(String, int)`) | Only access modifier / `throws` clause |

</details>
