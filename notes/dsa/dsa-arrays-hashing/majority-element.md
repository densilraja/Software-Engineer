# Majority Element

> **Level:** Beginner · Find the element that appears more than n / 2 times (it always exists).

## In one line

Find the element that appears more than n / 2 times (it always exists).

## Real-life analogy

An election where one party has more than half the votes. Pair off each voter with a voter from a different party and send both home. The party with a majority will still have people left standing.

## Why it exists

- **Without it:** the brute force way is to count every element with a HashMap and return the one with count > n/2. That takes O(n) time and O(n) extra space.
- **With it:** Boyer-Moore voting: keep a candidate and a counter; same value +1, different value -1, and pick a new candidate when the counter hits 0. That takes O(n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **[2, 2, 1, 1, 1, 2, 2]** → **candidate** (`2, 2`): Start with 2 as the candidate; the second 2 raises the count. _(candidate = 2, count = 2)_
2. **[2, 2, 1, 1, 1, 2, 2]** → **count** (`1, 1`): Two 1s cancel both 2s. _(candidate = 2, count = 0)_
3. **[2, 2, 1, 1, 1, 2, 2]** → **candidate** (`1 → new candidate`): Count is 0, so the next value (1) becomes the candidate. _(candidate = 1, count = 1)_
4. **[2, 2, 1, 1, 1, 2, 2]** → **count** (`2, 2`): First 2 cancels the 1; count hits 0 and the last 2 becomes the candidate. _(candidate = 2, count = 1)_
5. **candidate** → **Answer** (`2`): The majority survives the cancelling. _(answer = 2)_

## Small example

**Problem** (Easy · LeetCode 169): Given `nums` of size n, return the majority element, which appears more than ⌊n / 2⌋ times.

**Examples:**

- `[3, 2, 3]              →  3`
- `[2, 2, 1, 1, 1, 2, 2]  →  2`

```java
public class Main {
    static int majorityElement(int[] nums) {
        int candidate = 0, count = 0;
        for (int x : nums) {
            if (count == 0) candidate = x;
            count += (x == candidate) ? 1 : -1;
        }
        return candidate;
    }

    static int withMap(int[] nums) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : nums) if (freq.merge(x, 1, Integer::sum) > nums.length / 2) return x;
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(majorityElement(new int[]{3, 2, 3}));
        System.out.println(majorityElement(new int[]{2, 2, 1, 1, 1, 2, 2}));
        System.out.println(withMap(new int[]{2, 2, 1, 1, 1, 2, 2}));
    }
}
```

**Expected output:**

```text
3
2
2
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | count every element with a HashMap and return the one with count > n/2. | O(n) | O(n) |
| Optimal | Boyer-Moore voting: keep a candidate and a counter; same value +1, different value -1, and pick a new candidate when the counter hits 0. | O(n) | O(1) |

### Key trick

Every non-majority element can cancel at most one majority element, and the majority has more than half, so it survives the cancelling.

### Follow-ups interviewers ask

- Elements appearing more than n/3 times (Majority Element II)? Keep two candidates and two counters, then verify.
- Not guaranteed to exist? Do a second pass to verify the candidate's count.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Returning the candidate without verifying when the majority isn't guaranteed.
- Resetting the counter to 0 instead of 1 when choosing a new candidate.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(1) extra space.
</details>

<details><summary>Why does Boyer-Moore work?</summary>
Each decrement pairs one candidate occurrence with one different element. Since the majority appears more than n/2 times, it can't be fully cancelled, so it is the final candidate.
</details>

## Quick revision

- **Problem:** Find the element that appears more than n / 2 times (it always exists).
- **Brute force:** count every element with a HashMap and return the one with count > n/2. O(n).
- **Optimal:** Boyer-Moore voting: keep a candidate and a counter; same value +1, different value -1, and pick a new candidate when the counter hits 0. O(n) time, O(1) space.
- **Key trick:** Every non-majority element can cancel at most one majority element, and the majority has more than half, so it survives the cancelling.
