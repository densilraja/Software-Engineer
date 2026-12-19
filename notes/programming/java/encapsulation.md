# Encapsulation & Access Modifiers

> **Level:** Beginner · Encapsulation = keep an object's data private and expose only safe operations, so the object can protect its own invariants (rules that must always be true).

## In one line

Encapsulation = keep an object's data private and expose only safe operations, so the object can protect its own invariants (rules that must always be true).

## Real-life analogy

Encapsulation is like an ATM machine. You press buttons to withdraw cash or check balance, and the bank checks your PIN. You can never reach inside and grab notes directly.

## Why it exists

- **Without it:** Without **Encapsulation & Access Modifiers**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Encapsulation = keep an object's data private and expose only safe operations, so the object can protect its own invariants (rules that must always be true).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Valid withdrawal**

1. **Caller** → **withdraw()** (`withdraw(200)`): Outside code can only use the public methods the class chooses to expose.
2. **withdraw()** → **Validation** (`check rules`): The method enforces the invariants: amount must be positive and not exceed the balance.
3. **Validation** → **balance** (`balance -= 200`): Only after validation is the private field changed.
4. **Caller** → **getBalance()** (`getBalance()`): Reading is allowed through a getter…
5. **balance** → **getBalance()** (`300.0`): …which returns a value, never a way to modify the field.

**Rule violation**

6. **Caller** → **withdraw()** (`withdraw(-5000)`): A caller passes an invalid amount.
7. **withdraw()** → **Validation** (`check rules`): Validation runs first.
8. **Validation** → **Caller** (`IllegalArgumentException`): The object refuses.

**Direct field access**

9. **Bad caller** → **Compiler** (`account.balance = -5000`): Someone tries to set the field directly.
10. **Compiler** (`compile error`): Private fields are invisible outside the class, so this doesn't even compile.

## Small example

```java
public final class Order {
    private final List<Item> items;
    public Order(List<Item> items) { this.items = List.copyOf(items); }   // copy in
    public List<Item> getItems()  { return items; }                       // already unmodifiable
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Without vs with encapsulation

```java
// ❌ Anyone can break the rules
class Account { public double balance; }
account.balance = -5000;          // nothing stops this

// ✅ The object guards its state
public class Account {
    private double balance;                       // hidden

    public void withdraw(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("amount must be positive");
        if (amount > balance) throw new InsufficientFundsException();
        balance -= amount;                        // only changes through validated paths
    }
    public double getBalance() { return balance; } // read-only view
}
```

### Getters and setters are not automatically encapsulation

Blindly generating a setter for every field just recreates public fields. Expose **behaviour** (`withdraw`, `deposit`, `changeEmail`) instead of raw setters, and only add setters that validate.

```java
public void setEmail(String email) {
    if (!email.contains("@")) throw new IllegalArgumentException("invalid email");
    this.email = email.toLowerCase();
}
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- **Flexibility:** change internal representation (e.g. store paise as `long` instead of `double`) without breaking callers.
- Skipping the basics of **Encapsulation & Access Modifiers** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Encapsulation & Access Modifiers** locally.

## Interview corner

<details><summary>What is encapsulation and how is it achieved?</summary>
Bundling data with the methods that operate on it and restricting direct access: private fields, public methods that validate.
</details>

<details><summary>Difference between protected and default access?</summary>
Default is visible only within the package. Protected adds access from subclasses in other packages.
</details>

<details><summary>Can we access private fields from outside?</summary>
Not in normal code. Reflection can (setAccessible), which is how frameworks work, but the module system can restrict it.
</details>

<details><summary>Is a class with all getters and setters encapsulated?</summary>
Only technically. If setters accept anything, invariants aren't protected; real encapsulation exposes validated behaviour.
</details>

## Quick revision

- **What it is:** Encapsulation = keep an object's data private and expose only safe operations, so the object can protect its own invariants (rules that must always be true).
- Top-level classes can only be `public` or package-private.
- **Rule of thumb:** make everything as private as possible; widen only when needed.
- When overriding, you can't make a method **more** restrictive (`public` → `protected` won't compile).
- **Data integrity:** invariants can't be broken.

<details><summary>Quick comparison table (extra reference)</summary>

| Modifier | Same class | Same package | Subclass (other package) | Everywhere |
|---|---|---|---|---|
| `private` | ✓ | ✗ | ✗ | ✗ |
| *default* (no keyword, package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ (through inheritance) | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

</details>
