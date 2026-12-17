# Encapsulation & Access Modifiers

> **Encapsulation** = keep an object's data private and expose only safe operations, so the object can **protect its own invariants** (rules that must always be true).

## Without vs with encapsulation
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

## Access modifiers
| Modifier | Same class | Same package | Subclass (other package) | Everywhere |
|---|---|---|---|---|
| `private` | ✓ | ✗ | ✗ | ✗ |
| *default* (no keyword, package-private) | ✓ | ✓ | ✗ | ✗ |
| `protected` | ✓ | ✓ | ✓ (through inheritance) | ✗ |
| `public` | ✓ | ✓ | ✓ | ✓ |

- Top-level classes can only be `public` or package-private.
- **Rule of thumb:** make everything as private as possible; widen only when needed.
- When overriding, you can't make a method **more** restrictive (`public` → `protected` won't compile).

## Getters and setters are not automatically encapsulation
Blindly generating a setter for every field just recreates public fields. Expose **behaviour** (`withdraw`, `deposit`, `changeEmail`) instead of raw setters, and only add setters that validate.

```java
public void setEmail(String email) {
    if (!email.contains("@")) throw new IllegalArgumentException("invalid email");
    this.email = email.toLowerCase();
}
```

## Defensive copies for mutable fields
```java
public final class Order {
    private final List<Item> items;
    public Order(List<Item> items) { this.items = List.copyOf(items); }   // copy in
    public List<Item> getItems()  { return items; }                       // already unmodifiable
}
```
Without the copy, a caller could keep a reference to the list and change the order's items from outside.

## Benefits
- **Data integrity:** invariants can't be broken.
- **Flexibility:** change internal representation (e.g. store paise as `long` instead of `double`) without breaking callers.
- **Easier debugging:** state changes happen in a few known methods.
- **Security and thread-safety:** fewer places can mutate shared state.

## Encapsulation vs abstraction
| Encapsulation | Abstraction |
|---|---|
| *Hiding data*; how the object protects its state | *Hiding complexity*; what the object does, not how |
| Achieved with access modifiers | Achieved with interfaces / abstract classes |

## Real-world view
JPA entities, DTOs and domain objects: keep fields private, expose intention-revealing methods (`order.cancel()`), and validate in constructors. Lombok's `@Getter` is fine; think twice before `@Setter` and `@Data` on domain objects.

## Interview questions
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

## Quick recap
Private state · public behaviour · validate on every change · defensive copies for mutable inputs/outputs · least privilege for every member.
