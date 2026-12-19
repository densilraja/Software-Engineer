# Shallow Copy vs Deep Copy

> **Level:** Intermediate · A shallow copy creates a new outer object but shares the inner (referenced) objects with the original.

## In one line

A shallow copy creates a new outer object but shares the inner (referenced) objects with the original.

## Real-life analogy

Shallow copy is giving your roommate a spare key to the same almirah: if they eat your biscuits, yours are gone too. Deep copy is buying a second almirah with its own biscuits.

## Why it exists

- **Without it:** Without **Shallow Copy vs Deep Copy**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A shallow copy creates a new outer object but shares the inner (referenced) objects with the original.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Shallow copy (clone)**

1. **e1** → **Employee (original)** (`e1`): E1 refers to an Employee that references an Address and a skills list.
2. **Employee (original)** → **Employee (copy)** (`super.clone()`): Object.clone() creates a NEW Employee and copies each field value.
3. **Employee (copy)** → **Address** (`same Address ref`): The address field holds a reference, so the copy points to the SAME Address object.
4. **Employee (copy)** → **List skills** (`same List ref`): Same for the skills list: shared.
5. **e2** → **Employee (copy)** (`e2.address.city = "Delhi"`): Changing the city through the copy…
6. **Employee (copy)** → **Address** (`city = Delhi`): …changes the one shared Address.
7. **Address** → **Employee (original)** (`e1 sees Delhi!`): The original now says Delhi too.
8. **Employee (copy)** (`e2.name = "Ravi"`): Reassigning a field of the copy itself (name) does NOT affect the original.

**Deep copy**

9. **Employee (original)** → **Employee (copy)** (`new Employee(e1)`): A copy constructor builds a new Employee…
10. **Employee (copy)** → **Address (new)** (`new Address("Pune")`): …AND a new Address with the same values, so nothing mutable is shared.
11. **e2** → **Employee (copy)** (`e2.address.city = "Delhi"`): Now change the copy's city…
12. **Address (new)** (`city = Delhi`): …only the copy's own Address changes.
13. **Address** → **Employee (original)** (`still Pune`): The original is untouched.

## Small example

```java
@Override
protected Employee clone() throws CloneNotSupportedException {
    return (Employee) super.clone();          // Object.clone(): field-by-field copy
}

Employee e1 = new Employee("Asha", new Address("Pune"), new ArrayList<>(List.of("Java")));
Employee e2 = e1.clone();

e2.name = "Ravi";                 // only e2 changes (field reassigned)
e2.address.city = "Delhi";        // ❗ e1.address.city is ALSO "Delhi" (shared Address)
e2.skills.add("AWS");             // ❗ e1.skills also contains "AWS" (shared list)
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### The setup

```java
class Address {
    String city;
    Address(String city) { this.city = city; }
}

class Employee implements Cloneable {
    String name;            // immutable String: sharing is harmless
    Address address;        // mutable object: sharing is the danger
    List<String> skills;    // mutable collection: same danger

    Employee(String name, Address address, List<String> skills) { … }
}
```

### Reference copy (not a copy at all)

```java
Employee e2 = e1;          // ONE object, two references
```

### Deep copy

```java
// Option 1: deep clone()
@Override
protected Employee clone() throws CloneNotSupportedException {
    Employee copy = (Employee) super.clone();
    copy.address = new Address(address.city);       // new inner object
    copy.skills  = new ArrayList<>(skills);         // new list (elements are immutable Strings)
    return copy;
}

// Option 2 (preferred): copy constructor
Employee(Employee other) {
    this.name = other.name;
    this.address = new Address(other.address.city);
    this.skills = new ArrayList<>(other.skills);
}

// Option 3: serialization round-trip (Jackson / Java serialization): deep but slow
Employee copy = mapper.readValue(mapper.writeValueAsString(e1), Employee.class);
```
After a deep copy, `e2.address.city = "Delhi"` leaves `e1` untouched.

### Collections are shallow too

```java
List<Address> copy = new ArrayList<>(original);   // new list, SAME Address objects
List<Address> copy2 = List.copyOf(original);       // unmodifiable list, still same Address objects
```
To deep-copy: `original.stream().map(a -> new Address(a.city)).toList()`.

### Avoid the problem entirely: immutability

If `Address` is immutable (a `record`), sharing it is safe and a shallow copy *is* enough. Immutable objects never need defensive or deep copies.
```java
record Address(String city) {}
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- `Cloneable` is a marker interface with no `clone()` method; forgetting it throws `CloneNotSupportedException`.
- Skipping the basics of **Shallow Copy vs Deep Copy** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Shallow Copy vs Deep Copy** locally.

## Interview corner

<details><summary>Is Object.clone() shallow or deep?</summary>
Shallow. It copies field values, so reference fields point to the same objects.
</details>

<details><summary>How do you implement a deep copy?</summary>
Copy constructors or clone() overrides that create new instances of every mutable referenced object (recursively), or serialize/deserialize.
</details>

<details><summary>Does new ArrayList<>(list) deep copy?</summary>
No. It creates a new list containing the same element references.
</details>

<details><summary>Why is a shallow copy fine for String fields?</summary>
Strings are immutable, so sharing them can't cause one copy to see the other's changes.
</details>

<details><summary>What does Cloneable do?</summary>
It's a marker interface: Object.clone() checks it and throws CloneNotSupportedException if absent.
</details>

## Quick revision

- **What it is:** A shallow copy creates a new outer object but shares the inner (referenced) objects with the original.
- `Cloneable` is a marker interface with no `clone()` method; forgetting it throws `CloneNotSupportedException`.
- Doesn't call constructors, so validation is skipped.
- Doesn't work with `final` fields that need new values.
- Returns `Object`, needs casting, throws a checked exception.

<details><summary>Quick comparison table (extra reference)</summary>

| | Shallow copy | Deep copy |
|---|---|---|
| Outer object | New | New |
| Referenced objects | **Shared** | **Duplicated** recursively |
| Speed / memory | Fast, cheap | Slower, more memory |
| Risk | Changes leak between copies | None (independent) |
| Default `Object.clone()` | Shallow | - |
| Fine when | Inner objects are immutable | Inner objects are mutable |

</details>
