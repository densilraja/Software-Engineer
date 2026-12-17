# Low-Level Design (LLD)

> **Goal:** turn requirements into clean, extensible classes. Know SOLID, the common design patterns, UML basics, and a repeatable approach for machine-coding / LLD rounds.

## 1. How to approach an LLD interview (45–60 min)
1. **Clarify requirements (5 min):** core use cases, actors, what's out of scope. Write them down.
2. **Identify entities (nouns)** and **behaviours (verbs)**.
3. **Define relationships:** is-a (inheritance) vs has-a (composition/aggregation); multiplicities.
4. **Draw a class diagram** with key fields and methods; put interfaces where things vary.
5. **Apply patterns** only where they remove a real problem (variation, creation complexity, notifications).
6. **Write code** for the core flow, with enums, exceptions and thread safety where shared state exists.
7. **Walk through a use case**, then discuss extensions.

## 2. OOP refresher
- **Encapsulation, Abstraction, Inheritance, Polymorphism.**
- **Association** (uses), **Aggregation** (has-a, independent life: Team–Player), **Composition** (owns, shared life: House–Room).
- Favour **composition over inheritance**: inheritance couples tightly and breaks when the base changes.

## 3. SOLID
| Principle | Rule | Smell when violated |
|---|---|---|
| **S**ingle Responsibility | One reason to change | `UserService` sending emails, generating PDFs and saving to DB |
| **O**pen/Closed | Open for extension, closed for modification | Growing `if (type == …)` chains |
| **L**iskov Substitution | Subtypes must be usable wherever the base is | `Square extends Rectangle` breaking `setWidth` |
| **I**nterface Segregation | Many small interfaces > one fat one | Classes implementing methods with `throw new UnsupportedOperationException()` |
| **D**ependency Inversion | Depend on abstractions, not concretions | `new MySqlRepository()` inside business logic |

```java
// Open/Closed + Dependency Inversion together
interface DiscountPolicy { Money apply(Order o); }
class FestiveDiscount implements DiscountPolicy { … }
class LoyaltyDiscount implements DiscountPolicy { … }

class Checkout {
    private final DiscountPolicy policy;            // abstraction injected
    Checkout(DiscountPolicy policy) { this.policy = policy; }
    Money total(Order o) { return policy.apply(o); }  // add new discounts without editing Checkout
}
```
Other principles: **DRY**, **KISS**, **YAGNI**, **Law of Demeter** (talk to friends, not strangers), high cohesion / low coupling.

## 4. Design patterns (GoF) you'll actually use
### Creational
| Pattern | Use when | Example |
|---|---|---|
| Singleton | Exactly one instance | Config, ParkingLot (prefer DI-managed singletons) |
| Factory Method / Simple Factory | Creation logic varies by type | `NotificationFactory.create(EMAIL)` |
| Abstract Factory | Families of related objects | UI themes (DarkButton + DarkCheckbox) |
| Builder | Many optional parameters, immutable result | `HttpRequest.newBuilder()…build()` |
| Prototype | Cloning is cheaper than building | Game objects, document templates |

```java
public final class Pizza {
    private final String size; private final List<String> toppings; private final boolean extraCheese;
    private Pizza(Builder b) { size = b.size; toppings = List.copyOf(b.toppings); extraCheese = b.extraCheese; }
    public static Builder builder(String size) { return new Builder(size); }
    public static final class Builder {
        private final String size; private final List<String> toppings = new ArrayList<>(); private boolean extraCheese;
        private Builder(String size) { this.size = size; }
        public Builder topping(String t) { toppings.add(t); return this; }
        public Builder extraCheese() { extraCheese = true; return this; }
        public Pizza build() { return new Pizza(this); }
    }
}
Pizza p = Pizza.builder("L").topping("olive").extraCheese().build();
```

### Structural
| Pattern | Use when | Example |
|---|---|---|
| Adapter | Make an incompatible interface fit | Wrap a legacy payment SDK behind `PaymentGateway` |
| Decorator | Add behaviour dynamically, stackable | `new BufferedInputStream(new FileInputStream(f))`, pizza toppings, logging wrappers |
| Facade | Simple front for a complex subsystem | `OrderFacade.placeOrder()` calling inventory, payment, shipping |
| Proxy | Control access: lazy, remote, caching, security | Spring `@Transactional` proxies |
| Composite | Tree of part–whole, treat uniformly | File system (File/Folder), org charts |

