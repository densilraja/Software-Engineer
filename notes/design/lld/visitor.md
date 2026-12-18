# Visitor

> **Level:** Advanced · Visitor lets you add new operations to a fixed set of classes without changing those classes, by moving each operation into its own visitor class.

## In one line

Visitor flips things around: instead of every class getting a new method for each new operation, each operation becomes a class that knows how to handle every type.

## Real-life analogy

A tax inspector visiting different shops. The shops don't change how they work; the inspector has rules for a bookshop, an electronics shop and a vegetable stall. A fire safety inspector visiting later brings a different set of rules for the same shops.

## Why it exists

- **Without it:** adding "GST", then "shipping cost", then "export to XML" means editing `Book`, `Electronics` and `Grocery` every time, or writing `instanceof` chains.
- **With it:** each new operation is one new visitor class; the item classes stay untouched.

## How it works

Each numbered step below matches one move in the animation above.

1. **Cart** → **Book** (`accept(gst)`): The cart walks its items and hands each one the same visitor.
2. **Book** → **GstVisitor** (`v.visit(this)`): The book calls visit with itself, so Java picks visit(Book). That second call is the double dispatch.
3. **Electronics** → **GstVisitor** (`v.visit(this)`): Electronics gets 18% GST.
4. **Grocery** → **GstVisitor** (`v.visit(this)`): Fresh groceries get 0%.
5. **Cart** → **ShippingVisitor** (`accept(shipping)`): A new operation (shipping cost) is a new visitor class. Book, Electronics and Grocery don't change.
6. **GstVisitor** (`new item type?`): The trade-off: adding a new item type means adding a method to every visitor.

## Small example

```java
interface ItemVisitor<R> {
    R visit(Book b);
    R visit(Electronics e);
    R visit(Grocery g);
}

interface Item { <R> R accept(ItemVisitor<R> v); }

record Book(int price) implements Item        { public <R> R accept(ItemVisitor<R> v) { return v.visit(this); } }
record Electronics(int price) implements Item { public <R> R accept(ItemVisitor<R> v) { return v.visit(this); } }
record Grocery(int price) implements Item     { public <R> R accept(ItemVisitor<R> v) { return v.visit(this); } }

class GstVisitor implements ItemVisitor<Double> {
    public Double visit(Book b)        { return 0.0; }
    public Double visit(Electronics e) { return e.price() * 0.18; }
    public Double visit(Grocery g)     { return 0.0; }
}

class ShippingVisitor implements ItemVisitor<Integer> {
    public Integer visit(Book b)        { return 40; }
    public Integer visit(Electronics e) { return 99; }
    public Integer visit(Grocery g)     { return 20; }
}

public class Main {
    public static void main(String[] args) {
        java.util.List<Item> cart = java.util.List.of(new Book(500), new Electronics(10000), new Grocery(300));
        double gst = cart.stream().mapToDouble(i -> i.accept(new GstVisitor())).sum();
        int ship = cart.stream().mapToInt(i -> i.accept(new ShippingVisitor())).sum();
        System.out.println("GST = " + gst);
        System.out.println("Shipping = " + ship);
    }
}
```

**Expected output:**

```text
GST = 1800.0
Shipping = 159
```

## Hands-on: more code and commands

### Double dispatch, step by step

1. `item.accept(visitor)`: Java picks `accept` based on the item's real type (first dispatch).
2. Inside `Book.accept`, `v.visit(this)` has `this` typed as `Book`, so the compiler picks `visit(Book)` (second dispatch).

Java method overloading alone picks by the **declared** type, so without `accept` you couldn't call the right `visit` from a `List<Item>`.

### Modern Java alternative: sealed types + pattern matching (Java 21)

```java
sealed interface Item permits Book, Electronics, Grocery {}
record Book(int price) implements Item {}
record Electronics(int price) implements Item {}
record Grocery(int price) implements Item {}

static double gst(Item item) {
    return switch (item) {
        case Book b        -> 0;
        case Electronics e -> e.price() * 0.18;
        case Grocery g     -> 0;
    };   // compiler error if a new permitted type is not handled
}
```

This gives the same benefit (new operations without touching item classes) with far less code, and the compiler still checks every type is covered.

### When to use which

| Situation | Choice |
|---|---|
| Types are fixed, operations keep growing | Visitor or sealed + switch |
| Types keep growing, operations are fixed | normal polymorphism (methods on each class) |
| Java 21+ | sealed interfaces + pattern matching switch |

### Visitors in the JDK and tools

- `java.nio.file.FileVisitor` with `Files.walkFileTree`.
- Annotation processors use `ElementVisitor`; compilers walk ASTs with visitors.
- JSQLParser and ANTLR generate visitors for parse trees.

```java
Files.walkFileTree(Path.of("src"), new SimpleFileVisitor<>() {
    @Override
    public FileVisitResult visitFile(Path file, BasicFileAttributes attrs) {
        if (file.toString().endsWith(".java")) System.out.println(file);
        return FileVisitResult.CONTINUE;
    }
});
```

## Real project use

Tax, shipping and discount calculations over product types, exporting a domain model to several formats (JSON, XML, PDF), walking abstract syntax trees in rule engines and SQL parsers, and reporting over a fixed hierarchy of insurance policy types.

## Common mistakes

- Using Visitor when new types are added often; every visitor must then change.
- Forgetting the `accept` method on a new type, so it silently isn't visited (sealed types avoid this).
- Visitors that need private data from elements, which pushes you to expose too many getters.

## Interview corner

<details><summary>What is double dispatch?</summary>
Choosing which method runs based on the runtime types of two objects. In Visitor, accept() dispatches on the element's type and then visit(this) dispatches on the visitor and the element's static type, so the right visit overload runs.
</details>

<details><summary>When is Visitor a bad fit?</summary>
When the set of element classes changes often. Each new element requires a new visit method in every visitor. Visitor fits a stable set of types with a growing set of operations.
</details>

<details><summary>How does Java 21 change this pattern?</summary>
Sealed interfaces plus pattern matching for switch let you write each operation as an exhaustive switch over the permitted types. You get the same "add operations without touching types" benefit with compiler-checked exhaustiveness and much less boilerplate.
</details>

## Quick revision

- **Purpose:** add operations to a fixed class hierarchy without editing it.
- **Mechanism:** `accept(visitor)` → `visitor.visit(this)` (double dispatch).
- **Good when:** types are stable, operations grow.
- **Bad when:** new types are added often.
- **Java 21:** sealed interfaces + pattern matching switch is the lighter alternative.
