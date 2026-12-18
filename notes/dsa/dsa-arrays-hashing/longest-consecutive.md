# Longest Consecutive Sequence

> **Level:** Intermediate · Find the length of the longest run of consecutive integers in an unsorted array, in O(n).

## In one line

Find the length of the longest run of consecutive integers in an unsorted array, in O(n).

## Real-life analogy

Finding the longest chain of house numbers on a street from a jumbled list. You only start walking from a house whose previous number doesn't exist, then count how far the chain goes.

## Why it exists

- **Without it:** the brute force way is to sort the array and count runs of consecutive values. That takes O(n log n) time and O(1) extra space.
- **With it:** Put all numbers in a HashSet; for each x where x - 1 is NOT in the set, count x, x+1, x+2... while they exist. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **set {100,4,200,1,3,2}** → **x - 1 in set?** (`x = 4: 3 exists`): 4 is not a start, skip it. _(x = 4)_
2. **set {100,4,200,1,3,2}** → **x - 1 in set?** (`x = 100: 99 missing`): 100 starts a run. _(x = 100)_
3. **x - 1 in set?** → **extend x+1, x+2…** (`101? no → len 1`): Run of length 1. _(len = 1, best = 1)_
4. **set {100,4,200,1,3,2}** → **x - 1 in set?** (`x = 1: 0 missing`): 1 starts a run. _(x = 1)_
5. **x - 1 in set?** → **extend x+1, x+2…** (`2, 3, 4 exist → len 4`): Extend while the next number exists. _(len = 4)_
6. **extend x+1, x+2…** → **best** (`best = 4`): Each number is touched about twice: O(n). _(best = 4)_

## Small example

**Problem** (Medium · LeetCode 128 · Blind 75): Given unsorted `nums`, return the length of the longest consecutive elements sequence. Must run in O(n).

**Examples:**

- `[100, 4, 200, 1, 3, 2]  →  4   (1, 2, 3, 4)`

```java
public class Main {
    static int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int x : nums) set.add(x);
        int best = 0;
        for (int x : set) {
            if (set.contains(x - 1)) continue;        // not a sequence start
            int len = 1;
            while (set.contains(x + len)) len++;
            best = Math.max(best, len);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(longestConsecutive(new int[]{100, 4, 200, 1, 3, 2}));
        System.out.println(longestConsecutive(new int[]{0, 3, 7, 2, 5, 8, 4, 6, 0, 1}));
    }
}
```

**Expected output:**

```text
4
9
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | sort the array and count runs of consecutive values. | O(n log n) | O(1) |
| Optimal | Put all numbers in a HashSet; for each x where x - 1 is NOT in the set, count x, x+1, x+2... while they exist. | O(n) | O(n) |

### Key trick

Only start counting from the beginning of a sequence (x - 1 missing). That stops you re-counting the same run from every element.

### Follow-ups interviewers ask

- Return the sequence itself? Track the start and length of the best run.
- Union-Find solution? Union x with x+1; track component sizes.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Starting a count from every element, which makes it O(n²).
- Forgetting duplicates (the set removes them).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space. Each number is visited at most twice: once in the outer loop and once while extending a run.
</details>

<details><summary>Why is it O(n) even with the inner while loop?</summary>
The inner loop runs only from sequence starts, so across the whole algorithm each number is stepped over at most once in an inner loop.
</details>

## Quick revision

- **Problem:** Find the length of the longest run of consecutive integers in an unsorted array, in O(n).
- **Brute force:** sort the array and count runs of consecutive values. O(n log n).
- **Optimal:** Put all numbers in a HashSet; for each x where x - 1 is NOT in the set, count x, x+1, x+2... while they exist. O(n) time, O(n) space.
- **Key trick:** Only start counting from the beginning of a sequence (x - 1 missing). That stops you re-counting the same run from every element.
