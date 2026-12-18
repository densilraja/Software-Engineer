# Merge Triplets to Form Target Triplet

> **Level:** Intermediate · Check whether taking element-wise maxima of some triplets can produce the target.

## In one line

Check whether taking element-wise maxima of some triplets can produce the target.

## Real-life analogy

Mixing paint where each colour channel only goes up. Any tin that's too strong in any channel would ruin the mix, so you ignore it; then check the rest can reach every channel exactly.

## Why it exists

- **Without it:** the brute force way is to try all subsets and take their max. That takes O(2^n) time and O(1) extra space.
- **With it:** Skip triplets with any value > target. Among the rest, mark each position where a triplet equals the target. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **triplet** → **all <= target?** (`[2,5,3]`): Target [2,7,5]. Safe; matches position 0. _(got = [T,F,F])_
2. **triplet** → **all <= target?** (`[1,8,4]`): 8 > 7: skip.
3. **triplet** → **all <= target?** (`[1,7,5]`): Safe; matches positions 1 and 2. _(got = [T,T,T])_
4. **positions matched** → **all three?** (`true`): max([2,5,3],[1,7,5]) = [2,7,5].

## Small example

**Problem** (Medium · LeetCode 1899): Given `triplets` and `target`, you may replace one triplet by the element-wise max of two. Return `true` if target can appear.

**Examples:**

- `[[2,5,3],[1,8,4],[1,7,5]], target [2,7,5]  →  true`
- `[[3,4,5],[4,5,6]], target [3,2,5]           →  false`

```java
public class Main {
    static boolean mergeTriplets(int[][] triplets, int[] target) {
        boolean[] got = new boolean[3];
        for (int[] t : triplets) {
            if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue;
            for (int i = 0; i < 3; i++) if (t[i] == target[i]) got[i] = true;
        }
        return got[0] && got[1] && got[2];
    }

    public static void main(String[] args) {
        System.out.println(mergeTriplets(new int[][]{{2, 5, 3}, {1, 8, 4}, {1, 7, 5}}, new int[]{2, 7, 5}));
        System.out.println(mergeTriplets(new int[][]{{3, 4, 5}, {4, 5, 6}}, new int[]{3, 2, 5}));
    }
}
```

**Expected output:**

```text
true
false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try all subsets and take their max. | O(2^n) | O(1) |
| Optimal | Skip triplets with any value > target. Among the rest, mark each position where a triplet equals the target. | O(n) | O(1) |

### Key trick

A 'safe' triplet can always be merged in without hurting.

### Follow-ups interviewers ask

- k-tuples instead of triplets: same idea.
- Return which triplets: collect the safe ones that match a position.

## Real project use

Huffman coding (used in ZIP and JPEG) builds codes greedily, Dijkstra and Prim are greedy graph algorithms, CPU schedulers pick the shortest or highest-priority job, and cash machines hand out notes greedily for standard currency denominations.

## Common mistakes

- Using a triplet that exceeds target in some position.
- Requiring one triplet to match all three.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why is it safe to merge every safe triplet?</summary>
Max never exceeds target in any position, so merging all of them can only bring you closer.
</details>

## Quick revision

- **Problem:** Check whether taking element-wise maxima of some triplets can produce the target.
- **Brute force:** try all subsets and take their max. O(2^n).
- **Optimal:** Skip triplets with any value > target. Among the rest, mark each position where a triplet equals the target. O(n) time, O(1) space.
- **Key trick:** A 'safe' triplet can always be merged in without hurting.
