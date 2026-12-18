# Inheritance

> Inheritance lets a class (**subclass/child**) acquire the fields and methods of another (**superclass/parent**) with `extends`, modelling an **IS-A** relationship: a `Car` *is a* `Vehicle`.

## Basic example
```java
public class Vehicle {
    protected final String number;
    private int speed;

    public Vehicle(String number) { this.number = number; }
    public void accelerate(int delta) { speed += delta; }
    public int getSpeed() { return speed; }
    public String describe() { return "Vehicle " + number; }
}

public class Car extends Vehicle {
    private final int seats;

    public Car(String number, int seats) {
        super(number);                 // parent part initialised first
        this.seats = seats;
    }

    @Override
    public String describe() { return "Car " + number + " with " + seats + " seats"; }

    public void openSunroof() { … }    // child-specific behaviour
}

Car c = new Car("KA-01", 5);
c.accelerate(40);                      // inherited
c.describe();                          // overridden → "Car KA-01 with 5 seats"
```

## What is (and isn't) inherited
| Inherited | Not inherited |
|---|---|
| `public` and `protected` members | Constructors |
| Package-private members (same package only) | `private` members (they exist in the object but aren't accessible) |
| Static members (accessible, but *hidden*, not overridden) | |

Every class implicitly extends **`java.lang.Object`** (`toString`, `equals`, `hashCode`, `getClass`, `wait/notify`…).

## Types of inheritance
| Type | Java support |
|---|---|
| Single (`B extends A`) | ✓ |
| Multilevel (`C extends B extends A`) | ✓ |
| Hierarchical (`B`, `C` both extend `A`) | ✓ |
| Multiple (`C extends A, B`) | ✗ for classes (diamond problem) · ✓ via **interfaces** |
| Hybrid | Only through interfaces |

**Why no multiple class inheritance?** If `A` and `B` both define `run()`, which one does `C` get? Interfaces with default methods have the same issue, so Java forces you to override and choose: `A.super.run()`.

## Constructor chaining
Creating `new Car(...)` always constructs the `Vehicle` part first: `super(...)` is called (explicitly or implicitly) as the first statement of every constructor, all the way up to `Object()`.

## Upcasting and downcasting
```java
Vehicle v = new Car("KA-01", 5);   // upcast: always safe, implicit
v.describe();                      // runs Car's version (runtime polymorphism)
// v.openSunroof();                // ❌ compile error: reference type is Vehicle

if (v instanceof Car car) {        // pattern matching (Java 16+)
    car.openSunroof();             // safe downcast
}
```

## Preventing inheritance
- `final class String` → cannot be extended.
- `final` method → cannot be overridden.
- `sealed` classes (Java 17) → only listed subclasses allowed: `sealed class Shape permits Circle, Square`.

## When NOT to use inheritance
Inheritance is the tightest coupling in Java: the child depends on the parent's implementation details (*fragile base class problem*). Use it only for a true, stable IS-A relationship. For "uses" or "has" relationships, or just to reuse code, prefer **composition** (see the Composition page).

Classic mistake: `class Stack extends Vector` (Java's own!) exposes `add(index, e)`, breaking stack behaviour.

## Real-world view
- Framework base classes: `extends RuntimeException` for custom exceptions, `extends OncePerRequestFilter` in Spring Security.
- JPA: `@MappedSuperclass BaseEntity { id, createdAt, updatedAt }` shared by all entities.

## Complete runnable example
```java
// Bank.java: run with: java Bank.java
import java.util.List;

abstract class Account {                       // common state + behaviour
    protected final String id;
    protected long balance;

    Account(String id, long opening) { this.id = id; this.balance = opening; }

    void deposit(long amt) { balance += amt; }

    boolean withdraw(long amt) {               // template behaviour
        if (amt > available()) return false;
        balance -= amt;
        return true;
    }

    long available() { return balance; }       // hook subclasses can change
    abstract double monthlyInterestRate();

    @Override public String toString() { return getClass().getSimpleName() + "[" + id + ", " + balance + "]"; }
}

class SavingsAccount extends Account {
    SavingsAccount(String id, long opening) { super(id, opening); }       // must call super(...)
    @Override double monthlyInterestRate() { return 0.04 / 12; }
}

class CurrentAccount extends Account {
    private final long overdraft;
    CurrentAccount(String id, long opening, long overdraft) { super(id, opening); this.overdraft = overdraft; }
    @Override long available() { return balance + overdraft; }            // overrides the hook
    @Override double monthlyInterestRate() { return 0; }
}

public class Bank {
    public static void main(String[] args) {
        List<Account> accounts = List.of(new SavingsAccount("S1", 1000), new CurrentAccount("C1", 100, 500));
        for (Account a : accounts) {                                       // polymorphism via inheritance
            System.out.println(a + " withdraw 400 → " + a.withdraw(400) + " → " + a);
        }
        System.out.println(accounts.get(0) instanceof Account);            // true
    }
}
```
Output:
```text
SavingsAccount[S1, 1000] withdraw 400 → true → SavingsAccount[S1, 600]
CurrentAccount[C1, 100] withdraw 400 → true → CurrentAccount[C1, -300]
true
```

## Interview questions
<details><summary>Why doesn't Java support multiple inheritance of classes?</summary>
To avoid the diamond problem (ambiguous inherited implementations and state). Multiple inheritance of type is allowed through interfaces.
</details>
<details><summary>Are private members inherited?</summary>
They are part of the child object's memory but not accessible to the child's code. Access them through protected/public methods.
</details>
<details><summary>Can a constructor be inherited?</summary>
No. Each class declares its own constructors and calls the parent's with super(...).
</details>
<details><summary>What is the difference between IS-A and HAS-A?</summary>
IS-A is inheritance (Car is a Vehicle). HAS-A is composition/aggregation (Car has an Engine).
</details>
<details><summary>What is method hiding?</summary>
A static method with the same signature in the child hides the parent's. Which one runs depends on the reference type, not the object, because statics aren't polymorphic.
</details>

## Quick recap
`extends` = IS-A · single class inheritance, multiple via interfaces · `super()` runs first · upcast is safe, downcast needs a check · `final`/`sealed` restrict it · prefer composition when in doubt.
