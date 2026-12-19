# Liskov Substitution (L)

> **Level:** Beginner · "Objects of a subtype must be usable anywhere the base type is expected without breaking correctness." Inheritance must model behaves-like, not just is-a in English.

## In one line

"Objects of a subtype must be usable anywhere the base type is expected without breaking correctness." Inheritance must model behaves-like, not just is-a in English.

## Real-life analogy

Think of LLD like drawing a neat room plan before buying furniture, so you can swap a sofa later without breaking a wall.

## Why it exists

- **Without it:** Without **Liskov Substitution (L)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** "Objects of a subtype must be usable anywhere the base type is expected without breaking correctness." Inheritance must model behaves-like, not just is-a in English.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Rectangle**

1. **resize(Rectangle r)** → **Rectangle** (`setWidth(5); setHeight(4)`): The client relies on width and height being independent.
2. **Rectangle** → **assert area == 20** (`area = 20`): The contract holds.

**Square substituted**

3. **resize(Rectangle r)** → **Square extends Rectangle** (`setWidth(5)`): Square sets w = h = 5.
4. **resize(Rectangle r)** → **Square extends Rectangle** (`setHeight(4)`): Square sets w = h = 4, silently changing width too.
5. **Square extends Rectangle** → **assert area == 20** (`area = 16`): The subtype broke the base type's postcondition: LSP violated.
6. **Square extends Rectangle** → **Shape interface** (`fix: both implement Shape`): Immutable Rectangle and Square records share only area(), so no false promise is made.

## Small example

```java
class ReadOnlyList<E> extends ArrayList<E> {
  @Override public boolean add(E e) { throw new UnsupportedOperationException(); }  // surprises callers
}
class Ostrich extends Bird { @Override void fly() { throw new UnsupportedOperationException(); } }
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Classic violation: Square extends Rectangle

```java
class Rectangle {
  protected int w, h;
  void setWidth(int w)  { this.w = w; }
  void setHeight(int h) { this.h = h; }
  int area() { return w * h; }
}
class Square extends Rectangle {
  @Override void setWidth(int w)  { this.w = w; this.h = w; }
  @Override void setHeight(int h) { this.w = h; this.h = h; }
}

void resize(Rectangle r) {
  r.setWidth(5); r.setHeight(4);
  assert r.area() == 20;      // fails for Square: 16
}
```

### Fixes

- Model capabilities with separate interfaces: `Bird`, `FlyingBird`.
- Prefer **composition** or immutable value types (`Square` and `Rectangle` both implement `Shape` with `area()`).
- Design by contract: document and test the base type's behaviour; run the same tests against every subtype.

```java
sealed interface Shape permits Rectangle, Square { int area(); }
record Rectangle(int w, int h) implements Shape { public int area() { return w * h; } }
record Square(int side) implements Shape { public int area() { return side * side; } }
```

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Don't strengthen preconditions or weaken postconditions.
- Skipping the basics of **Liskov Substitution (L)** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Liskov Substitution (L)** locally.

## Interview corner

<details><summary>Why does Square extends Rectangle violate LSP?</summary>
Rectangle's contract lets width and height vary independently; Square can't honour that, so code written for Rectangle breaks.
</details>

<details><summary>How do you detect LSP violations?</summary>
Subclass overrides that throw or no-op, instanceof checks, and base-class tests that fail for a subclass.
</details>

<details><summary>Explain Liskov Substitution (L) in simple words.</summary>
"Objects of a subtype must be usable anywhere the base type is expected without breaking correctness. " Inheritance must model behaves-like, not just is-a in English.
</details>

## Quick revision

- **What it is:** "Objects of a subtype must be usable anywhere the base type is expected without breaking correctness." Inheritance must model behaves-like, not just is-a in English.
- Subtypes must keep the parent's promises.
- Don't strengthen preconditions or weaken postconditions.
- Split interfaces or use composition when behaviour differs.
- `instanceof` checks in client code to special-case a subclass.

<details><summary>Quick comparison table (extra reference)</summary>

| Rule | Meaning |
|---|---|
| Preconditions | Can't be **strengthened** (can't demand more from callers) |
| Postconditions | Can't be **weakened** (must deliver at least as much) |
| Invariants | Must be preserved |
| Exceptions | No new unexpected checked failures |
| History | Don't allow state changes the parent forbids (e.g. mutating an "immutable" type) |

</details>
