# Shallow Copy vs Deep Copy

> A **shallow copy** creates a new outer object but **shares** the inner (referenced) objects with the original. A **deep copy** duplicates the outer object **and everything it references**, so the two are fully independent.

## The setup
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

## Reference copy (not a copy at all)
```java
Employee e2 = e1;          // ONE object, two references
```

## Shallow copy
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
Primitives and references are copied **by value**: the copy gets the same *references*, so both objects point to the same `Address` and `List`.

## Deep copy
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

## Comparison
| | Shallow copy | Deep copy |
|---|---|---|
| Outer object | New | New |
| Referenced objects | **Shared** | **Duplicated** recursively |
| Speed / memory | Fast, cheap | Slower, more memory |
| Risk | Changes leak between copies | None (independent) |
| Default `Object.clone()` | Shallow | — |
| Fine when | Inner objects are immutable | Inner objects are mutable |

## Collections are shallow too
```java
List<Address> copy = new ArrayList<>(original);   // new list, SAME Address objects
List<Address> copy2 = List.copyOf(original);       // unmodifiable list, still same Address objects
```
To deep-copy: `original.stream().map(a -> new Address(a.city)).toList()`.

## The problems with `clone()`
- `Cloneable` is a marker interface with no `clone()` method; forgetting it throws `CloneNotSupportedException`.
- Doesn't call constructors, so validation is skipped.
- Doesn't work with `final` fields that need new values.
- Returns `Object`, needs casting, throws a checked exception.
**Effective Java Item 13:** prefer **copy constructors** or **static factory** copies (`Employee.copyOf(e)`).

## Avoid the problem entirely: immutability
If `Address` is immutable (a `record`), sharing it is safe and a shallow copy *is* enough. Immutable objects never need defensive or deep copies.
```java
record Address(String city) {}
```

## Real-world view
- **Defensive copies** in constructors/getters (`List.copyOf(items)`) so callers can't change your object's internals.
- Copying a JPA entity or DTO before modification (e.g. "duplicate order" feature) needs a deep copy of line items.
- Prototype pattern clones a pre-configured object.

## Interview questions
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

## Quick recap
`b = a` → same object · shallow → new outer, shared inner · deep → everything new · `clone()` is shallow by default · prefer copy constructors · immutable inner objects make shallow copies safe.
