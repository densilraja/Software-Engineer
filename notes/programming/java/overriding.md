# Method Overriding

> **Overriding** = a subclass provides its own implementation of a method that it inherits, with the **same signature**. Which version runs is decided at **runtime** by the actual object: runtime polymorphism / dynamic dispatch.

## Example
```java
class Notification {
    void send(String msg) { System.out.println("Generic: " + msg); }
}
class EmailNotification extends Notification {
    @Override
    void send(String msg) { System.out.println("Email: " + msg); }
}
class SmsNotification extends Notification {
    @Override
    void send(String msg) {
        super.send(msg);                       // optionally reuse the parent version
        System.out.println("SMS: " + msg);
    }
}

Notification n = new SmsNotification();       // reference type: Notification
n.send("OTP 4821");                           // runs SmsNotification.send → runtime decision
```

## Rules for a valid override
| Rule | Detail |
|---|---|
| Same name and parameter list | Otherwise it's an overload, not an override |
| Return type | Same, or a **subtype** (covariant return): parent returns `Animal`, child may return `Dog` |
| Access | Same or **wider** (`protected` → `public` ok; `public` → `protected` ❌) |
| Checked exceptions | Same, narrower, or none. Can't add new/broader checked exceptions. Unchecked are free |
| Can't override | `final` methods, `static` methods (hidden instead), `private` methods (not visible), constructors |
| Instance method only | Overriding is about objects |

## Always use `@Override`
```java
class Money {
    @Override
    public boolean equals(Money other) { … }   // ❌ compile error thanks to @Override
}
```
Without the annotation this silently becomes an **overload** of `equals(Object)` and `HashSet` would ignore it. `@Override` makes the compiler verify you really override something.

## Covariant return type
```java
class AnimalShelter { Animal adopt() { … } }
class DogShelter extends AnimalShelter {
    @Override Dog adopt() { … }       // Dog is a subtype of Animal: allowed
}
```

## Overriding vs hiding vs overloading
| | Overriding | Hiding | Overloading |
|---|---|---|---|
| Applies to | Instance methods | static methods / fields | Any methods |
| Signature | Same | Same | Different params |
| Resolved | Runtime (object type) | Compile time (reference type) | Compile time (argument types) |

## How dispatch works
`invokevirtual` looks up the method in the object's class's vtable; if the subclass overrides it, that entry points to the subclass code. `super.send()` uses `invokespecial` to call the parent version directly.

## Calling overridable methods from constructors: a trap
```java
class Base {
    Base() { init(); }               // calls the overridden version!
    void init() { }
}
class Derived extends Base {
    private List<String> items = new ArrayList<>();
    @Override void init() { items.add("x"); }   // NPE: items not initialised yet
}
```

## Real-world view
- Overriding `toString()`, `equals()`, `hashCode()` on domain classes.
- Template Method: framework calls your overrides (`OncePerRequestFilter.doFilterInternal`, `Thread.run`).
- Custom exceptions overriding `getMessage()`.

## Interview questions
<details><summary>Can we override a static method?</summary>
No. Declaring the same static method in a child hides the parent's; the reference type decides which runs.
</details>
<details><summary>Can we override a private or final method?</summary>
No. Private methods aren't visible to the child (a same-named method is a new method); final methods explicitly forbid overriding.
</details>
<details><summary>Can an overriding method throw a broader checked exception?</summary>
No. It may throw the same, a subclass, or no checked exception, so callers using the parent type stay correct. Unchecked exceptions are unrestricted.
</details>
<details><summary>Can we reduce visibility when overriding?</summary>
No, only keep or widen it, otherwise code using the parent reference could lose access (Liskov substitution).
</details>
<details><summary>How do you call the parent's overridden method?</summary>
super.methodName(args) from inside the child.
</details>

## Quick recap
Same signature in a subclass · runtime dispatch by object type · covariant returns, same-or-wider access, same-or-narrower checked exceptions · not for static/private/final · always add `@Override`.
