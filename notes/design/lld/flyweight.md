# Flyweight

> **Level:** Advanced · Flyweight saves memory by sharing the heavy, unchanging part of many similar objects and passing the changing part in from outside.

## In one line

When you need thousands of nearly identical objects, store the identical part once and share it, and keep only the small differences per object.

## Real-life analogy

A printing press with metal letters. The shop doesn't cast a new letter "a" for every word; it has a tray of letters and reuses them. Only the position on the page changes.

## Why it exists

- **Without it:** 10,000 map markers each load their own 200 KB icon, which is about 2 GB of the same images.
- **With it:** each icon type is loaded once (a few hundred KB in total) and markers keep only their latitude and longitude.

## How it works

Each numbered step below matches one move in the animation above.

1. **Map screen** → **IconFactory** (`icon("grocery")`): Each marker needs an icon image. That image is the heavy, shared (intrinsic) part.
2. **IconFactory** → **Grocery icon** (`create once`): The first request loads the image and caches it.
3. **Map screen** → **IconFactory** (`icon("grocery") ×7,000`): Later requests get the same object back. 7,000 grocery markers share one image.
4. **IconFactory** → **Pharmacy icon** (`create once`): Pharmacy markers share their own single icon.
5. **Map screen** → **Marker** (`draw(icon, lat, lng)`): Position is extrinsic state passed in at draw time. Memory drops from about 2 GB to a few MB plus small marker objects.

## Small example

```java
import java.util.*;

record Icon(String type, byte[] image) {}          // intrinsic: heavy, shared, immutable

class IconFactory {
    private final Map<String, Icon> cache = new HashMap<>();
    int created = 0;

    Icon get(String type) {
        return cache.computeIfAbsent(type, t -> { created++; return new Icon(t, new byte[200_000]); });
    }
}

record Marker(double lat, double lng, Icon icon) {}  // extrinsic: position per marker

public class Main {
    public static void main(String[] args) {
        IconFactory icons = new IconFactory();
        List<Marker> markers = new ArrayList<>();
        for (int i = 0; i < 10_000; i++) {
            String type = i % 3 == 0 ? "pharmacy" : "grocery";
            markers.add(new Marker(12.9 + i * 1e-5, 77.5, icons.get(type)));
        }
        System.out.println("markers = " + markers.size());
        System.out.println("icons loaded = " + icons.created);
        System.out.println("same object? " + (markers.get(1).icon() == markers.get(2).icon()));
    }
}
```

**Expected output:**

```text
markers = 10000
icons loaded = 2
same object? true
```

## Hands-on: more code and commands

### Intrinsic vs extrinsic state

| State | Example | Where it lives |
|---|---|---|
| Intrinsic | icon image, font glyph, tree texture | inside the shared flyweight; must be **immutable** |
| Extrinsic | position, colour tint, owner | in the context object or passed to the method call |

### Flyweights in the JDK

```java
Integer a = 127, b = 127;
Integer c = 128, d = 128;
System.out.println(a == b);   // true:  Integer.valueOf caches -128..127
System.out.println(c == d);   // false: outside the cache, two objects
System.out.println(c.equals(d)); // true: always compare wrappers with equals

String s1 = "hello";
String s2 = "hello";
System.out.println(s1 == s2); // true: string literals are interned in the string pool
```

Also: `Boolean.TRUE/FALSE`, `Character` cache for 0 to 127, `BigDecimal.ZERO/ONE`, enums (each constant exists once).

### Measuring the saving

```text
Without flyweight: 10,000 markers × 200 KB icon       ≈ 2 GB
With flyweight:    2 icons × 200 KB + 10,000 × ~40 B  ≈ 0.8 MB
```

### Thread safety

Flyweights are shared across threads, so they must be immutable. The factory must be safe too: use `ConcurrentHashMap.computeIfAbsent` in multi-threaded code.

```java
private final ConcurrentMap<String, Icon> cache = new ConcurrentHashMap<>();
Icon get(String type) { return cache.computeIfAbsent(type, this::load); }
```

## Real project use

Map markers and game sprites, text editors (one glyph object per character shape), caching parsed templates or compiled regex `Pattern`s, shared immutable config objects, and reference data like currency or country objects held once and referenced by many orders.

## Common mistakes

- Putting mutable state in the flyweight, so changing one marker changes all of them.
- Comparing `Integer` objects with `==`; it works below 128 by luck and fails above.
- Using Flyweight when there are only a few objects; the extra factory isn't worth it.
- Unbounded flyweight caches keyed by user input, which become a memory leak.

## Interview corner

<details><summary>What is the difference between intrinsic and extrinsic state?</summary>
Intrinsic state is shared and doesn't depend on context (an icon image), so it lives inside the flyweight and must be immutable. Extrinsic state varies per use (a marker's position) and is stored outside or passed in.
</details>

<details><summary>Why does Integer a = 127 == b = 127 give true but 128 gives false?</summary>
Autoboxing uses Integer.valueOf, which returns cached instances for -128 to 127. Outside that range, new objects are created, so == compares two different references. Use equals for wrapper comparison.
</details>

<details><summary>How is Flyweight different from a cache or Singleton?</summary>
A Singleton has one instance of a class. A Flyweight factory has one instance per distinct intrinsic value (one per icon type) and is specifically about sharing to save memory across many objects.
</details>

## Quick revision

- **Purpose:** share heavy, identical state across many objects to save memory.
- **Intrinsic:** shared and immutable; **extrinsic:** per object, passed in.
- **Factory:** cache by key, `computeIfAbsent`, thread safe.
- **JDK:** Integer cache (-128..127), String pool, enums.
- **Rule:** compare wrappers with `equals`, not `==`.
