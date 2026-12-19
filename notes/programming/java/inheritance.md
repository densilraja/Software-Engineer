# Inheritance

> **Level:** Beginner · Inheritance lets a class (subclass/child) acquire the fields and methods of another (superclass/parent) with extends, modelling an IS-A relationship: a Car is a Vehicle.

## In one line

Inheritance lets a class (subclass/child) acquire the fields and methods of another (superclass/parent) with extends, modelling an IS-A relationship: a Car is a Vehicle.

## Real-life analogy

Inheritance is like a basic smartphone and a Pro smartphone. The Pro model gets calling, camera, and Wi-Fi for free, and only adds its extra zoom lens.

## Why it exists

- **Without it:** Without **Inheritance**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Inheritance lets a class (subclass/child) acquire the fields and methods of another (superclass/parent) with extends, modelling an IS-A relationship: a Car is a Vehicle.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Method lookup**

1. **Caller** → **Car extends Vehicle** (`c.accelerate(40)`): The JVM looks for accelerate() in the object's actual class first.
2. **Car extends Vehicle** (`not in Car`): Car doesn't declare accelerate()…
3. **Car extends Vehicle** → **Vehicle** (`go up to parent`): …so lookup continues in the superclass.
4. **Vehicle** (`found accelerate()`): Inherited behaviour: Car reuses Vehicle's code without rewriting it.
5. **Caller** → **Car extends Vehicle** (`c.describe()`): Now a method Car overrides.
6. **Car extends Vehicle** (`found in Car`): The child's version wins: "Car KA-01 with 5 seats".
7. **Caller** → **Car extends Vehicle** (`c.hashCode()`): A method neither Car nor Vehicle declares…
8. **Car extends Vehicle** → **Vehicle** (`not here`): …isn't in Vehicle either…
9. **Vehicle** → **Object** (`found in Object`): Every class ultimately extends java.lang.Object.
10. **Object** → **Result** (`returns`): The chain is Car → Vehicle → Object.

**Construction chain**

11. **Caller** → **Car extends Vehicle** (`new Car("KA-01", 5)`): Constructing a Car…
12. **Car extends Vehicle** → **Vehicle** (`super(number)`): …first constructs the Vehicle part…
13. **Vehicle** → **Object** (`super()`): …which first constructs the Object part.
14. **Object** → **Vehicle** (`done`): Then Vehicle's constructor body sets number.
15. **Vehicle** → **Car extends Vehicle** (`done`): Then Car's body sets seats.

**Hierarchical + upcast**

16. **Caller** → **Vehicle** (`Vehicle v = new Bike()`): A parent reference can hold any child object (upcasting).
17. **Vehicle** → **Bike extends Vehicle** (`v.describe()`): The call is dispatched to the actual object's class: Bike.
18. **Bike extends Vehicle** → **Result** (`"Bike KA-09"`): Same call, different behaviour per subclass.
19. **Caller** → **Car extends Vehicle** (`v.openSunroof()`): Compile error: the reference type Vehicle has no openSunroof().

## Small example

```java
Vehicle v = new Car("KA-01", 5);   // upcast: always safe, implicit
v.describe();                      // runs Car's version (runtime polymorphism)
// v.openSunroof();                // ❌ compile error: reference type is Vehicle

if (v instanceof Car car) {        // pattern matching (Java 16+)
    car.openSunroof();             // safe downcast
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Basic example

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

### Complete runnable example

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

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Inheritance** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Inheritance** locally.
- Copying a snippet from the internet without checking how **Inheritance** behaves under real production load.

## Interview corner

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

## Quick revision

- **What it is:** Inheritance lets a class (subclass/child) acquire the fields and methods of another (superclass/parent) with extends, modelling an IS-A relationship: a Car is a Vehicle.
- `final class String` → cannot be extended.
- `final` method → cannot be overridden.
- `sealed` classes (Java 17) → only listed subclasses allowed: `sealed class Shape permits Circle, Square`.
- Framework base classes: `extends RuntimeException` for custom exceptions, `extends OncePerRequestFilter` in Spring Security.

<details><summary>Quick comparison table (extra reference)</summary>

| Inherited | Not inherited |
|---|---|
| `public` and `protected` members | Constructors |
| Package-private members (same package only) | `private` members (they exist in the object but aren't accessible) |
| Static members (accessible, but *hidden*, not overridden) | |

</details>
