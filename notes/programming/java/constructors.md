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

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **new Child()** → **Parent static {}** (`load Parent class`): Classes load on first use.
2. **Parent static {}** → **Child static {}** (`load Child class`): Then Child's static blocks.
3. **new Child()** → **Heap memory** (`allocate`): Memory for ALL fields (Parent's and Child's) is allocated and set to defaults: 0, false, null.
4. **Heap memory** → **Parent fields + {}** (`super() first`): Child() implicitly calls super() as its first statement, so the parent part is initialised first: field initialisers and instance blocks…
5. **Parent fields + {}** → **Parent()** (`Parent() body`): …then the Parent constructor body.
6. **Parent()** → **Child fields + {}** (`back to Child`): Now Child's field initialisers and instance blocks run.

## Small example

```java
public record Address(String city, String pin) {
    public Address {                          // compact constructor
        if (pin.length() != 6) throw new IllegalArgumentException("PIN must be 6 digits");
    }
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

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
