# Longest Increasing Subsequence

> **Level:** Intermediate · Find the length of the longest strictly increasing subsequence.

## In one line

Find the length of the longest strictly increasing subsequence.

## Real-life analogy

Patience solitaire: deal cards onto piles, always placing a card on the leftmost pile whose top is at least as big. The number of piles is the LIS length.

## Why it exists

- **Without it:** the brute force way is to all 2^n subsequences. That takes O(2^n · n) time and O(n) extra space.
- **With it:** tails[k] = smallest tail of an increasing subsequence of length k + 1. For each x, binary search the first tail >= x and replace it (or append). That takes O(n log n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next number** → **tails[]** (`10, 9, 2`): [10,9,2,5,3,7,101,18]: each replaces the first tail. _(tails = [2])_
2. **next number** → **tails[]** (`5 appended, 3 replaces 5`): Smaller tail for length 2. _(tails = [2,3])_
3. **next number** → **tails[]** (`7, 101 appended`): Both are bigger than every tail. _(tails = [2,3,7,101])_
4. **binary search tails** → **tails[]** (`18 replaces 101`): Same length, smaller tail. _(tails = [2,3,7,18])_
5. **tails[]** → **size** (`4`): Number of piles.

## Small example

**Problem** (Medium · LeetCode 300 · Blind 75): Given `nums`, return the length of the longest strictly increasing subsequence (not necessarily contiguous).

**Examples:**

- `[10,9,2,5,3,7,101,18]  →  4 ([2,3,7,18])`
- `[0,1,0,3,2,3]          →  4`
- `[7,7,7,7]              →  1`

```java
public class Main {
    static int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length];
        int size = 0;
        for (int x : nums) {
            int lo = 0, hi = size;
            while (lo < hi) { int mid = (lo + hi) / 2; if (tails[mid] < x) lo = mid + 1; else hi = mid; }
            tails[lo] = x;
            if (lo == size) size++;
        }
        return size;
    }

    public static void main(String[] args) {
        System.out.println(lengthOfLIS(new int[]{10, 9, 2, 5, 3, 7, 101, 18}) + " "
            + lengthOfLIS(new int[]{0, 1, 0, 3, 2, 3}) + " " + lengthOfLIS(new int[]{7, 7, 7, 7}));
    }
}
```

**Expected output:**

```text
4 4 1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | all 2^n subsequences. | O(2^n · n) | O(n) |
| Optimal | tails[k] = smallest tail of an increasing subsequence of length k + 1. For each x, binary search the first tail >= x and replace it (or append). | O(n log n) | O(n) |

### Key trick

Keeping the smallest possible tails leaves the most room to extend.

### Follow-ups interviewers ask

- Russian Doll Envelopes (LeetCode 354): sort then LIS.
- Number of LIS (LeetCode 673): O(n²) dp with counts.

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Thinking tails is the actual subsequence (it isn't).
- Using <= for strictly increasing (use lower bound).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) time and O(n) extra space. dp[i] = 1 + max(dp[j]) for j < i with nums[j] < nums[i] is O(n²).
</details>

<details><summary>Is tails the real LIS?</summary>
No, only its length is right. To rebuild the sequence, store parent indices.
</details>

## Quick revision

- **Problem:** Find the length of the longest strictly increasing subsequence.
- **Brute force:** all 2^n subsequences. O(2^n · n).
- **Optimal:** tails[k] = smallest tail of an increasing subsequence of length k + 1. For each x, binary search the first tail >= x and replace it (or append). O(n log n) time, O(n) space.
- **Key trick:** Keeping the smallest possible tails leaves the most room to extend.
