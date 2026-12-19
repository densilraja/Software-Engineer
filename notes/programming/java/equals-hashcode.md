# equals() & hashCode()

> **Level:** Intermediate · equals() decides whether two objects are logically equal.

## In one line

equals() decides whether two objects are logically equal.

## Real-life analogy

Think of a college library. `hashCode()` tells you which rack number to walk to. `equals()` checks the exact book title and author on that rack.

## Why it exists

- **Without it:** Without **equals() & hashCode()**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** equals() decides whether two objects are logically equal.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Mutable key ✗**

1. **Caller** → **bucket 5** (`add(p) with p=(1,2)`): A mutable point is stored in bucket 5.
2. **Caller** (`p.setX(5)`): Then its field changes, so its hashCode changes.
3. **hashCode()** → **bucket 0** (`new hash → bucket 0`): Contains(p) now looks in bucket 0…
4. **bucket 0** → **Result** (`false`): …while the entry is stranded in bucket 5 forever.

**Both overridden ✓**

5. **Caller** → **hashCode()** (`hashCode()`): First the set computes the hash of the object you're looking for.
6. **hashCode()** → **bucket 5** (`hash → bucket 5`): The hash (spread and masked by table size) selects ONE bucket.
7. **bucket 5** → **equals()** (`candidate Point(1,2)`): Inside the bucket, entries are compared with equals().
8. **equals()** (`x==1 && y==2 → true`): Same field values: logically equal.
9. **equals()** → **Result** (`true`): Found.

**Only equals overridden ✗**

10. **Caller** → **hashCode()** (`Object.hashCode()`): Without overriding hashCode, two equal points get unrelated identity hashes.
11. **hashCode()** → **bucket 9** (`hash → bucket 9`): The lookup goes to the WRONG bucket (the stored point sits in bucket 5).
12. **bucket 9** (`empty`): Equals() is never even called, because there is nothing in this bucket to compare against.
13. **bucket 9** → **Result** (`false`): Contains() returns false and add() would store a duplicate.

## Small example

```java
Set<Point> set = new HashSet<>();
set.add(new Point(1, 2));
set.contains(new Point(1, 2));   // false! different hashCodes → different buckets, equals never even called
set.add(new Point(1, 2));        // duplicate stored
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Default behaviour (from Object)

- `equals()` → same as `==`: true only for the **same object**.
- `hashCode()` → identity-based number (typically derived from the object's identity, not its fields).

```java
new Point(1, 2).equals(new Point(1, 2));   // false by default!
```

### Correct implementation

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

### Mutable keys: the other trap

```java
Point p = new MutablePoint(1, 2);
map.put(p, "A");
p.setX(5);                 // hashCode changes
map.get(p);                // null: the entry is stranded in the old bucket
```
Use **immutable** objects (String, Integer, records) as map keys.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **equals() & hashCode()** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **equals() & hashCode()** locally.
- Copying a snippet from the internet without checking how **equals() & hashCode()** behaves under real production load.

## Interview corner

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

## Quick revision

- **What it is:** equals() decides whether two objects are logically equal.
- `equals()` → same as `==`: true only for the **same object**.
- `hashCode()` → identity-based number (typically derived from the object's identity, not its fields).
- DTOs and value objects (Money, Email, Coordinates) as records.
- Deduplicating with `Set`, grouping with `Collectors.groupingBy` and caching with `Map` keys all rely on this contract.

<details><summary>Quick comparison table (extra reference)</summary>

| Mistake | Effect |
|---|---|
| `public boolean equals(Point p)` (wrong parameter type) | Overloads instead of overriding; collections ignore it. Use `@Override` |
| Comparing `double` with `==` | Use `Double.compare` |
| Using `getClass() !=` vs `instanceof` carelessly | `instanceof` + `final` class is simplest; `getClass()` breaks Liskov for subclasses |
| Including mutable or derived fields in hashCode | Keys get lost after mutation |
| JPA entities using generated `id` in equals before it's assigned | Two new entities are "equal" (both null ids) or hash changes after persist. Use a business key or a stable UUID |

</details>
