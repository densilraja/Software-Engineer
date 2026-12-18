# Time Based Key-Value Store

> **Level:** Intermediate · Store values with timestamps and return the latest value at or before a given time.

## In one line

Store values with timestamps and return the latest value at or before a given time.

## Real-life analogy

A price board history: 'what was the petrol price on 10 March?' means the last price change on or before 10 March.

## Why it exists

- **Without it:** the brute force way is to scan the key's list backwards for the first timestamp <= t. That takes O(n) get time and O(n) extra space.
- **With it:** Map<key, List<(time, value)>>. Lists are sorted because timestamps increase. get: binary search for the last time <= t. That takes O(1) set, O(log n) get time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **set(key, v, t)** → **sorted list per key** (`foo: [(1,bar)]`): Append. _(foo = [(1,bar)])_
2. **last time <= t** → **sorted list per key** (`get(foo, 3)`): 1 <= 3: best = 0. _(t = 3, best = 0)_
3. **set(key, v, t)** → **sorted list per key** (`foo: [(1,bar),(4,bar2)]`): Append keeps it sorted. _(foo = [(1,bar),(4,bar2)])_
4. **last time <= t** → **sorted list per key** (`get(foo, 5)`): Both times <= 5, best = 1. _(t = 5, best = 1)_
5. **last time <= t** → **value** (`get(foo, 0) → ""`): No time <= 0. _(t = 0, best = -1)_

## Small example

**Problem** (Medium · LeetCode 981): Implement `set(key, value, timestamp)` (timestamps strictly increasing per key) and `get(key, timestamp)` returning the value with the largest timestamp <= the given one, or "".

**Examples:**

- `set("foo","bar",1); get("foo",1) → "bar"; get("foo",3) → "bar"`
- `set("foo","bar2",4); get("foo",4) → "bar2"; get("foo",5) → "bar2"`

```java
public class Main {
    static class TimeMap {
        private final Map<String, List<Object[]>> map = new HashMap<>();
        void set(String key, String value, int t) {
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(new Object[]{t, value});
        }
        String get(String key, int t) {
            List<Object[]> list = map.getOrDefault(key, List.of());
            int lo = 0, hi = list.size() - 1, best = -1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if ((int) list.get(mid)[0] <= t) { best = mid; lo = mid + 1; } else hi = mid - 1;
            }
            return best == -1 ? "" : (String) list.get(best)[1];
        }
    }

    public static void main(String[] args) {
        TimeMap tm = new TimeMap();
        tm.set("foo", "bar", 1);
        System.out.println(tm.get("foo", 1) + " " + tm.get("foo", 3));
        tm.set("foo", "bar2", 4);
        System.out.println(tm.get("foo", 4) + " " + tm.get("foo", 5) + " [" + tm.get("foo", 0) + "]");
    }
}
```

**Expected output:**

```text
bar bar
bar2 bar2 []
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | scan the key's list backwards for the first timestamp <= t. | O(n) get | O(n) |
| Optimal | Map<key, List<(time, value)>>. Lists are sorted because timestamps increase. get: binary search for the last time <= t. | O(1) set, O(log n) get | O(n) |

### Key trick

It's 'upper bound minus one' on a sorted list.

### Follow-ups interviewers ask

- Timestamps not increasing? Use TreeMap per key.
- Snapshot Array (LeetCode 1146)? Same idea per index.

## Real project use

Database B-tree indexes do a binary-style search inside each page, git bisect binary-searches commits to find the one that introduced a bug, and Java's Collections.binarySearch and TreeMap lookups rely on the same idea.

## Common mistakes

- Returning null instead of "".
- Off-by-one in the 'last <=' search.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(1) set, O(log n) get time and O(n) extra space. TreeMap<Integer, String> with floorEntry is the idiomatic Java shortcut.
</details>

<details><summary>Why can we skip sorting?</summary>
The problem guarantees increasing timestamps per key, so appending keeps lists sorted.
</details>

## Quick revision

- **Problem:** Store values with timestamps and return the latest value at or before a given time.
- **Brute force:** scan the key's list backwards for the first timestamp <= t. O(n) get.
- **Optimal:** Map<key, List<(time, value)>>. Lists are sorted because timestamps increase. get: binary search for the last time <= t. O(1) set, O(log n) get time, O(n) space.
- **Key trick:** It's 'upper bound minus one' on a sorted list.
