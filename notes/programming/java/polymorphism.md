# Polymorphism

> **Level:** Beginner · Polymorphism = "many forms": one name or one reference type, different behaviour depending on the arguments (compile time) or on the actual object (runtime).

## In one line

Polymorphism = "many forms": one name or one reference type, different behaviour depending on the arguments (compile time) or on the actual object (runtime).

## Real-life analogy

Polymorphism is the 'Pay' button on a Swiggy screen. You tap the same button, whether you pay by UPI, card, or cash. Each method handles the payment in its own way.

## Why it exists

- **Without it:** Without **Polymorphism**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Polymorphism = "many forms": one name or one reference type, different behaviour depending on the arguments (compile time) or on the actual object (runtime).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Compile-time (overloading)**

1. **Checkout** → **Compiler** (`print(42)`): With overloading, the choice is made by the compiler from argument types.
2. **Compiler** (`→ print(int)`): The compiler binds the call to print(int).
3. **Checkout** → **Compiler** (`print("hi")`): Different argument type…
4. **Compiler** (`→ print(String)`): …a different method, chosen at compile time.

**Runtime (overriding)**

5. **Checkout** → **PaymentMethod** (`pay(598)`): Checkout only knows the interface type.
6. **PaymentMethod** → **JVM dispatch** (`which pay()?`): At runtime the JVM checks the ACTUAL object behind the reference.
7. **JVM dispatch** → **UpiPayment** (`object is UpiPayment`): Complete(new UpiPayment(), 499) → UPI's pay() runs.
8. **JVM dispatch** → **CardPayment** (`object is CardPayment`): Same line of code, a CardPayment object → card's pay() runs.
9. **JVM dispatch** → **WalletPayment** (`object is WalletPayment`): Add a new WalletPayment class and Checkout works with it without any change (Open/Closed principle).

## Small example

```java
// ❌ breaks every time a new type appears
if (type.equals("UPI")) … else if (type.equals("CARD")) … else if …

// ✅ Map of strategies, chosen polymorphically
Map<String, PaymentMethod> methods = Map.of("UPI", new UpiPayment(), "CARD", new CardPayment());
methods.get(type).pay(total);
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Runtime polymorphism in action

```java
interface PaymentMethod { void pay(double amount); }

class UpiPayment implements PaymentMethod {
    public void pay(double amount) { System.out.println("Paid ₹" + amount + " via UPI"); }
}
class CardPayment implements PaymentMethod {
    public void pay(double amount) { System.out.println("Paid ₹" + amount + " by card"); }
}
class WalletPayment implements PaymentMethod {
    public void pay(double amount) { System.out.println("Paid ₹" + amount + " from wallet"); }
}

class Checkout {
    void complete(PaymentMethod method, double total) {
        method.pay(total);        // which pay()? decided at runtime by the real object
    }
}

checkout.complete(new UpiPayment(), 499);    // via UPI
checkout.complete(new CardPayment(), 499);   // by card
```
`Checkout` never changes when a new payment type is added. That's the **Open/Closed principle**, and it's the main practical value of polymorphism.

### What is NOT polymorphic

- **Fields:** resolved by reference type.
- **static methods:** hidden, not overridden; resolved by reference type.
- **private** and **final** methods: can't be overridden, bound statically.
```java
class A { String name = "A"; static String s() { return "A"; } }
class B extends A { String name = "B"; static String s() { return "B"; } }
A ref = new B();
ref.name;   // "A"  (field: reference type)
ref.s();    // "A"  (static: reference type)
```

### Polymorphism with collections and generics

```java
List<Shape> shapes = List.of(new Circle(2), new Square(3), new Triangle(3, 4));
double total = shapes.stream().mapToDouble(Shape::area).sum();
```
One loop, any mix of shapes.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Polymorphism** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Polymorphism** locally.
- Copying a snippet from the internet without checking how **Polymorphism** behaves under real production load.

## Interview corner

<details><summary>Types of polymorphism in Java?</summary>
Compile-time via method overloading and runtime via method overriding (dynamic dispatch). Generics give a form of parametric polymorphism.
</details>

<details><summary>Can we achieve runtime polymorphism with data members?</summary>
No. Fields are resolved by the reference type; only instance methods are dynamically dispatched.
</details>

<details><summary>Is static method overriding possible?</summary>
No, it's method hiding. The method called depends on the reference type.
</details>

<details><summary>What is upcasting and why is it needed for runtime polymorphism?</summary>
Referring to a child object through a parent type. It lets one piece of code work with any subtype while the JVM still calls the child's overridden methods.
</details>

## Quick revision

- **What it is:** Polymorphism = "many forms": one name or one reference type, different behaviour depending on the arguments (compile time) or on the actual object (runtime).
- **Fields:** resolved by reference type.
- **static methods:** hidden, not overridden; resolved by reference type.
- **private** and **final** methods: can't be overridden, bound statically.
- **Watch out:** Skipping the basics of Polymorphism and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| | Compile-time (static) | Runtime (dynamic) |
|---|---|---|
| Mechanism | **Method overloading** | **Method overriding** |
| Decided by | Compiler, from reference/argument types | JVM, from the actual object's class |
| Also called | Static binding / early binding | Dynamic dispatch / late binding |
| Example | `print(int)` vs `print(String)` | `Shape s = new Circle(); s.area();` |

</details>
