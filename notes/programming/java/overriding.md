# Method Overriding

> **Level:** Beginner · Overriding = a subclass provides its own implementation of a method that it inherits, with the same signature.

## In one line

Overriding = a subclass provides its own implementation of a method that it inherits, with the same signature.

## Real-life analogy

Overriding is like your family's chai recipe. Your grandma has a default recipe (milk + tea + sugar), and you keep the same name 'makeChai' but add ginger.

## Why it exists

- **Without it:** Without **Method Overriding**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Overriding = a subclass provides its own implementation of a method that it inherits, with the same signature.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Runtime dispatch**

1. **Caller** → **JVM** (`n.send("OTP")`): The reference type is Notification, but the object is an EmailNotification.
2. **JVM** → **EmailNotification** (`object's class first`): At runtime the JVM checks the actual object's class.
3. **EmailNotification** → **Console** (`Email: OTP 4821`): …so its version runs, not the parent's.
4. **Caller** → **JVM** (`n = new SmsNotification()`): Same variable, different object.
5. **JVM** → **SmsNotification** (`SmsNotification.send`): Dispatch goes to the SMS override.
6. **SmsNotification** → **Notification** (`super.send(msg)`): The override can reuse the parent behaviour with super.
7. **Notification** → **Console** (`Generic: OTP 4821`): Parent version prints first…
8. **SmsNotification** → **Console** (`SMS: OTP 4821`): …then the child adds its own behaviour.

**Override rules**

9. **EmailNotification** → **Compiler** (`protected send()`): Reducing visibility from public to protected is rejected: code using the parent type could lose access.
10. **EmailNotification** → **Compiler** (`throws Exception`): Adding a broader checked exception is rejected.
11. **EmailNotification** → **Compiler** (`send(Object o)`): Different parameter type = an OVERLOAD, not an override.
12. **EmailNotification** → **Compiler** (`Dog adopt()`): Returning a subtype of the parent's return type is allowed (covariant return).

## Small example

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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Example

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

### Always use `@Override`

```java
class Money {
    @Override
    public boolean equals(Money other) { … }   // ❌ compile error thanks to @Override
}
```
Without the annotation this silently becomes an **overload** of `equals(Object)` and `HashSet` would ignore it. `@Override` makes the compiler verify you really override something.

### Covariant return type

```java
class AnimalShelter { Animal adopt() { … } }
class DogShelter extends AnimalShelter {
    @Override Dog adopt() { … }       // Dog is a subtype of Animal: allowed
}
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Method Overriding** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Method Overriding** locally.
- Copying a snippet from the internet without checking how **Method Overriding** behaves under real production load.

## Interview corner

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

## Quick revision

- **What it is:** Overriding = a subclass provides its own implementation of a method that it inherits, with the same signature.
- Overriding `toString()`, `equals()`, `hashCode()` on domain classes.
- Template Method: framework calls your overrides (`OncePerRequestFilter.doFilterInternal`, `Thread.run`).
- Custom exceptions overriding `getMessage()`.
- **Watch out:** Skipping the basics of Method Overriding and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Rule | Detail |
|---|---|
| Same name and parameter list | Otherwise it's an overload, not an override |
| Return type | Same, or a **subtype** (covariant return): parent returns `Animal`, child may return `Dog` |
| Access | Same or **wider** (`protected` → `public` ok; `public` → `protected` ❌) |
| Checked exceptions | Same, narrower, or none. Can't add new/broader checked exceptions. Unchecked are free |
| Can't override | `final` methods, `static` methods (hidden instead), `private` methods (not visible), constructors |
| Instance method only | Overriding is about objects |

</details>
