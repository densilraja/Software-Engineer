# Prototype

> **Level:** Intermediate · Prototype creates new objects by copying an existing, already configured object instead of building one from scratch.

## In one line

Prototype means "make me another one just like this", then change only what's different.

## Real-life analogy

A wedding invitation. The designer makes one perfect card, then the printer copies it 500 times and only the guest's name changes on each one.

## Why it exists

- **Without it:** every new coupon, report or game unit is built step by step, loading the same rules from the database each time.
- **With it:** you keep a configured template and copy it, which is faster and keeps all copies consistent.

## How it works

Each numbered step below matches one move in the animation above.

1. **CampaignService** → **Prototype registry** (`get("diwali")`): The service looks up a ready-made template instead of building a coupon from scratch.
2. **Prototype registry** → **Coupon template** (`template`): The template already has all its rules and limits set.
3. **Coupon template** → **Coupon copy** (`copy()`): A copy is made through a copy constructor. It costs far less than loading all rules from the database again.
4. **Coupon copy** (`setCode("DIWALI-7Q2")`): Only the fields that differ are changed on the copy.
5. **Coupon copy** → **Shared list** (`shallow copy shares list`): If the copy is shallow, changing its excluded categories also changes the template. Deep-copy mutable fields.

## Small example

A copy constructor with a deep copy of the mutable list.

```java
import java.util.*;

class Coupon {
    String code;
    int percentOff;
    List<String> excludedCategories;

    Coupon(String code, int percentOff, List<String> excluded) {
        this.code = code; this.percentOff = percentOff; this.excludedCategories = excluded;
    }

    // copy constructor: deep copies the list
    Coupon(Coupon other) {
        this(other.code, other.percentOff, new ArrayList<>(other.excludedCategories));
    }

    Coupon copy() { return new Coupon(this); }
}

public class Main {
    public static void main(String[] args) {
        Coupon template = new Coupon("DIWALI", 20, new ArrayList<>(List.of("gold")));
        Coupon c1 = template.copy();
        c1.code = "DIWALI-7Q2";
        c1.excludedCategories.add("electronics");

        System.out.println(template.code + " " + template.excludedCategories);
        System.out.println(c1.code + " " + c1.excludedCategories);
    }
}
```

**Expected output:**

```text
DIWALI [gold]
DIWALI-7Q2 [gold, electronics]
```

The template is unchanged because the list was deep-copied.

## Hands-on: more code and commands

### Shallow vs deep copy

```java
Coupon shallow = new Coupon(template.code, template.percentOff, template.excludedCategories); // shares the list
shallow.excludedCategories.add("travel");
System.out.println(template.excludedCategories);   // [gold, travel]  (template changed!)
```

| Copy | Primitives and immutable fields (String, Integer) | Mutable fields (List, Date, custom objects) |
|---|---|---|
| Shallow | copied | the **same** object is shared |
| Deep | copied | new copies are made |

### A prototype registry

```java
public class CouponTemplates {
    private final Map<String, Coupon> templates = new ConcurrentHashMap<>();

    public void register(String name, Coupon prototype) { templates.put(name, prototype); }

    public Coupon create(String name, String code) {
        Coupon c = Optional.ofNullable(templates.get(name))
            .orElseThrow(() -> new IllegalArgumentException("no template " + name))
            .copy();
        c.code = code;
        return c;
    }
}
```

### Why not `Cloneable`?

`Object.clone()` is shallow by default, skips constructors, needs a cast, throws a checked `CloneNotSupportedException`, and `Cloneable` has no `clone()` method of its own. Joshua Bloch's advice in *Effective Java*: prefer a **copy constructor** or a static **copy factory** (`Coupon.copyOf(c)`). Records and immutable objects often remove the need entirely: use "wither" methods that return a changed copy.

```java
record Address(String city, String pin) {
    Address withCity(String c) { return new Address(c, pin); }
}
```

### Spring prototype scope

```java
@Component
@Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
class ReportBuilder { /* new instance every time it is requested */ }
```

This is related in spirit (a fresh object per request) but Spring creates it through the constructor, not by copying.

## Real project use

Coupon and campaign templates, report and email templates, default configuration objects copied per tenant, game units in level editors, and test fixtures (`aValidOrder().copy()` with one field changed).

## Common mistakes

- Shallow copying an object that contains mutable collections, then changing the copy and corrupting the template.
- Relying on `clone()` for classes with final fields or deep graphs.
- Copying objects that hold resources (DB connections, threads) which should never be duplicated.

## Interview corner

<details><summary>What is the difference between shallow and deep copy?</summary>
A shallow copy copies field values, so mutable objects referenced by fields are shared between original and copy. A deep copy also copies those referenced objects, so changes to the copy never affect the original.
</details>

<details><summary>Why is Cloneable considered broken?</summary>
It is a marker interface without a clone method, Object.clone() is protected and shallow, it bypasses constructors, it doesn't work well with final fields and it throws a checked exception. Copy constructors or copy factories are clearer and safer.
</details>

<details><summary>When is Prototype useful?</summary>
When creating an object is expensive or complex (many settings, loaded data) and you need many similar objects that differ in a few fields.
</details>

## Quick revision

- **Purpose:** create objects by copying a configured template.
- **Shallow copy:** shares mutable fields; **deep copy** duplicates them.
- **Prefer:** copy constructors or copy factories over `Cloneable`.
- **Registry:** map of named templates that hand out copies.
- **Immutables:** records with "wither" methods often remove the need.
