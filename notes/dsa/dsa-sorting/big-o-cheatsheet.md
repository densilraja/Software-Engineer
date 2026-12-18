# Big-O Cheatsheet

> **Level:** Beginner · Use the input size to work out which time complexity will pass, before choosing an algorithm.

## In one line

Use the input size to work out which time complexity will pass, before choosing an algorithm.

## Real-life analogy

Before a road trip you check the distance to choose between walking, cycling or driving. Before coding, you check n to choose between O(n²), O(n log n) or O(n).

## Why it exists

- **Without it:** the brute force way is to write the first idea and hope. That takes unknown time and unknown extra space.
- **With it:** Estimate operations = f(n) for each candidate. Keep it under about 10^8. That takes O(1) to decide time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **read n** → **estimate f(n)** (`n = 10^5`): Typical array problem. _(n = 1e5)_
2. **estimate f(n)** → **<= 10^8?** (`n^2 = 10^10`): 100 times too slow. _(n2 = 1e10)_
3. **estimate f(n)** → **<= 10^8?** (`n log n ≈ 1.7 × 10^6`): Easily fits. _(nlogn = 1.7e6)_
4. **<= 10^8?** → **pick a pattern** (`sort / heap / two pointers`): Choose an O(n log n) or O(n) approach.

## Small example

**Problem** (Easy): A judge runs about 10^8 simple operations per second. Given n, decide the slowest complexity that still passes.

**Examples:**

- `n <= 12        →  O(n!) is fine (permutations)`
- `n <= 20-25     →  O(2^n) (subsets, bitmask DP)`
- `n <= 500       →  O(n³) (Floyd-Warshall, interval DP)`
- `n <= 5,000     →  O(n²) (2-D DP)`
- `n <= 10^6      →  O(n log n) (sort, heap, binary search)`
- `n <= 10^8      →  O(n) (one pass)`
- `n > 10^9       →  O(log n) or O(1) (binary search on answer, maths)`

```java
public class Main {
    public static void main(String[] args) {
        long[] ns = {10, 1_000, 100_000, 10_000_000};
        System.out.printf("%-12s %-10s %-14s %-14s %-12s%n", "n", "log n", "n log n", "n^2", "verdict n^2");
        for (long n : ns) {
            double logn = Math.log(n) / Math.log(2);
            double nlogn = n * logn, n2 = (double) n * n;
            System.out.printf("%-12d %-10.1f %-14.2e %-14.2e %-12s%n", n, logn, nlogn, n2, n2 <= 1e8 ? "fits" : "too slow");
        }
        System.out.println("2^20 = " + (1 << 20) + ", 12! = " + java.util.stream.LongStream.rangeClosed(1, 12).reduce(1, (a, b) -> a * b));
    }
}
```

**Expected output:**

```text
n            log n      n log n        n^2            verdict n^2 
10           3.3        3.32e+01       1.00e+02       fits        
1000         10.0       9.97e+03       1.00e+06       fits        
100000       16.6       1.66e+06       1.00e+10       too slow    
10000000     23.3       2.33e+08       1.00e+14       too slow    
2^20 = 1048576, 12! = 479001600
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | write the first idea and hope. | unknown | unknown |
| Optimal | Estimate operations = f(n) for each candidate. Keep it under about 10^8. | O(1) to decide | O(1) |

### Key trick

Constraints are a hint from the problem setter about the intended complexity.

### Follow-ups interviewers ask

- Space: 10^7 ints is about 40 MB; most judges allow 256 MB.
- Recursion depth over about 10^4 in Java may need an explicit stack.

## Real project use

Java's Arrays.sort uses dual-pivot quicksort for primitives and TimSort (a merge sort hybrid) for objects, databases use external merge sort when data doesn't fit in memory, and Quickselect-style partitioning powers median and percentile queries.

## Common mistakes

- Ignoring constants: O(n log n) with a heavy HashMap can still be slow.
- Forgetting the cost of string concatenation in loops (O(n²)).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(1) to decide time and O(1) extra space.
</details>

<details><summary>Common costs in Java collections?</summary>
ArrayList get O(1), add O(1) amortised, remove(i) O(n). HashMap get/put O(1) average. TreeMap O(log n). PriorityQueue offer/poll O(log n), peek O(1). LinkedList get(i) O(n).
</details>

<details><summary>Amortised O(1)?</summary>
Most adds are O(1), and the occasional O(n) resize spreads out to O(1) per add on average.
</details>

## Quick revision

- **Problem:** Use the input size to work out which time complexity will pass, before choosing an algorithm.
- **Brute force:** write the first idea and hope. unknown.
- **Optimal:** Estimate operations = f(n) for each candidate. Keep it under about 10^8. O(1) to decide time, O(1) space.
- **Key trick:** Constraints are a hint from the problem setter about the intended complexity.
- **10^8:** rough number of simple operations per second.
- **n <= 20:** exponential is OK. **n <= 10^5:** need O(n log n).
- **HashMap:** O(1) average, O(log n) worst in Java 8+ buckets.
- **Sorting:** O(n log n); **binary search:** O(log n).