### Behavioural
| Pattern | Use when | Example |
|---|---|---|
| Strategy | Swap algorithms at runtime | Pricing, payment method, slot allocation |
| Observer | Notify many subscribers of changes | Event listeners, stock price alerts |
| State | Behaviour depends on state; avoid giant switches | Vending machine, order status |
| Command | Encapsulate a request (undo, queue) | Text editor undo, job queues |
| Chain of Responsibility | Pass a request along handlers | Servlet filters, ATM cash dispenser (2000 → 500 → 100) |
| Template Method | Fixed skeleton, variable steps | `AbstractDataImporter.import()` |
| Iterator, Mediator, Memento, Visitor | Less common in interviews | |

```java
// State pattern: vending machine
interface State { void insertCoin(Machine m); void select(Machine m, String code); }
class Idle implements State {
    public void insertCoin(Machine m) { m.setState(new HasCoin()); }
    public void select(Machine m, String c) { throw new IllegalStateException("Insert coin first"); }
}
class HasCoin implements State {
    public void insertCoin(Machine m) { /* add balance */ }
    public void select(Machine m, String c) { m.dispense(c); m.setState(new Idle()); }
}
```

## 5. UML in 2 minutes
- Class box: name / fields (`- private`, `+ public`, `# protected`) / methods.
- Arrows: inheritance (hollow triangle), implementation (dashed + hollow triangle), composition (filled diamond), aggregation (hollow diamond), association (plain line, with multiplicity `1..*`).
- **Sequence diagrams** for a flow: lifelines and messages in time order. Great for explaining the main use case.

## 6. Worked example: Parking Lot (matches the animation)
**Requirements:** multiple floors; slot types (bike, car, truck); entry/exit gates; tickets; hourly pricing; display free slots; multiple payment modes.

```java
enum VehicleType { BIKE, CAR, TRUCK }
enum SlotType { SMALL, MEDIUM, LARGE }

abstract class Vehicle { final String number; final VehicleType type; … }
class Slot { final String id; final SlotType type; private Vehicle vehicle;
             boolean isFree() { return vehicle == null; } … }
class ParkingFloor { final int number; final List<Slot> slots; … }
class Ticket { final String id; final Vehicle vehicle; final Slot slot; final Instant entry; }

interface SlotAllocationStrategy { Optional<Slot> find(List<ParkingFloor> floors, VehicleType t); }
interface PricingStrategy { Money price(Ticket t, Instant exit); }
interface PaymentProcessor { PaymentResult pay(Money amount); }
interface SlotListener { void onChange(ParkingFloor f); }     // Observer

class ParkingLot {
    private final List<ParkingFloor> floors;
    private final SlotAllocationStrategy allocator;
    private final PricingStrategy pricing;
    private final List<SlotListener> listeners = new CopyOnWriteArrayList<>();

    public synchronized Ticket park(Vehicle v) {
        Slot s = allocator.find(floors, v.type).orElseThrow(ParkingFullException::new);
        s.assign(v);
        notifyListeners();
        return TicketFactory.create(v, s);
    }
    public Receipt unpark(Ticket t, PaymentProcessor pay) {
        Money fee = pricing.price(t, Instant.now());
        pay.pay(fee);
        synchronized (this) { t.slot().release(); }
        notifyListeners();
        return new Receipt(t, fee);
    }
}
```
**Discuss:** concurrency (two gates assigning the same slot → lock per floor or `synchronized` allocation), extensibility (EV charging slot = new SlotType + strategy), persistence.

## 7. Common LLD questions to practise
Parking lot · Elevator system · BookMyShow (seat locking!) · Splitwise (balance simplification) · Snake & Ladder / Tic-Tac-Toe / Chess · Vending machine (State) · ATM (Chain + State) · Rate limiter · LRU cache (`HashMap` + doubly linked list) · Logger (Chain of Responsibility, Singleton) · Library management · Notification service (Strategy + Observer) · Cab booking · Food delivery · Inventory management.

### LRU cache (frequent)
```java
class LRUCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;
    LRUCache(int capacity) { super(16, 0.75f, true); this.capacity = capacity; } // accessOrder=true
    @Override protected boolean removeEldestEntry(Map.Entry<K, V> e) { return size() > capacity; }
}
```
In interviews also be ready to implement it manually with a `HashMap<K, Node>` and a doubly linked list for O(1) get/put.

## 8. Interview questions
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

## Resources
- *Head First Design Patterns*, refactoring.guru/design-patterns, *Clean Code* / *Clean Architecture* (Robert C. Martin)
