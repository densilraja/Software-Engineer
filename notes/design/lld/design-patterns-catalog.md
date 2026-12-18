# GoF Design Patterns Catalog

> **Level:** Beginner · All 23 Gang of Four patterns on one page: what each one solves, a one-line example, and a link to its full lesson.

## In one line

The 23 GoF patterns are named, proven answers to problems that keep coming back in object-oriented code, grouped by whether they deal with creating objects, structuring them or making them work together.

## Real-life analogy

A cookbook's index. You don't read every recipe; you look up "something quick with paneer" and find the right page. This catalog is the index: find your problem, then open the pattern's lesson.

## Why it exists

- **Without it:** you reinvent solutions, give them different names in every team, and explain the same idea from scratch in every code review.
- **With it:** saying "wrap it in a Decorator" or "use a Strategy here" is enough, and you know the usual trade-offs before you write a line.
- **In interviews:** LLD rounds expect you to name the pattern you are using and say why.

## How it works

Each numbered step below matches one move in the animation above.

1. **Your design problem** → **Creational (5)** (`"new" is messy`): If creating objects is complicated, repeated or tied to concrete classes, look at creational patterns.
2. **Creational (5)** → **Singleton, Factory Method,** (`5 patterns`): Singleton, Factory Method, Abstract Factory, Builder and Prototype.
3. **Your design problem** → **Structural (7)** (`classes don't fit`): If you need to wrap, combine or simplify existing classes, look at structural patterns.
4. **Structural (7)** → **Adapter, Bridge, Composite,** (`7 patterns`): Adapter, Bridge, Composite, Decorator, Facade, Flyweight and Proxy.
5. **Your design problem** → **Behavioral (11)** (`logic is tangled`): If the hard part is who does what and who tells whom, look at behavioral patterns.
6. **Behavioral (11)** → **Observer, Strategy, Command, State…** (`11 patterns`): Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method and Visitor.

## Small example

The same problem solved with and without a pattern. Without Strategy, every new discount type edits this method:

```java
double price(Order o) {
    if (o.type().equals("FESTIVE")) return o.total() * 0.8;
    if (o.type().equals("MEMBER"))  return o.total() * 0.9;
    return o.total();
}
```

With Strategy, each rule is its own class and the method never changes:

```java
interface Discount { double apply(double total); }
Map<String, Discount> rules = Map.of(
    "FESTIVE", t -> t * 0.8,
    "MEMBER",  t -> t * 0.9);

double price(Order o) {
    return rules.getOrDefault(o.type(), t -> t).apply(o.total());
}
System.out.println(price(new Order("FESTIVE", 1000)));
```

**Expected output:**

```text
800.0
```

## Hands-on: more code and commands

### Creational patterns (5): how objects get created

