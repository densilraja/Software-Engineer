# Wrapper Classes & Autoboxing

> Every primitive has an object **wrapper** (`int` → `Integer`). Java converts between them automatically: **autoboxing** (primitive → wrapper) and **unboxing** (wrapper → primitive).

## Primitive ↔ wrapper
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

A wrapper field defaults to **`null`**, a primitive to 0/false.

## Why wrappers exist
- **Collections and generics** only hold objects: `List<Integer>`, not `List<int>`.
- Representing "no value": `Integer age = null` (e.g. a nullable DB column).
- Utility methods: `Integer.parseInt("42")`, `Integer.valueOf`, `Integer.MAX_VALUE`, `Character.isDigit`, `Double.compare`.

## Autoboxing and unboxing
```java
List<Integer> nums = new ArrayList<>();
nums.add(5);                 // autoboxing: Integer.valueOf(5)
int first = nums.get(0);     // unboxing:   nums.get(0).intValue()
```

## Pitfall 1: `==` on wrappers and the Integer cache
`Integer.valueOf` caches values **-128 to 127** (upper bound configurable with `-XX:AutoBoxCacheMax`).
```java
Integer a = 127, b = 127;
a == b;            // true  (same cached object)

Integer c = 128, d = 128;
c == d;            // false (two different objects!)
c.equals(d);       // true  ✅
```
`Boolean`, `Byte`, `Character` (≤127), `Short`, `Long` have similar caches; `Float`/`Double` don't. **Always use `equals()` (or unbox) to compare wrappers.**

## Pitfall 2: NullPointerException on unboxing
```java
Map<String, Integer> stock = new HashMap<>();
int qty = stock.get("pen");      // 💥 NPE: null can't be unboxed to int

int safe = stock.getOrDefault("pen", 0);   // ✅
```
Common in JPA entities (`Integer` column = null) and in ternaries mixing `Integer` and `int`.

## Pitfall 3: performance
```java
Long sum = 0L;
for (long i = 0; i < 1_000_000; i++) sum += i;   // creates ~1M Long objects
long sum2 = 0L;                                   // ✅ primitive: no allocation
```
Use primitives in hot loops and primitive streams (`IntStream`, `mapToInt`).

## Pitfall 4: overloading surprises
```java
List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
list.remove(1);                  // remove(int index) → removes 20
list.remove(Integer.valueOf(10)); // remove(Object) → removes 10
```

## Conversions
```java
int n = Integer.parseInt("42");          // String → primitive
Integer boxed = Integer.valueOf("42");   // String → wrapper (cached when small)
String s = String.valueOf(42);           // primitive → String
int fromLong = (int) 12L;                // narrowing cast: may lose data
```
`new Integer(5)` is deprecated; use `Integer.valueOf(5)` or autoboxing.

## Real-world view
- DTOs/entities use wrappers for optional fields (`Integer discount`), primitives for required ones.
- `Optional<Integer>` / `OptionalInt` instead of nullable wrappers in APIs.
- JSON `null` maps to `Integer null` but to `0` for `int`, which can hide missing data.

## Interview questions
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

## Quick recap
Primitives are fast values, wrappers are nullable objects · collections need wrappers · cache -128..127 makes `==` unreliable → use `equals` · unboxing null → NPE · prefer primitives in hot paths.
