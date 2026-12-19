# Strings & the String Pool

> **Level:** Beginner · String is an immutable sequence of characters.

## In one line

String is an immutable sequence of characters.

## Real-life analogy

A Java `String` is like a printed railway ticket: you cannot erase a station name; you print a new ticket. The String Pool reuses identical printed labels to save paper.

## Why it exists

- **Without it:** Without **Strings & the String Pool**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** String is an immutable sequence of characters.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Pool & ==**

1. **a = "java"** → **"java"** (`literal`): The literal "java" is placed in the String Pool once.
2. **b = "java"** → **"java"** (`same literal → reused`): A second identical literal reuses the pooled object.
3. **c = new String(…)** → **"java" copy** (`new String("java")`): New always creates a separate object, so a == c is false even though a.equals(c) is true.
4. **"java" copy** → **"java"** (`c.intern()`): Intern() returns the pooled instance.

**Immutability**

5. **s = "hello"** → **"hello"** (`s = "hello"`): S points to "hello".
6. **"hello"** → **"HELLO"** (`s.toUpperCase()`): "Modifying" methods never change the original; they build a NEW String.
7. **"hello"** (`still "hello"`): The original object is unchanged.
8. **s = "hello"** → **"HELLO"** (`s = s.toUpperCase()`): Only reassigning the variable makes s point to the new text.

**Concatenation in loops**

9. **s = "hello"** → **"hello"** (`result += w (×1000)`): Each += in a loop copies the whole string into a new object: O(n²) time and lots of garbage.
10. **s = "hello"** → **StringBuilder** (`sb.append(w)`): StringBuilder appends into one resizable buffer: O(n).
11. **StringBuilder** → **"HELLO"** (`toString()`): One final String at the end.

## Small example

```java
s.length(); s.charAt(0); s.substring(1, 3); s.indexOf("a");
s.trim(); s.strip(); s.isBlank(); s.repeat(3); s.lines();
s.split(","); String.valueOf(42); s.chars().filter(Character::isDigit).count();
"%s scored %d".formatted(name, score);      // Java 15
String json = """
    { "name": "Asha" }
    """;                                    // text block, Java 15
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Creating strings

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

### Why immutable?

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

### Concatenation cost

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

### Compile-time constants

```java
String x = "ja" + "va";        // computed at compile time → pooled → x == "java" is true
String part = "ja";
String y = part + "va";        // computed at runtime → new object → y == "java" is false
```

## Real project use

In a **Swiggy-like food delivery app**, you use this inside the Order and Payment backend services to keep code fast, clean, and bug-free during dinner rush.

## Common mistakes

- **Compact Strings** (Java 9): Latin-1 text uses 1 byte per char instead of 2.
- Skipping the basics of **Strings & the String Pool** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Strings & the String Pool** locally.

## Interview corner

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

## Quick revision

- **What it is:** String is an immutable sequence of characters.
- **Security:** class names, file paths, URLs and DB credentials can't be changed after validation.
- **String Pool:** sharing literals is only safe if nobody can modify them.
- **Thread safety:** immutable objects can be shared freely.
- **Cached hashCode:** computed once → fast `HashMap` keys.

<details><summary>Quick comparison table (extra reference)</summary>

| | String | StringBuilder | StringBuffer |
|---|---|---|---|
| Mutable | ✗ | ✓ | ✓ |
| Thread-safe | ✓ (immutable) | ✗ | ✓ (synchronized) |
| Speed for many edits | Slow | **Fastest** | Slower |
| Use | Values, keys | Building strings in a method | Legacy |

</details>
