# Generics

> **Level:** Intermediate · Generics let classes and methods work with type parameters (List), so the compiler checks types for you and you don't need casts.

## In one line

Generics let classes and methods work with type parameters (List), so the compiler checks types for you and you don't need casts.

## Real-life analogy

Generics are like labelling your kitchen jars 'Sugar' and 'Salt'. Without labels (`Object`), you might accidentally put salt into your chai at runtime.

## Why it exists

- **Without it:** Without **Generics**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Generics let classes and methods work with type parameters (List), so the compiler checks types for you and you don't need casts.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Compile time vs runtime**

1. **Source** → **javac** (`names.add("Asha")`): The compiler knows names holds Strings.
2. **javac** (`String ✓`): Type matches.
3. **Source** → **javac** (`names.add(42)`): Adding an Integer to a List…
4. **javac** → **Compile error** (`incompatible types`): …is caught at compile time instead of blowing up later with ClassCastException.
5. **javac** → **Bytecode** (`type erasure`): After checking, the compiler ERASES type arguments: List becomes plain List and a (String) cast is inserted at get().
6. **Bytecode** → **JVM at runtime** (`List`): At runtime List and List are the same class.

**PECS wildcards**

7. **List<Integer>** → **sum(List<? extends Number>)** (`pass List<Integer>`): Sum() only READS numbers, so it accepts ?
8. **sum(List<? extends Number>)** (`read as Number ✓`): Producer Extends: you can read Numbers, but you can't add to it (it might be a List).
9. **sum(List<? extends Number>)** → **List<Object>** (`addAll into ? super Integer`): A method that WRITES Integers takes List: List, List or List.
10. **List<Object>** (`add Integer ✓`): Consumer Super.

## Small example

```java
// T must be a Number (or subclass) → can call doubleValue()
public static <T extends Number> double sum(List<T> nums) {
    return nums.stream().mapToDouble(Number::doubleValue).sum();
}

// Multiple bounds: class first, then interfaces
<T extends Comparable<T> & Serializable> T max(List<T> list) { … }
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Before vs after generics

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

### Generic class, interface and method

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

### Wildcards and PECS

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

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- Skipping the basics of **Generics** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Generics** locally.
- Copying a snippet from the internet without checking how **Generics** behaves under real production load.

## Interview corner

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

## Quick revision

- **What it is:** Generics let classes and methods work with type parameters (List), so the compiler checks types for you and you don't need casts.
- The compiler checks types, then **erases** them: `List<String>` and `List<Integer>` are both just `List` at runtime; bounds become the erased type (`T extends Number` → `Number`), and casts are inserted.
- Workaround for the type at runtime: pass a `Class<T>` (`mapper.readValue(json, Order.class)`) or a type token (`new TypeReference<List<Order>>() {}`).
- `ResponseEntity<OrderDto>`, `JpaRepository<Order, Long>`, `Optional<User>`, `CompletableFuture<Order>`, `Map<String, List<Item>>`.
- Generic service base classes and API envelopes: `ApiResponse<T>(T data, List<Error> errors)`.

<details><summary>Quick comparison table (extra reference)</summary>

| Wildcard | Meaning | You can |
|---|---|---|
| `List<?>` | list of unknown type | read as `Object` |
| `List<? extends Number>` | Number or any subtype | **read** Numbers (Producer) |
| `List<? super Integer>` | Integer or any supertype | **add** Integers (Consumer) |

</details>
