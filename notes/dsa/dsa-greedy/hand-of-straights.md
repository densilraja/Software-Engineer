# Hand of Straights

> **Level:** Intermediate · Check whether cards can be split into groups of k consecutive values.

## In one line

Check whether cards can be split into groups of k consecutive values.

## Real-life analogy

Sorting a hand of numbered cards into runs. The smallest card left can't be in the middle of a run, so it must start one.

## Why it exists

- **Without it:** the brute force way is to try all groupings. That takes exponential time and O(n) extra space.
- **With it:** TreeMap counts. Repeatedly take the smallest key x and remove one each of x..x+k-1; fail if any is missing. That takes O(n log n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **smallest card** → **take x..x+k-1** (`start 1: 1,2,3`): Counts {1:1,2:2,3:2,4:1,6:1,7:1,8:1}. _(groups = 1)_
2. **smallest card** → **take x..x+k-1** (`start 2: 2,3,4`): 2 is now the smallest card left. _(groups = 2)_
3. **smallest card** → **take x..x+k-1** (`start 6: 6,7,8`): 6 is the smallest card left. _(groups = 3)_
4. **counts** → **all grouped?** (`true`): Every card used.

## Small example

**Problem** (Medium · LeetCode 846): Given `hand` and `groupSize`, return `true` if the cards can be rearranged into groups of groupSize consecutive cards.

**Examples:**

- `[1,2,3,6,2,3,4,7,8], 3  →  true ([1,2,3],[2,3,4],[6,7,8])`
- `[1,2,3,4,5], 4          →  false`

```java
public class Main {
    static boolean isNStraightHand(int[] hand, int k) {
        if (hand.length % k != 0) return false;
        TreeMap<Integer, Integer> cnt = new TreeMap<>();
        for (int h : hand) cnt.merge(h, 1, Integer::sum);
        while (!cnt.isEmpty()) {
            int start = cnt.firstKey();
            for (int x = start; x < start + k; x++) {
                Integer c = cnt.get(x);
                if (c == null) return false;
                if (c == 1) cnt.remove(x); else cnt.put(x, c - 1);
            }
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(isNStraightHand(new int[]{1, 2, 3, 6, 2, 3, 4, 7, 8}, 3) + " " + isNStraightHand(new int[]{1, 2, 3, 4, 5}, 4));
    }
}
```

**Expected output:**

```text
true false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try all groupings. | exponential | O(n) |
| Optimal | TreeMap counts. Repeatedly take the smallest key x and remove one each of x..x+k-1; fail if any is missing. | O(n log n) | O(n) |

### Key trick

The smallest card has no smaller neighbour, so it must be a group start.

### Follow-ups interviewers ask

- Divide Array in Sets of K Consecutive Numbers (LeetCode 1296) is identical.
- Split Array into Consecutive Subsequences (LeetCode 659) allows longer runs.

## Real project use

Huffman coding (used in ZIP and JPEG) builds codes greedily, Dijkstra and Prim are greedy graph algorithms, CPU schedulers pick the shortest or highest-priority job, and cash machines hand out notes greedily for standard currency denominations.

## Common mistakes

- Not checking hand.length % k first.
- Starting groups from arbitrary cards.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) time and O(n) extra space.
</details>

<details><summary>Why a TreeMap?</summary>
It gives the smallest key in O(log n) as counts change.
</details>

## Quick revision

- **Problem:** Check whether cards can be split into groups of k consecutive values.
- **Brute force:** try all groupings. exponential.
- **Optimal:** TreeMap counts. Repeatedly take the smallest key x and remove one each of x..x+k-1; fail if any is missing. O(n log n) time, O(n) space.
- **Key trick:** The smallest card has no smaller neighbour, so it must be a group start.
