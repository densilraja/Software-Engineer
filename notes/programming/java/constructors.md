# Constructors

> **Level:** Beginner · A constructor is a special block that initialises a new object.

## In one line

A constructor is a special block that initialises a new object.

## Real-life analogy

A constructor is the showroom checklist when you buy a new scooter. Before you ride it out, someone fills fuel, sets the mirror, and writes your number plate.

## Why it exists

- **Without it:** Without **Constructors**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A constructor is a special block that initialises a new object.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Initialisation order**

1. **new Child()** → **Parent static {}** (`load Parent class`): Classes load on first use.
2. **Parent static {}** → **Child static {}** (`load Child class`): Then Child's static blocks.
3. **new Child()** → **Heap memory** (`allocate`): Memory for ALL fields (Parent's and Child's) is allocated and set to defaults: 0, false, null.
4. **Heap memory** → **Parent fields + {}** (`super() first`): Child() implicitly calls super() as its first statement, so the parent part is initialised first: field initialisers and instance blocks…
5. **Parent fields + {}** → **Parent()** (`Parent() body`): …then the Parent constructor body.
6. **Parent()** → **Child fields + {}** (`back to Child`): Now Child's field initialisers and instance blocks run.
7. **Child fields + {}** → **Child()** (`Child() body`): Finally the Child constructor body.
8. **Child()** → **Ready object** (`fully built`): The object is complete and its reference is returned to the caller.
9. **Ready object** → **new Child()** (`reference`): Output order: 1 Parent static, 2 Child static, 3 Parent block, 4 Parent(), 5 Child block, 6 Child().

**Constructor chaining**

10. **new Child()** → **Child()** (`new Employee()`): Calling the no-arg constructor…
11. **Child()** → **Child fields + {}** (`this(name, dept)`): …which delegates to the 2-arg constructor with this(...).
12. **Child fields + {}** → **Parent()** (`this(name, dept, salary)`): …which delegates to the full constructor where validation and assignment live in ONE place.
13. **Parent()** (`validate + assign`): If salary < 0 it throws, so an invalid Employee can never exist.
14. **Parent()** → **Ready object** (`done`): Chaining avoids duplicated initialisation code.

## Small example

```java
public record Address(String city, String pin) {
    public Address {                          // compact constructor
        if (pin.length() != 6) throw new IllegalArgumentException("PIN must be 6 digits");
    }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Types of constructors

```java
public class Employee {
    private final String name;
    private final String dept;
    private double salary;

    // 1. No-arg constructor
    public Employee() {
        this("Unknown", "General");          // constructor chaining with this(...)
    }

    // 2. Parameterised constructor
    public Employee(String name, String dept) {
        this(name, dept, 30_000);
    }

    // 3. "Full" constructor: the one all others delegate to
    public Employee(String name, String dept, double salary) {
        if (salary < 0) throw new IllegalArgumentException("salary");
        this.name = name;
        this.dept = dept;
        this.salary = salary;
    }

    // 4. Copy constructor (preferred over clone())
    public Employee(Employee other) {
        this(other.name, other.dept, other.salary);
    }
}
```
- **Default constructor:** if you write **no** constructor, the compiler adds a public no-arg one. As soon as you write any constructor, it no longer does.
- Constructors can be **overloaded** (different parameter lists) but **not inherited or overridden**.
- `this(...)` and `super(...)` must be the **first statement**, and you can't use both.
- A `private` constructor prevents outside instantiation (singletons, utility classes, factories).

### Initialisation order

For `new Child()` where `Child extends Parent`:
1. Static blocks/fields of Parent, then Child (once, when classes load).
2. `Parent` instance fields/initialiser blocks → `Parent` constructor body.
3. `Child` instance fields/initialiser blocks → `Child` constructor body.

```java
class Parent {
    static { System.out.println("1. Parent static"); }
    { System.out.println("3. Parent instance block"); }
    Parent() { System.out.println("4. Parent constructor"); }
}
class Child extends Parent {
    static { System.out.println("2. Child static"); }
    { System.out.println("5. Child instance block"); }
    Child() { super(); System.out.println("6. Child constructor"); }
}
```
Every constructor implicitly calls `super()` first if you don't call `this(...)`/`super(...)` yourself. If the parent has no no-arg constructor, you must call `super(args)` explicitly or it won't compile.

### Real-world view

Spring prefers **constructor injection**: dependencies are passed into the constructor, fields can be `final`, and the object is never half-built.
```java
@Service
class PaymentService {
    private final PaymentGateway gateway;
    PaymentService(PaymentGateway gateway) { this.gateway = gateway; }
}
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Don't call overridable methods from a constructor: the subclass override runs before the subclass fields are initialised.
- Don't leak `this` (e.g. registering a listener) before construction completes.
- Validate arguments in the constructor so invalid objects can never exist.

## Interview corner

<details><summary>Can a constructor be private? Why?</summary>
Yes: singletons, utility classes, or to force creation through static factory methods/builders.
</details>

<details><summary>Can a constructor be final, static or abstract?</summary>
No. Constructors aren't inherited, so final/abstract make no sense, and they belong to object creation, so static doesn't either.
</details>

<details><summary>Does a constructor return a value?</summary>
No declared return type. The new expression returns the reference to the created object.
</details>

<details><summary>What is constructor chaining?</summary>
Calling one constructor from another with this(...) in the same class or super(...) in the parent, so initialisation logic lives in one place.
</details>

<details><summary>What happens if the parent class has only a parameterised constructor?</summary>
The child's constructors must explicitly call super(args); the implicit super() won't compile.
</details>

## Quick revision

- **What it is:** A constructor is a special block that initialises a new object.
- **Default constructor:** if you write **no** constructor, the compiler adds a public no-arg one. As soon as you write any constructor, it no longer does.
- Constructors can be **overloaded** (different parameter lists) but **not inherited or overridden**.
- `this(...)` and `super(...)` must be the **first statement**, and you can't use both.
- A `private` constructor prevents outside instantiation (singletons, utility classes, factories).
