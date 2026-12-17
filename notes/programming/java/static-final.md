# static & final

> `static` = belongs to the **class**, shared by all objects. `final` = **cannot change** (variable can't be reassigned, method can't be overridden, class can't be extended).

## static
```java
public class Order {
    private static int created = 0;                 // one copy for the whole class
    private static final DateTimeFormatter FMT = DateTimeFormatter.ISO_DATE;  // constant

    private final long id;                           // one copy per object

    static {                                         // static block: runs once when the class loads
        System.out.println("Order class loaded");
    }

    public Order() { id = ++created; }

    public static int totalCreated() { return created; }   // called on the class
}

new Order(); new Order();
Order.totalCreated();   // 2
```
| Member | Meaning |
|---|---|
| static field | Shared by all instances; lives with the class (heap, referenced from class metadata) |
| static method | Called without an object (`Math.max`, `List.of`). **No `this`**, can't access instance fields directly |
| static block | One-time class initialisation (load config, populate a lookup map) |
| static nested class | Nested class that doesn't need an outer instance (`Map.Entry`, builders) |
| static import | `import static java.lang.Math.*;` |

### Rules and pitfalls
- A static method can't use instance members: there is no object. `main` is static so the JVM can call it without creating one.
- Static methods are **not overridden** (only hidden) → no polymorphism.
- **Mutable static state is global state**: hard to test and not thread-safe. In web apps it's shared by all requests and users.
- Static collections that only grow are a classic **memory leak** (they're GC roots).

## final
```java
final int MAX = 3;            // variable: assigned once
MAX = 4;                      // ❌

final List<String> names = new ArrayList<>();
names.add("Asha");            // ✅ the OBJECT can still change
names = new ArrayList<>();    // ❌ the REFERENCE can't

class Base { final void audit() { … } }   // method: can't be overridden
final class Money { … }                    // class: can't be extended (String, Integer…)
```
- `final` fields must be assigned exactly once: at declaration, in an instance block or in **every** constructor (*blank final*).
- `static final` + immutable value = **constant** (`static final int MAX_RETRIES = 3;` in UPPER_SNAKE_CASE).
- `final` parameters/locals can't be reassigned. Lambdas and anonymous classes may only capture **effectively final** locals.
- **final ≠ immutable**: a `final List` can still be modified. Use `List.of`/`List.copyOf` for immutability.
- `final` fields get a JMM guarantee: once the constructor finishes, other threads see their correct values without synchronization (safe publication).

## final vs finally vs finalize
| | What |
|---|---|
| `final` | Keyword: no reassignment / overriding / subclassing |
| `finally` | Block after `try` that always runs (cleanup) |
| `finalize()` | Deprecated (Java 9, removal planned) GC hook; use `try-with-resources` or `Cleaner` |

## Building an immutable class
1. `final` class (or private constructor + factories).
2. All fields `private final`.
3. No setters.
4. Defensive copies of mutable inputs and outputs.
5. Or just use a **record**.

## Real-world view
- Constants: `static final Duration TIMEOUT = Duration.ofSeconds(2);`
- Loggers: `private static final Logger log = LoggerFactory.getLogger(OrderService.class);`
- Utility classes: `final class StringUtils { private StringUtils() {} static … }`
- Spring beans with `private final` dependencies (constructor injection).

## Interview questions
<details><summary>Can we override a static method?</summary>
No, it is hidden. The call is bound by the reference type at compile time.
</details>
<details><summary>Why is main static?</summary>
So the JVM can call it without creating an instance of the class.
</details>
<details><summary>Can a static method access instance variables?</summary>
Not directly: there's no this. It can through an object reference passed in or created.
</details>
<details><summary>Does final make an object immutable?</summary>
No. It only prevents the variable from pointing to another object. The object's own state can still change unless the class is immutable.
</details>
<details><summary>When is a static block executed?</summary>
Once, when the class is initialised (first active use: new, static method call, static field access), in textual order.
</details>
<details><summary>What is a blank final variable?</summary>
A final field without an initialiser; it must be assigned in every constructor (or an instance block).
</details>

## Quick recap
static = per class, shared, no `this` · final = assign once / no override / no subclass · `static final` = constant · final reference ≠ immutable object · avoid mutable static state.
