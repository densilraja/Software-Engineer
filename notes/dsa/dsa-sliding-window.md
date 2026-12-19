# DSA: Sliding Window

> **Level:** Intermediate · A sliding window is a range [left, right] over an array or string that you move forward, adding the new element on the right and removing old elements on the left, so you never recompute the whole range.

## In one line

A sliding window is a range [left, right] over an array or string that you move forward, adding the new element on the right and removing old elements on the left, so you never recompute the whole range.

## Real-life analogy

Looking through a train window. As the train moves, one new tree appears on the right and one old tree disappears on the left. You don't look at the whole forest again each second.

## Why it exists

- **Without it:** you check every substring or subarray with two nested loops and often a third loop to count: O(n²) or O(n³).
- **With it:** right moves forward once per element and left only ever moves forward too, so both pointers together make at most 2n moves: O(n).

## How it works

Each numbered step below matches one move in the animation above.

1. **right grows** → **window sum** (`2+3+1+2 = 8`): Grow until the sum reaches 7: window [0..3]. _(l = 0, r = 3, sum = 8, best = -)_
2. **window sum** → **best length** (`best = 4`): Valid window of length 4. _(best = 4)_
3. **left shrinks** → **window sum** (`drop 2: sum 6`): Shrink from the left; now too small, stop shrinking. _(l = 1, sum = 6)_
4. **right grows** → **window sum** (`add 4: sum 10`): Grow again: window [1..4]. _(r = 4, sum = 10)_
5. **left shrinks** → **window sum** (`shrink to [3..4]`): Drop 3 then 1; sum becomes 6, best became 3 on the way. _(l = 3, sum = 6, best = 3)_
6. **right grows** → **window sum** (`add 3: [3..5] = 9`): Valid with length 3, then drop 2: [4..5] = 7, length 2. _(l = 4, r = 5, sum = 7, best = 2)_
7. **window sum** → **best length** (`answer 2`): [4, 3] is the shortest window.

## Small example

Two shapes: a fixed window of size k, and a variable window that grows until it breaks a rule, then shrinks until the rule holds again.

```java
public class Main {
    // Fixed window: max sum of any k consecutive numbers
    static int maxSumK(int[] a, int k) {
        int sum = 0, best;
        for (int i = 0; i < k; i++) sum += a[i];
        best = sum;
        for (int r = k; r < a.length; r++) {
            sum += a[r] - a[r - k];          // add new, drop old
            best = Math.max(best, sum);
        }
        return best;
    }

    // Variable window: shortest subarray with sum >= target
    static int minLen(int[] a, int target) {
        int l = 0, sum = 0, best = Integer.MAX_VALUE;
        for (int r = 0; r < a.length; r++) {
            sum += a[r];                     // grow
            while (sum >= target) {          // shrink while still valid
                best = Math.min(best, r - l + 1);
                sum -= a[l++];
            }
        }
        return best == Integer.MAX_VALUE ? 0 : best;
    }

    public static void main(String[] args) {
        System.out.println(maxSumK(new int[]{2, 1, 5, 1, 3, 2}, 3));
        System.out.println(minLen(new int[]{2, 3, 1, 2, 4, 3}, 7));
    }
}
```

**Expected output:**

```text
9
2
```

## Hands-on: more code and commands

### How to recognise this pattern

- Contiguous subarray or substring (the word "contiguous" or "substring" is a strong hint).
- Longest / shortest / maximum / count of windows that satisfy a rule.
- A window of size k is given.
- The rule can be checked with a running count, sum or frequency map.
- All numbers are non-negative (so growing never decreases the sum).

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Best Time to Buy and Sell Stock](#lesson=dsa-sliding-window/best-time-stock) | Easy | Keep minPrice so far; profit today = price - minPrice; keep the max. |
| 2 | [Maximum Average Subarray I](#lesson=dsa-sliding-window/max-average-subarray) | Easy | Sum the first k values, then slide: sum += nums[i] - nums[i - k], tracking the maximum sum. Divide once at the end. |
| 3 | [Longest Substring Without Repeating Characters](#lesson=dsa-sliding-window/longest-substring-no-repeat) | Medium | Store the last index of each char. For each r, if s[r] was seen at index >= l, move l to lastIndex + 1. Answer = max(r - l + 1). |
| 4 | [Longest Repeating Character Replacement](#lesson=dsa-sliding-window/longest-repeating-replacement) | Medium | Grow right, update count and maxCount. While (window length - maxCount) > k, shrink left. Track the best length. |
| 5 | [Permutation in String](#lesson=dsa-sliding-window/permutation-in-string) | Medium | Count letters of s1. Slide a window of size |s1| over s2 updating counts; keep a 'matches' counter of letters whose counts agree. |
| 6 | [Max Consecutive Ones III](#lesson=dsa-sliding-window/max-consecutive-ones-iii) | Medium | Grow right counting zeros; while zeros > k, move left and un-count. Track max length. |
| 7 | [Maximum Number of Vowels in a Substring of Given Length](#lesson=dsa-sliding-window/max-vowels-substring) | Medium | Count vowels in the first k chars, then for each new char add 1 if it is a vowel and subtract 1 if the char leaving is a vowel. |
| 8 | [Minimum Size Subarray Sum](#lesson=dsa-sliding-window/min-size-subarray-sum) | Medium | Variable window: add nums[r]; while sum ≥ target, record r - l + 1 and remove nums[l++]. |
| 9 | [Find All Anagrams in a String](#lesson=dsa-sliding-window/find-all-anagrams) | Medium | Keep int[26] counts for p and for the current window of size |p|; slide one char at a time and compare (or track how many letters still differ). |
| 10 | [Minimum Window Substring](#lesson=dsa-sliding-window/minimum-window-substring) | Hard | need map from t, formed counter of satisfied chars. Grow right; when formed == required, record and shrink left until it breaks. |
| 11 | [Sliding Window Maximum](#lesson=dsa-sliding-window/sliding-window-maximum) | Hard | Deque of indices with decreasing values. Pop back while smaller than the new value, pop front if out of window, front is the max. |

## Real project use

Rate limiters count requests in the last N seconds with a sliding window, monitoring tools compute moving averages over the last 5 minutes, and TCP flow control literally calls its send buffer a sliding window.

## Common mistakes

- Using a sliding window with negative numbers for sum problems (use prefix sums instead).
- Using if instead of while when shrinking a variable window.
- Updating the answer before the window is valid again.
- Forgetting to remove the left element from the count map when shrinking.

## Interview corner

<details><summary>Why is a variable window O(n) when it has a nested while loop?</summary>
left only moves forward and never past right, so across the whole run the inner loop executes at most n times in total.
</details>

<details><summary>When does sliding window fail?</summary>
When adding an element can make the window better or worse unpredictably, for example sums with negative numbers. Then you need prefix sums with a HashMap.
</details>

## Quick revision

- **Fixed window:** add a[r], remove a[r - k].
- **Variable window:** grow right, shrink left while the rule is broken.
- **Cost:** O(n) time, the map or set is O(k) or O(alphabet).
- **Longest:** update the answer after shrinking. **Shortest:** update while shrinking.
