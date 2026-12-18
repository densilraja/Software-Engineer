# Composite

> **Level:** Intermediate · Composite lets you build trees of objects and treat a single item and a group of items through the same interface.

## In one line

With Composite, a box of things and a single thing both answer the same question, like "what is your price?", so the caller never has to check which one it has.

## Real-life analogy

A company org chart. Ask a manager "what is your team's total salary?" and they add their own salary to the answer from each person who reports to them, and those managers do the same. You ask the CEO once and get the whole company's total.

## Why it exists

- **Without it:** the cart code says "if it's a product, take its price; if it's a combo, loop over its items; if a combo contains a combo, loop again", with `instanceof` checks everywhere.
- **With it:** everything is a `CartItem` with `price()`, and the tree adds itself up.

## How it works

Each numbered step below matches one move in the animation above.

1. **Cart** → **Laptop ₹55,000** (`price()`): A leaf returns its own price: 55,000.
2. **Cart** → **Festive combo** (`price()`): The cart calls exactly the same method on a bundle. It doesn't check what type it is.
3. **Festive combo** → **Mouse ₹800** (`price()`): The composite asks each child: 800.
4. **Festive combo** → **Accessory pack** (`price()`): A child can itself be a composite, so the call goes deeper.
5. **Accessory pack** → **Bag ₹1,200** (`price()`): Leaf: 1,200.
6. **Festive combo** → **Cart** (`2,000 - 10% = 1,800`): The composite adds up its children and applies the combo discount. Cart total is 56,800.

## Small example

```java
import java.util.*;

interface CartItem { int price(); }

record Product(String name, int price) implements CartItem {}

class Bundle implements CartItem {
    private final String name;
    private final int discountPercent;
    private final List<CartItem> children = new ArrayList<>();

    Bundle(String name, int discountPercent) { this.name = name; this.discountPercent = discountPercent; }
    Bundle add(CartItem item) { children.add(item); return this; }

    public int price() {
        int sum = children.stream().mapToInt(CartItem::price).sum();
        return sum * (100 - discountPercent) / 100;
    }
}

public class Main {
    public static void main(String[] args) {
        CartItem accessories = new Bundle("Accessory pack", 0).add(new Product("Bag", 1200));
        CartItem combo = new Bundle("Festive combo", 10)
            .add(new Product("Mouse", 800))
            .add(accessories);
        List<CartItem> cart = List.of(new Product("Laptop", 55000), combo);

        System.out.println("combo = " + combo.price());
        System.out.println("total = " + cart.stream().mapToInt(CartItem::price).sum());
    }
}
```

**Expected output:**

```text
combo = 1800
total = 56800
```

## Hands-on: more code and commands

### The three roles

| Role | In the example | Job |
|---|---|---|
| Component | `CartItem` | common interface |
| Leaf | `Product` | does the work itself |
| Composite | `Bundle` | holds children and combines their results |

### A file system tree with recursion

```java
sealed interface Node permits FileNode, Folder {
    long size();
    void print(String indent);
}

record FileNode(String name, long size) implements Node {
    public void print(String indent) { System.out.println(indent + name + " (" + size + " B)"); }
}

record Folder(String name, List<Node> children) implements Node {
    public long size() { return children.stream().mapToLong(Node::size).sum(); }
    public void print(String indent) {
        System.out.println(indent + name + "/ (" + size() + " B)");
        children.forEach(c -> c.print(indent + "  "));
    }
}

new Folder("project", List.of(
    new FileNode("pom.xml", 2_000),
    new Folder("src", List.of(new FileNode("App.java", 1_500), new FileNode("Util.java", 500)))
)).print("");
```

```text
project/ (4000 B)
  pom.xml (2000 B)
  src/ (2000 B)
    App.java (1500 B)
    Util.java (500 B)
```

### Storing a composite in a database

```sql
-- adjacency list: each row points to its parent
CREATE TABLE categories (id BIGINT PRIMARY KEY, parent_id BIGINT REFERENCES categories(id), name TEXT);

-- whole subtree with a recursive CTE
WITH RECURSIVE tree AS (
  SELECT id, name, 0 AS depth FROM categories WHERE id = 1
  UNION ALL
  SELECT c.id, c.name, t.depth + 1 FROM categories c JOIN tree t ON c.parent_id = t.id
)
SELECT * FROM tree;
```

## Real project use

Product category trees, menus with submenus, combo offers in carts, org charts and approval hierarchies, UI component trees (React components, Swing containers), and permission groups that contain users and other groups.

## Common mistakes

- Putting `add()`/`remove()` on the leaf interface and throwing `UnsupportedOperationException` there; keep child management on the composite when you can.
- Forgetting cycles: a bundle that contains itself recurses forever.
- Deep trees computed recursively on every call; cache totals if the tree is large and rarely changes.

## Interview corner

<details><summary>What problem does Composite solve?</summary>
It lets clients treat single objects and groups of objects the same way, through one interface, so code that walks a tree doesn't need type checks.
</details>

<details><summary>Composite vs Decorator?</summary>
Both wrap objects behind the same interface. A Decorator wraps exactly one object to add behaviour. A Composite holds many children and combines their results.
</details>

<details><summary>How would you store a category tree in SQL?</summary>
An adjacency list with parent_id and recursive CTEs to read subtrees is the simplest. For read-heavy trees, a materialized path or a closure table makes subtree queries faster.
</details>

## Quick revision

- **Purpose:** treat one item and a group the same way.
- **Roles:** Component (interface), Leaf (single), Composite (has children).
- **Mechanism:** composite methods loop over children and combine results, recursively.
- **Examples:** combos in a cart, file systems, menus, org charts, UI trees.
- **Watch out:** cycles and very deep recursion.
