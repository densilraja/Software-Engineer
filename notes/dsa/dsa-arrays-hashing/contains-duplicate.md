# Contains Duplicate

> **Level:** Beginner · Return true if any value appears at least twice in the array.

## In one line

Return true if any value appears at least twice in the array.

## Real-life analogy

Checking tickets at a cinema entry. You keep the torn halves in a box; if a ticket number is already in the box, someone is reusing a ticket.

## Why it exists

- **Without it:** the brute force way is to compare every pair of elements. That takes O(n²) time.
- **With it:** Add each number to a HashSet; if add() returns false, it was already there. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **nums = [1, 2, 3, 1]** → **HashSet seen** (`add 1 → true`): 1 is new. _(i = 0, seen = {1})_
2. **nums = [1, 2, 3, 1]** → **HashSet seen** (`add 2 → true`): 2 is new. _(i = 1, seen = {1,2})_
3. **nums = [1, 2, 3, 1]** → **HashSet seen** (`add 3 → true`): 3 is new. _(i = 2, seen = {1,2,3})_
4. **nums = [1, 2, 3, 1]** → **HashSet seen** (`add 1 → false`): add() returns false: 1 is already in the set. _(i = 3)_
5. **HashSet seen** → **Answer** (`true`): Stop early and return true. _(answer = true)_

## Small example

**Problem** (Easy · LeetCode 217 · Blind 75): Given `nums`, return `true` if any value appears at least twice, otherwise `false`.

**Examples:**

- `[1, 2, 3, 1]  →  true`
- `[1, 2, 3, 4]  →  false`

```java
public class Main {
    static boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums) if (!seen.add(x)) return true;
        return false;
    }

    static boolean sortedVersion(int[] nums) {
        int[] a = nums.clone();
        Arrays.sort(a);
        for (int i = 1; i < a.length; i++) if (a[i] == a[i - 1]) return true;
        return false;
    }

    public static void main(String[] args) {
        System.out.println(containsDuplicate(new int[]{1, 2, 3, 1}));
        System.out.println(containsDuplicate(new int[]{1, 2, 3, 4}));
        System.out.println(sortedVersion(new int[]{1, 1, 1, 3, 3, 4, 3, 2, 4, 2}));
    }
}
```

**Expected output:**

```text
true
false
true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | compare every pair of elements. | O(n²) | O(1) |
| Optimal | Add each number to a HashSet; if add() returns false, it was already there. | O(n) | O(n) |

### Key trick

HashSet.add() returns false when the element is already present, so the check and insert are one call.

### Follow-ups interviewers ask

- Duplicates within k positions (Contains Duplicate II)? Keep a sliding window HashSet of size k.
- Values within t of each other within k positions (III)? Use a TreeSet or buckets.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Using a List and contains(), which is O(n) per check.
- Sorting the caller's array in place without saying so.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space. Sorting and comparing neighbours is O(n log n) time with O(1) extra space, a valid trade-off.
</details>

<details><summary>Can you do it in O(1) extra space?</summary>
Sort the array (O(n log n)) and check adjacent pairs. It modifies the input unless you copy it.
</details>

## Quick revision

- **Problem:** Return true if any value appears at least twice in the array.
- **Brute force:** compare every pair of elements. O(n²).
- **Optimal:** Add each number to a HashSet; if add() returns false, it was already there. O(n) time, O(n) space.
- **Key trick:** HashSet.add() returns false when the element is already present, so the check and insert are one call.
