# Generics

> **Generics** let classes and methods work with **type parameters** (`List<T>`), so the compiler checks types for you and you don't need casts. At runtime the type arguments are **erased**.

## Before vs after generics
```java
// Before Java 5
List list = new ArrayList();
list.add("hello");
list.add(42);                         // allowed 😬
String s = (String) list.get(1);      // ClassCastException at runtime

// With generics
List<String> names = new ArrayList<>();   // diamond operator
names.add("hello");
names.add(42);                        // ❌ compile error: caught early
String first = names.get(0);          // no cast
```

## Generic class, interface and method
```java
public class Box<T> {
    private T value;
    public void put(T value) { this.value = value; }
    public T get() { return value; }
}

public interface Repository<T, ID> {
    Optional<T> findById(ID id);
    T save(T entity);
}

public final class Pair<K, V> {
    private final K key; private final V value;
    public Pair(K key, V value) { this.key = key; this.value = value; }
}

// Generic method: type parameter before the return type
public static <T> T firstOrDefault(List<T> list, T fallback) {
    return list.isEmpty() ? fallback : list.get(0);
}
String s = firstOrDefault(List.of("a"), "none");   // T inferred as String
```
Naming convention: `T` type, `E` element, `K`/`V` key/value, `R` result, `ID`.

## Bounded type parameters
```java
// T must be a Number (or subclass) → can call doubleValue()
public static <T extends Number> double sum(List<T> nums) {
    return nums.stream().mapToDouble(Number::doubleValue).sum();
}

// Multiple bounds: class first, then interfaces
<T extends Comparable<T> & Serializable> T max(List<T> list) { … }
```

## Wildcards and PECS
`List<Integer>` is **not** a subtype of `List<Number>` (generics are *invariant*). Wildcards add flexibility:
| Wildcard | Meaning | You can |
|---|---|---|
| `List<?>` | list of unknown type | read as `Object` |
| `List<? extends Number>` | Number or any subtype | **read** Numbers (Producer) |
| `List<? super Integer>` | Integer or any supertype | **add** Integers (Consumer) |

**PECS: Producer `extends`, Consumer `super`.**
```java
static void copy(List<? extends Number> src, List<? super Number> dest) {
    for (Number n : src) dest.add(n);
}
// JDK: Collections.copy(List<? super T> dest, List<? extends T> src)
//      Comparator<? super T> in sort methods
```

## Type erasure
- The compiler checks types, then **erases** them: `List<String>` and `List<Integer>` are both just `List` at runtime; bounds become the erased type (`T extends Number` → `Number`), and casts are inserted.
- Consequences:
  - `new T()`, `new T[10]`, `instanceof List<String>` → not allowed.
  - Can't overload `void f(List<String>)` and `void f(List<Integer>)` (same erasure).
  - No primitives as type arguments (`List<int>` ❌), so autoboxing happens.
  - Static fields can't use the class's `T`.
- Workaround for the type at runtime: pass a `Class<T>` (`mapper.readValue(json, Order.class)`) or a type token (`new TypeReference<List<Order>>() {}`).

## Raw types
`List list = new ArrayList();` disables type checks and produces warnings. Only exists for backwards compatibility; never use in new code.

## Real-world view
- `ResponseEntity<OrderDto>`, `JpaRepository<Order, Long>`, `Optional<User>`, `CompletableFuture<Order>`, `Map<String, List<Item>>`.
- Generic service base classes and API envelopes: `ApiResponse<T>(T data, List<Error> errors)`.

## Interview questions
<details><summary>What is type erasure?</summary>
Generic type information exists only at compile time; the compiler removes it, replacing type parameters with their bounds (or Object) and inserting casts.
</details>
<details><summary>Why is List&lt;Integer&gt; not a List&lt;Number&gt;?</summary>
If it were, you could add a Double to a list of Integers through the List&lt;Number&gt; reference. Generics are invariant for safety; use List&lt;? extends Number&gt; to read.
</details>
<details><summary>Explain PECS.</summary>
Use ? extends T when a structure produces T values you read, ? super T when it consumes T values you write.
</details>
<details><summary>Can you create a generic array?</summary>
Not directly (new T[] is illegal) because of erasure; use a List, or Array.newInstance with a Class&lt;T&gt;.
</details>

## Quick recap
Compile-time type safety, no casts · `<T extends X>` bounds · wildcards with PECS · invariance · erased at runtime → no `new T()`, no primitives · never use raw types.
