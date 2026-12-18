# Low-Level Design

> **Level:** Beginner · turn requirements into clean, extensible classes.

## In one line

turn requirements into clean, extensible classes.

## Real-life analogy

LLD is like deciding where the kitchen, bedrooms, switches, and pipes go inside a house *before* calling the mason.

## Why it exists

- **Without it:** Without **Low-Level Design**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** turn requirements into clean, extensible classes.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **EntryGate** → **ParkingLot** (`park(vehicle)`): Client code talks to one entry point.
2. **ParkingLot** → **SlotStrategy** (`findSlot(CAR)`): Slot selection is behind an interface.
3. **SlotStrategy** → **ParkingFloor** (`getFreeSlots(CAR)`): Each floor owns its slots (composition).
4. **ParkingFloor** → **ParkingLot** (`Slot F1-S07`): A free compatible slot is returned and marked occupied (synchronized to avoid two cars getting the same slot).
5. **ParkingLot** → **TicketFactory** (`create(vehicle, slot)`): Object creation is centralized: id generation, timestamps and validation live in one place.
6. **TicketFactory** → **Ticket** (`new Ticket(T-1001)`): Ticket is a plain entity with a single responsibility: it records who parked where and when.

## Small example

```java
class LRUCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;
    LRUCache(int capacity) { super(16, 0.75f, true); this.capacity = capacity; } // accessOrder=true
    @Override protected boolean removeEldestEntry(Map.Entry<K, V> e) { return size() > capacity; }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

In a **real feature PR** (like adding a new payment partner or coupon rule), this lets you add code cleanly without rewriting old classes.

## Common mistakes

- Skipping the basics of **Low-Level Design** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Low-Level Design** locally.
- Copying a snippet from the internet without checking how **Low-Level Design** behaves under real production load.

## Interview corner

<details><summary>Strategy vs State?</summary>
Both delegate to an interface. Strategy is chosen by the client and usually fixed per operation; State objects change the context's state themselves as events happen.
</details>

<details><summary>Decorator vs Proxy?</summary>
Decorator adds behaviour and is often stacked; Proxy controls access to the same interface (lazy loading, security, remote) and usually manages the real object's life cycle.
</details>

<details><summary>Factory vs Builder?</summary>
Factory decides which type to create; Builder assembles one complex object step by step.
</details>

<details><summary>How would you make a singleton thread-safe?</summary>
Enum singleton, or the static holder idiom; double-checked locking requires a volatile field.
</details>

<details><summary>Give a Liskov violation and the fix.</summary>
Square extends Rectangle breaks callers that set width and height independently. Model both as Shape with area() instead of inheritance between them.
</details>

## Quick revision

- **What it is:** turn requirements into clean, extensible classes.
- **Encapsulation, Abstraction, Inheritance, Polymorphism.**
- **Association** (uses), **Aggregation** (has-a, independent life: Team–Player), **Composition** (owns, shared life: House–Room).
- Favour **composition over inheritance**: inheritance couples tightly and breaks when the base changes.
- Class box: name / fields (`- private`, `+ public`, `# protected`) / methods.

<details><summary>Quick comparison table (extra reference)</summary>

| Principle | Rule | Smell when violated |
|---|---|---|
| **S**ingle Responsibility | One reason to change | `UserService` sending emails, generating PDFs and saving to DB |
| **O**pen/Closed | Open for extension, closed for modification | Growing `if (type == …)` chains |
| **L**iskov Substitution | Subtypes must be usable wherever the base is | `Square extends Rectangle` breaking `setWidth` |
| **I**nterface Segregation | Many small interfaces > one fat one | Classes implementing methods with `throw new UnsupportedOperationException()` |
| **D**ependency Inversion | Depend on abstractions, not concretions | `new MySqlRepository()` inside business logic |

</details>
