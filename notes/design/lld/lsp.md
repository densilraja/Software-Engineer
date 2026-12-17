# Liskov Substitution Principle (L)

> "Objects of a subtype must be usable **anywhere** the base type is expected **without breaking correctness**." Inheritance must model *behaves-like*, not just *is-a* in English.

## Classic violation: Square extends Rectangle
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

## Contract rules for subtypes
| Rule | Meaning |
|---|---|
| Preconditions | Can't be **strengthened** (can't demand more from callers) |
| Postconditions | Can't be **weakened** (must deliver at least as much) |
| Invariants | Must be preserved |
| Exceptions | No new unexpected checked failures |
| History | Don't allow state changes the parent forbids (e.g. mutating an "immutable" type) |

## Other smells
```java
class ReadOnlyList<E> extends ArrayList<E> {
  @Override public boolean add(E e) { throw new UnsupportedOperationException(); }  // surprises callers
}
class Ostrich extends Bird { @Override void fly() { throw new UnsupportedOperationException(); } }
```
- `instanceof` checks in client code to special-case a subclass.
- Overrides that do nothing or throw.

## Fixes
- Model capabilities with separate interfaces: `Bird`, `FlyingBird`.
- Prefer **composition** or immutable value types (`Square` and `Rectangle` both implement `Shape` with `area()`).
- Design by contract: document and test the base type's behaviour; run the same tests against every subtype.

```java
sealed interface Shape permits Rectangle, Square { int area(); }
record Rectangle(int w, int h) implements Shape { public int area() { return w * h; } }
record Square(int side) implements Shape { public int area() { return side * side; } }
```

## Interview questions
<details><summary>Why does Square extends Rectangle violate LSP?</summary>Rectangle's contract lets width and height vary independently; Square can't honour that, so code written for Rectangle breaks.</details>
<details><summary>How do you detect LSP violations?</summary>Subclass overrides that throw or no-op, instanceof checks, and base-class tests that fail for a subclass.</details>

## Quick recap
- Subtypes must keep the parent's promises.
- Don't strengthen preconditions or weaken postconditions.
- Split interfaces or use composition when behaviour differs.
