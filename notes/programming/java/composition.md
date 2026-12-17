# Association, Aggregation & Composition

> These are **HAS-A** relationships between objects (as opposed to inheritance's IS-A). They differ in **ownership** and **lifetime**.

## The three relationships
| | Association | Aggregation | Composition |
|---|---|---|---|
| Meaning | "uses / knows" | "has-a", **weak** ownership | "owns / part-of", **strong** ownership |
| Lifetime | Independent | Part can exist without the whole | Part **dies with** the whole |
| Example | Doctor ↔ Patient | Team ◇— Player, Department ◇— Professor | House ◆— Room, Order ◆— OrderLine, Car ◆— Engine |
| UML | plain line | hollow diamond ◇ | filled diamond ◆ |
| Typical code | method parameter / reference | reference passed in from outside | created inside, never shared |

```java
// Association: Doctor uses a Patient during a method, no ownership
class Doctor {
    void treat(Patient p) { … }
}

// Aggregation: players are created elsewhere and can move teams
class Team {
    private final List<Player> players = new ArrayList<>();
    void add(Player p) { players.add(p); }           // received, not created
}

// Composition: rooms are created by and belong to exactly one house
class House {
    private final List<Room> rooms;
    House(int n) {
        rooms = new ArrayList<>();
        for (int i = 0; i < n; i++) rooms.add(new Room("Room-" + i));   // created inside
    }
    List<Room> getRooms() { return List.copyOf(rooms); }  // don't leak ownership
}
```

## Composition over inheritance
Inheritance is fixed at compile time and couples the child to the parent's internals. Composition lets you **assemble behaviour** from parts and swap them at runtime.

```java
// ❌ Inheritance explosion: FlyingDuck, SwimmingDuck, FlyingSwimmingQuackingDuck…
// ✅ Composition: a Duck HAS behaviours
interface FlyBehaviour  { void fly(); }
interface QuackBehaviour { void quack(); }

class Duck {
    private FlyBehaviour fly;
    private final QuackBehaviour quack;
    Duck(FlyBehaviour fly, QuackBehaviour quack) { this.fly = fly; this.quack = quack; }
    void performFly() { fly.fly(); }                       // delegation
    void setFly(FlyBehaviour f) { this.fly = f; }          // change at runtime
}

Duck rubber = new Duck(() -> System.out.println("can't fly"), () -> System.out.println("squeak"));
```

### The classic inheritance bug
```java
class CountingSet<E> extends HashSet<E> {
    int added = 0;
    @Override public boolean add(E e) { added++; return super.add(e); }
    @Override public boolean addAll(Collection<? extends E> c) { added += c.size(); return super.addAll(c); }
}
// addAll internally calls add() → every element counted twice!
```
With composition (wrap a `Set` and forward calls) you don't depend on how `HashSet` is implemented internally (*Effective Java*, Item 18).

| Inheritance | Composition |
|---|---|
| IS-A, decided at compile time | HAS-A, can change at runtime |
| Exposes parent's API (wanted or not) | You choose what to expose |
| Fragile base class problem | Depends only on the part's public interface |
| Single parent only | Combine many parts |

## Real-world view
- Spring services are composed: `OrderService` **has** an `OrderRepository`, a `PaymentClient`, an `EventPublisher` (injected through the constructor).
- JPA: `@OneToMany(cascade = ALL, orphanRemoval = true)` models composition (order lines die with the order); a plain `@ManyToOne Customer` is association/aggregation.
- Design patterns built on composition: Strategy, Decorator, Composite, Adapter.

## Interview questions
<details><summary>Aggregation vs composition?</summary>
Both are HAS-A. In composition the whole creates and owns the part and the part can't exist without it (Order–OrderLine). In aggregation the part exists independently and may be shared (Team–Player).
</details>
<details><summary>Why favour composition over inheritance?</summary>
Looser coupling, runtime flexibility, no fragile base class problem, ability to combine several behaviours, and easier testing with mocks.
</details>
<details><summary>When is inheritance still the right choice?</summary>
When there's a genuine, stable IS-A relationship and subclasses honour the parent's contract (Liskov), e.g. custom exception hierarchies.
</details>
<details><summary>How would you model a Car with an Engine?</summary>
Composition: Car has a private final Engine field, created or injected at construction; Car delegates start() to engine.start().
</details>

## Quick recap
Association = uses · aggregation = has (independent lifetime) · composition = owns (shared lifetime) · prefer composition + interfaces over deep inheritance trees.
