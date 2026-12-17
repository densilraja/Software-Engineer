# equals() & hashCode()

> `equals()` decides whether two objects are **logically equal**. `hashCode()` returns an `int` used by hash-based collections (`HashMap`, `HashSet`) to pick a **bucket**. They must be overridden **together** and stay consistent.

## Default behaviour (from Object)
- `equals()` → same as `==`: true only for the **same object**.
- `hashCode()` → identity-based number (typically derived from the object's identity, not its fields).

```java
new Point(1, 2).equals(new Point(1, 2));   // false by default!
```

## The contract
1. **Reflexive:** `a.equals(a)` is true.
2. **Symmetric:** `a.equals(b)` ⇔ `b.equals(a)`.
3. **Transitive:** `a.equals(b)` and `b.equals(c)` ⇒ `a.equals(c)`.
4. **Consistent:** same result while the objects don't change.
5. `a.equals(null)` is false.
6. **If `a.equals(b)` then `a.hashCode() == b.hashCode()`.** (The reverse need not hold: different objects may collide.)

## Correct implementation
```java
public final class Point {
    private final int x, y;
    public Point(int x, int y) { this.x = x; this.y = y; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;                       // same reference
        if (!(o instanceof Point p)) return false;        // type check (also handles null)
        return x == p.x && y == p.y;                      // compare significant fields
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);                        // same fields as equals
    }
}
```
Or simply: `record Point(int x, int y) {}` generates both correctly. (IDE generation or Lombok `@EqualsAndHashCode` also work.)

## What breaks if you override only equals
```java
Set<Point> set = new HashSet<>();
set.add(new Point(1, 2));
set.contains(new Point(1, 2));   // false! different hashCodes → different buckets, equals never even called
set.add(new Point(1, 2));        // duplicate stored
```
`HashMap.get` first jumps to the bucket by `hashCode`, then uses `equals` inside the bucket. Wrong hash → wrong bucket → "not found".

## Mutable keys: the other trap
```java
Point p = new MutablePoint(1, 2);
map.put(p, "A");
p.setX(5);                 // hashCode changes
map.get(p);                // null: the entry is stranded in the old bucket
```
Use **immutable** objects (String, Integer, records) as map keys.

## Common mistakes
| Mistake | Effect |
|---|---|
| `public boolean equals(Point p)` (wrong parameter type) | Overloads instead of overriding; collections ignore it. Use `@Override` |
| Comparing `double` with `==` | Use `Double.compare` |
| Using `getClass() !=` vs `instanceof` carelessly | `instanceof` + `final` class is simplest; `getClass()` breaks Liskov for subclasses |
| Including mutable or derived fields in hashCode | Keys get lost after mutation |
| JPA entities using generated `id` in equals before it's assigned | Two new entities are "equal" (both null ids) or hash changes after persist. Use a business key or a stable UUID |

## `==` vs `equals`
| `==` | `equals()` |
|---|---|
| Primitives: value equality | Not for primitives |
| Objects: **same reference?** | Objects: **same content?** (if overridden) |
| `"a" == new String("a")` → false | `"a".equals(new String("a"))` → true |

## Real-world view
- DTOs and value objects (Money, Email, Coordinates) as records.
- Deduplicating with `Set`, grouping with `Collectors.groupingBy` and caching with `Map` keys all rely on this contract.
- `compareTo` should be consistent with `equals` for `TreeSet`/`TreeMap`.

## Interview questions
<details><summary>Why must hashCode be overridden when equals is?</summary>
Hash collections locate the bucket by hashCode before calling equals. Equal objects with different hashes land in different buckets, so lookups fail and duplicates appear.
</details>
<details><summary>Can two unequal objects have the same hashCode?</summary>
Yes, that's a collision. HashMap handles it by comparing with equals inside the bucket; too many collisions only hurt performance.
</details>
<details><summary>What happens if a key's fields change after insertion into a HashMap?</summary>
Its hashCode may change, so get() looks in the wrong bucket and the entry becomes unreachable (a leak).
</details>
<details><summary>How does a record implement equals/hashCode?</summary>
Automatically, using all its components.
</details>

## Quick recap
Override both or neither · equal objects ⇒ equal hashes · use the same fields in both · keep keys immutable · `==` compares references, `equals` compares content · records do it for you.
