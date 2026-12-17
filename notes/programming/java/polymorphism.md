# Polymorphism

> **Polymorphism** = "many forms": one name or one reference type, different behaviour depending on the arguments (compile time) or on the actual object (runtime).

## Two kinds
| | Compile-time (static) | Runtime (dynamic) |
|---|---|---|
| Mechanism | **Method overloading** | **Method overriding** |
| Decided by | Compiler, from reference/argument types | JVM, from the actual object's class |
| Also called | Static binding / early binding | Dynamic dispatch / late binding |
| Example | `print(int)` vs `print(String)` | `Shape s = new Circle(); s.area();` |

## Runtime polymorphism in action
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

## How dynamic dispatch works
Each class has a **virtual method table (vtable)**: a list of pointers to its method implementations. A call like `method.pay()` compiles to `invokeinterface`/`invokevirtual`; at runtime the JVM looks up `pay` in the **actual object's** table. The JIT often optimises this (inline caching) so it's nearly free.

## What is NOT polymorphic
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

## Polymorphism with collections and generics
```java
List<Shape> shapes = List.of(new Circle(2), new Square(3), new Triangle(3, 4));
double total = shapes.stream().mapToDouble(Shape::area).sum();
```
One loop, any mix of shapes.

## Replacing if-else chains
```java
// ❌ breaks every time a new type appears
if (type.equals("UPI")) … else if (type.equals("CARD")) … else if …

// ✅ Map of strategies, chosen polymorphically
Map<String, PaymentMethod> methods = Map.of("UPI", new UpiPayment(), "CARD", new CardPayment());
methods.get(type).pay(total);
```

## Real-world view
Spring injects `List<PaymentMethod>` with every implementation bean; `JpaRepository` proxies, `HandlerInterceptor`s, `Comparator`s, and JDBC `Connection` implementations from different drivers are all runtime polymorphism.

## Interview questions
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

## Quick recap
Overloading = compile-time · overriding = runtime · reference type decides what you *can* call, object type decides *which version* runs · fields and statics aren't polymorphic · use it to remove type-switches.
