# this & super

> `this` refers to the **current object**. `super` refers to the **parent-class part** of the current object. Both also have a constructor-call form: `this(...)` and `super(...)`.

## Uses of `this`
```java
public class Product {
    private String name;
    private double price;

    // 1. Disambiguate a field from a parameter with the same name
    public Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    // 2. Call another constructor of the same class (must be the first statement)
    public Product(String name) { this(name, 0.0); }

    // 3. Return the current object (fluent / builder style)
    public Product withPrice(double price) { this.price = price; return this; }

    // 4. Pass the current object to another method
    public void register(Catalog catalog) { catalog.add(this); }
}
```
Other uses: `Outer.this.field` inside an inner class to reach the enclosing instance.

`this` is not available in **static** methods/blocks: there is no current object.

## Uses of `super`
```java
class Employee {
    protected String name;
    Employee(String name) { this.name = name; }
    double bonus() { return 1000; }
}

class Manager extends Employee {
    private final int teamSize;

    Manager(String name, int teamSize) {
        super(name);                   // 1. call the parent constructor (first statement)
        this.teamSize = teamSize;
    }

    @Override
    double bonus() {
        return super.bonus() + teamSize * 500;   // 2. call the parent's version of an overridden method
    }

    void print() {
        System.out.println(super.name);          // 3. access a parent field (useful if hidden)
    }
}
```

## Rules
| Rule | Detail |
|---|---|
| `this(...)` / `super(...)` | Only inside a constructor, only as the **first statement**, never both in the same constructor |
| Implicit `super()` | Added automatically if a constructor starts with neither; fails to compile if the parent has no no-arg constructor |
| Static context | Neither `this` nor `super` can be used |
| `super.super` | Not allowed: you can only reach the direct parent |
| Recursion | `this(...)` calls can't form a cycle (compile error) |

## Field hiding example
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

## Real-world view
- Builders and fluent APIs return `this`: `new StringBuilder().append("a").append("b")`, `HttpRequest.newBuilder().uri(u).GET().build()`.
- Custom exceptions: `super(message, cause)`.
- Overrides that extend instead of replace parent behaviour: `super.configure(http)`, `super.onCreate()`.

## Interview questions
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

## Quick recap
`this` = current object (fields, methods, `this(...)` chaining, returning self) · `super` = parent part (`super(...)` constructor, `super.method()`, `super.field`) · first statement only · not in static code.