| Pattern | Use it when | Everyday Java example | Lesson |
|---|---|---|---|
| Singleton | exactly one shared instance | Spring beans (default scope), `Runtime.getRuntime()` | [Singleton](#lesson=lld/singleton) |
| Factory Method | the subclass or a method decides which class to create | `List.of()`, `Calendar.getInstance()` | [Factory](#lesson=lld/factory) |
| Abstract Factory | you need a whole family of related objects that must match | `DocumentBuilderFactory`, payment provider kits | [Abstract Factory](#lesson=lld/abstract-factory) |
| Builder | many optional parameters, step by step construction | `StringBuilder`, Lombok `@Builder`, `HttpRequest.newBuilder()` | [Builder](#lesson=lld/builder) |
| Prototype | copying a configured object is cheaper than building it | copy constructors, `clone()`, Spring prototype scope | [Prototype](#lesson=lld/prototype) |

### Structural patterns (7): how objects fit together

| Pattern | Use it when | Everyday Java example | Lesson |
|---|---|---|---|
| Adapter | an existing class has the wrong interface | `Arrays.asList()`, `InputStreamReader` | [Adapter](#lesson=lld/adapter) |
| Bridge | two dimensions vary independently (what × how) | JDBC API × drivers, SLF4J × Logback | [Bridge](#lesson=lld/bridge) |
| Composite | tree of parts and wholes treated the same | UI component trees, file and folder | [Composite](#lesson=lld/composite) |
| Decorator | add behaviour by wrapping, without subclassing | `BufferedInputStream`, Spring `@Transactional` proxies | [Decorator](#lesson=lld/decorator) |
| Facade | one simple entry point to a complex subsystem | `JdbcTemplate`, an `OrderFacade` service | [Facade](#lesson=lld/facade) |
| Flyweight | thousands of objects share heavy state | `Integer.valueOf(-128..127)`, String pool | [Flyweight](#lesson=lld/flyweight) |
| Proxy | control access: lazy load, cache, security, remote | Hibernate lazy proxies, Spring AOP | [Proxy](#lesson=lld/proxy) |

### Behavioral patterns (11): how objects talk

| Pattern | Use it when | Everyday Java example | Lesson |
|---|---|---|---|
| Chain of Responsibility | a request passes through handlers until one deals with it | Servlet filters, Spring Security filter chain | [Chain](#lesson=lld/chain-of-responsibility) |
| Command | turn a request into an object (queue, undo, log) | `Runnable`, job queues | [Command](#lesson=lld/command) |
| Interpreter | evaluate a small language or rule format | SpEL, regex, `java.util.Pattern` | [Interpreter](#lesson=lld/interpreter) |
| Iterator | walk a collection without knowing its insides | `Iterator`, `Iterable`, JDBC `ResultSet` | [Iterator](#lesson=lld/iterator) |
| Mediator | many objects talk through one hub instead of each other | chat rooms, Spring `ApplicationEventPublisher`, MVC controllers | [Mediator](#lesson=lld/mediator) |
| Memento | save and restore state without exposing internals | undo stacks, game save points | [Memento](#lesson=lld/memento) |
| Observer | notify many listeners when something changes | `@EventListener`, Kafka consumers | [Observer](#lesson=lld/observer) |
| State | behaviour changes with internal state | order lifecycle, TCP connection | [State](#lesson=lld/state) |
| Strategy | swap an algorithm at runtime | `Comparator`, payment methods | [Strategy](#lesson=lld/strategy) |
| Template Method | fixed algorithm skeleton, some steps vary | `JdbcTemplate`, `HttpServlet.service()` | [Template Method](#lesson=lld/template-method) |
| Visitor | add operations to a fixed set of classes | compiler AST walkers, `FileVisitor` | [Visitor](#lesson=lld/visitor) |

### Patterns that get confused

| These two | Difference |
|---|---|
| Strategy vs State | Strategy is chosen from outside; State changes itself as the object moves through states. |
| Decorator vs Proxy | Decorator adds behaviour; Proxy controls access to the same behaviour. |
| Adapter vs Facade | Adapter makes one interface fit another; Facade simplifies many classes into one. |
| Factory Method vs Abstract Factory | One product vs a family of products that must match. |
| Observer vs Mediator | Observer broadcasts to whoever subscribed; Mediator coordinates specific colleagues with rules. |
| Composite vs Decorator | Both wrap; Composite has many children and aggregates, Decorator has one and adds. |

## Real project use

In a typical Spring Boot service you already use about ten of these without naming them: singleton beans, proxies for `@Transactional`, template classes (`RestTemplate`, `JdbcTemplate`), builders, the filter chain, observers via events, and strategies via injected interfaces. Naming them helps you spot when you need one more.

## Common mistakes

- Forcing a pattern into simple code; a plain `if` is fine when there are two cases that never change.
- Learning the UML but not the problem, so you can't say why you chose it.
- Mixing up Strategy and State, or Decorator and Proxy, in interviews.
- Writing your own Singleton with static fields in a Spring app instead of letting Spring manage one bean.

## Interview corner

<details><summary>What are the three groups of GoF patterns?</summary>
Creational (how objects are created: 5 patterns), Structural (how classes and objects are composed: 7 patterns) and Behavioral (how responsibilities and communication are split: 11 patterns).
</details>

<details><summary>Which patterns does Spring use internally?</summary>
Singleton (default bean scope), Factory (BeanFactory), Proxy (AOP, @Transactional), Template Method (JdbcTemplate, RestTemplate), Observer (application events), Chain of Responsibility (filter chain), Strategy (many pluggable interfaces) and Adapter (HandlerAdapter in MVC).
</details>

<details><summary>When should you not use a design pattern?</summary>
When the problem it solves isn't there yet. Patterns add classes and indirection, so add one when you have a real second variation or a real pain, not "just in case".
</details>

## Quick revision

- **Creational (5):** Singleton, Factory Method, Abstract Factory, Builder, Prototype.
- **Structural (7):** Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy.
- **Behavioral (11):** Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor.
- **Strategy vs State:** chosen from outside vs changes itself.
- **Decorator vs Proxy:** adds behaviour vs controls access.
- **Rule of thumb:** add a pattern when the second variation shows up, not before.
