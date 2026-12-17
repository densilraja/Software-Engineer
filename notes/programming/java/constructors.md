# Constructors

> A constructor is a special block that **initialises a new object**. It has the class's name, no return type, and runs exactly once per object, right after memory is allocated.

## Types of constructors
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

## Initialisation order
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

## Too many parameters? Use a Builder
Telescoping constructors (`Pizza(size)`, `Pizza(size, cheese)`, `Pizza(size, cheese, olives)`…) get unreadable. Use the **Builder pattern** or a **record** with a compact constructor for validation:
```java
public record Address(String city, String pin) {
    public Address {                          // compact constructor
        if (pin.length() != 6) throw new IllegalArgumentException("PIN must be 6 digits");
    }
}
```

## Real-world view
Spring prefers **constructor injection**: dependencies are passed into the constructor, fields can be `final`, and the object is never half-built.
```java
@Service
class PaymentService {
    private final PaymentGateway gateway;
    PaymentService(PaymentGateway gateway) { this.gateway = gateway; }
}
```

## Pitfalls
- Don't call overridable methods from a constructor: the subclass override runs before the subclass fields are initialised.
- Don't leak `this` (e.g. registering a listener) before construction completes.
- Validate arguments in the constructor so invalid objects can never exist.

## Interview questions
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

## Quick recap
Same name as class, no return type · default constructor only if none written · `this()`/`super()` first line · parent initialises before child · prefer constructor injection and builders.
