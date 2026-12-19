# Wrapper Classes & Autoboxing

> **Level:** Beginner · Every primitive has an object wrapper (int → Integer).

## In one line

Every primitive has an object wrapper (int → Integer).

## Real-life analogy

Primitives (`int`) are loose 10-rupee coins in your pocket: fast and light. Wrappers (`Integer`) are coins sealed inside a plastic envelope so you can put them into a bank folder (`List`).

## Why it exists

- **Without it:** Without **Wrapper Classes & Autoboxing**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Every primitive has an object wrapper (int → Integer).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Cache and ==**

1. **Your code** → **Integer.valueOf()** (`Integer a = 127`): Assigning an int to an Integer compiles to Integer.valueOf(127).
2. **Integer.valueOf()** → **Integer(127)** (`in cache range`): 127 is in -128..127, so the pre-created cached object is returned.
3. **Your code** → **Integer.valueOf()** (`Integer b = 127`): Another 127…
4. **Integer.valueOf()** → **Integer(127)** (`same object`): …gets the SAME object, so a == b is true.
5. **Your code** → **Integer.valueOf()** (`Integer c = 128`): Now 128, outside the cache.
6. **Integer.valueOf()** → **Integer(128) #1** (`new Integer`): A new object is allocated…
7. **Integer.valueOf()** → **Integer(128) #2** (`new Integer`): …and another for d.
8. **Integer(128) #1** → **Integer(128) #2** (`equals() → true`): Always compare wrappers with equals() or unbox first.

**Unboxing null**

9. **Your code** → **map.get("pen")** (`int qty = stock.get("pen")`): The key isn't in the map, so get() returns null.
10. **map.get("pen")** → **intValue()** (`null.intValue()`): Assigning to an int forces unboxing, which calls intValue() on null…
11. **intValue()** (`NullPointerException`): …and throws an NPE.

## Small example

```java
Integer a = 127, b = 127;
a == b;            // true  (same cached object)

Integer c = 128, d = 128;
c == d;            // false (two different objects!)
c.equals(d);       // true  ✅
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Autoboxing and unboxing

```java
List<Integer> nums = new ArrayList<>();
nums.add(5);                 // autoboxing: Integer.valueOf(5)
int first = nums.get(0);     // unboxing:   nums.get(0).intValue()
```

### Pitfall 2: NullPointerException on unboxing

```java
Map<String, Integer> stock = new HashMap<>();
int qty = stock.get("pen");      // 💥 NPE: null can't be unboxed to int

int safe = stock.getOrDefault("pen", 0);   // ✅
```
Common in JPA entities (`Integer` column = null) and in ternaries mixing `Integer` and `int`.

### Pitfall 3: performance

```java
Long sum = 0L;
for (long i = 0; i < 1_000_000; i++) sum += i;   // creates ~1M Long objects
long sum2 = 0L;                                   // ✅ primitive: no allocation
```
Use primitives in hot loops and primitive streams (`IntStream`, `mapToInt`).

### Pitfall 4: overloading surprises

```java
List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
list.remove(1);                  // remove(int index) → removes 20
list.remove(Integer.valueOf(10)); // remove(Object) → removes 10
```

### Conversions

```java
int n = Integer.parseInt("42");          // String → primitive
Integer boxed = Integer.valueOf("42");   // String → wrapper (cached when small)
String s = String.valueOf(42);           // primitive → String
int fromLong = (int) 12L;                // narrowing cast: may lose data
```
`new Integer(5)` is deprecated; use `Integer.valueOf(5)` or autoboxing.

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- `Optional<Integer>` / `OptionalInt` instead of nullable wrappers in APIs.
- Skipping the basics of **Wrapper Classes & Autoboxing** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Wrapper Classes & Autoboxing** locally.

## Interview corner

<details><summary>What is autoboxing?</summary>
The compiler automatically converting a primitive to its wrapper (via valueOf) when an object is needed, and back (via xxxValue()) when a primitive is needed.
</details>

<details><summary>Why does Integer 127 == 127 return true but 128 == 128 false?</summary>
Integer.valueOf caches -128..127, so small values share objects; larger values create new objects and == compares references.
</details>

<details><summary>When can unboxing throw an exception?</summary>
When the wrapper is null: unboxing calls a method on it and throws NullPointerException.
</details>

<details><summary>Why can't generics use primitives?</summary>
Generics are erased to Object at runtime and only work with reference types. (Project Valhalla aims to change this.)
</details>

## Quick revision

- **What it is:** Every primitive has an object wrapper (int → Integer).
- **Collections and generics** only hold objects: `List<Integer>`, not `List<int>`.
- Representing "no value": `Integer age = null` (e.g. a nullable DB column).
- Utility methods: `Integer.parseInt("42")`, `Integer.valueOf`, `Integer.MAX_VALUE`, `Character.isDigit`, `Double.compare`.
- DTOs/entities use wrappers for optional fields (`Integer discount`), primitives for required ones.

<details><summary>Quick comparison table (extra reference)</summary>

| Primitive | Size | Wrapper | Default (field) |
|---|---|---|---|
| `byte` | 8 bit | `Byte` | 0 |
| `short` | 16 bit | `Short` | 0 |
| `int` | 32 bit | `Integer` | 0 |
| `long` | 64 bit | `Long` | 0L |
| `float` | 32 bit | `Float` | 0.0f |
| `double` | 64 bit | `Double` | 0.0 |
| `char` | 16 bit | `Character` | '\u0000' |
| `boolean` | JVM-dependent | `Boolean` | false |

</details>
