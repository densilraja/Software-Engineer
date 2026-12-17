# Strings & the String Pool

> `String` is an **immutable** sequence of characters. Literals are stored once in the **String Pool** and shared. For heavy modification use `StringBuilder`.

## Creating strings
```java
String a = "java";                 // literal → String Pool
String b = "java";                 // reuses the SAME pooled object
String c = new String("java");     // forces a NEW object on the heap (rarely needed)
String d = c.intern();             // returns the pooled instance

a == b;        // true  (same pooled object)
a == c;        // false (different objects)
a.equals(c);   // true  (same content)
a == d;        // true
```
**Always compare strings with `equals()`** (or `equalsIgnoreCase`), never `==`.

## Why immutable?
- **Security:** class names, file paths, URLs and DB credentials can't be changed after validation.
- **String Pool:** sharing literals is only safe if nobody can modify them.
- **Thread safety:** immutable objects can be shared freely.
- **Cached hashCode:** computed once → fast `HashMap` keys.

"Modifying" methods return a **new** string:
```java
String s = "hello";
s.toUpperCase();          // result ignored, s is still "hello"
s = s.toUpperCase();      // now s points to a new "HELLO"
```

## Concatenation cost
```java
// ❌ O(n²): creates a new String every iteration
String result = "";
for (String w : words) result += w;

// ✅ one growable buffer
StringBuilder sb = new StringBuilder();
for (String w : words) sb.append(w).append(',');
String result = sb.toString();

// ✅ or
String joined = String.join(",", words);
String joined2 = words.stream().collect(Collectors.joining(","));
```
Single-expression `+` (`"Hi " + name + "!"`) is fine: the compiler optimises it (`invokedynamic` StringConcatFactory since Java 9).

| | String | StringBuilder | StringBuffer |
|---|---|---|---|
| Mutable | ✗ | ✓ | ✓ |
| Thread-safe | ✓ (immutable) | ✗ | ✓ (synchronized) |
| Speed for many edits | Slow | **Fastest** | Slower |
| Use | Values, keys | Building strings in a method | Legacy |

## Compile-time constants
```java
String x = "ja" + "va";        // computed at compile time → pooled → x == "java" is true
String part = "ja";
String y = part + "va";        // computed at runtime → new object → y == "java" is false
```

## Memory facts
- Since Java 7 the pool lives in the **heap** (it used to be PermGen) and pooled strings can be garbage collected.
- **Compact Strings** (Java 9): Latin-1 text uses 1 byte per char instead of 2.
- `-XX:+UseStringDeduplication` with G1 deduplicates identical heap strings.

## Useful API
```java
s.length(); s.charAt(0); s.substring(1, 3); s.indexOf("a");
s.trim(); s.strip(); s.isBlank(); s.repeat(3); s.lines();
s.split(","); String.valueOf(42); s.chars().filter(Character::isDigit).count();
"%s scored %d".formatted(name, score);      // Java 15
String json = """
    { "name": "Asha" }
    """;                                    // text block, Java 15
```

## Passwords: use char[]
Strings stay in memory until GC and may end up in the pool or heap dumps; `char[]` can be wiped (`Arrays.fill(pwd, '0')`) after use.

## Interview questions
<details><summary>How many objects does new String("abc") create?</summary>
Up to two: the "abc" literal in the pool (if not already there) and a new String object on the heap.
</details>
<details><summary>Why is String immutable and final?</summary>
For security, pooling, thread safety and hash caching. final prevents subclasses from breaking immutability.
</details>
<details><summary>String vs StringBuilder vs StringBuffer?</summary>
String is immutable; StringBuilder is mutable and fast but not thread-safe; StringBuffer is mutable and synchronized.
</details>
<details><summary>What does intern() do?</summary>
Returns the canonical pooled instance with the same content, adding it to the pool if absent.
</details>
<details><summary>Is s1 == s2 ever correct for comparing strings?</summary>
Only when you specifically need reference identity. For content, always equals().
</details>

## Quick recap
Immutable · literals pooled and shared · compare with `equals` · loops → `StringBuilder` · `intern()` returns the pooled copy · passwords in `char[]`.
