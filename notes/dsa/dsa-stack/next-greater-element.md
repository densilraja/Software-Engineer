# Next Greater Element I

> **Level:** Beginner · For each number in nums1, find the next greater number to its right in nums2.

## In one line

For each number in nums1, find the next greater number to its right in nums2.

## Real-life analogy

Asking each student in a line who the next taller student behind them is, and writing the answers in a notebook so friends from another list can look them up.

## Why it exists

- **Without it:** the brute force way is to for each x find it in nums2 and scan right. That takes O(n · m) time and O(1) extra space.
- **With it:** Monotonic stack over nums2 fills map[value] = next greater. Then answer nums1 from the map. That takes O(n + m) time and O(m) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **nums2 value** → **stack (decreasing)** (`push 1`): nums2 = [1,3,4,2]. _(x = 1, stack = [1], map = {})_
2. **stack (decreasing)** → **value → next greater** (`3 pops 1`): map[1] = 3. _(x = 3, stack = [3], map = {1:3})_
3. **stack (decreasing)** → **value → next greater** (`4 pops 3`): map[3] = 4. _(x = 4, stack = [4], map = {1:3,3:4})_
4. **nums2 value** → **stack (decreasing)** (`push 2`): 2 < 4, waits. 4 and 2 never get an answer. _(x = 2, stack = [4,2])_
5. **value → next greater** → **answers for nums1** (`[-1, 3, -1]`): nums1 = [4,1,2] looks up 4 → -1, 1 → 3, 2 → -1.

## Small example

**Problem** (Easy · LeetCode 496): `nums1` is a subset of `nums2` (distinct values). For each x in nums1, return the first greater element to the right of x in nums2, or -1.

**Examples:**

- `nums1 = [4,1,2], nums2 = [1,3,4,2]  →  [-1,3,-1]`
- `nums1 = [2,4], nums2 = [1,2,3,4]    →  [3,-1]`

```java
public class Main {
    static int[] nextGreaterElement(int[] nums1, int[] nums2) {
        Map<Integer, Integer> next = new HashMap<>();
        Deque<Integer> st = new ArrayDeque<>();
        for (int x : nums2) {
            while (!st.isEmpty() && st.peek() < x) next.put(st.pop(), x);
            st.push(x);
        }
        int[] res = new int[nums1.length];
        for (int i = 0; i < nums1.length; i++) res[i] = next.getOrDefault(nums1[i], -1);
        return res;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(nextGreaterElement(new int[]{4, 1, 2}, new int[]{1, 3, 4, 2})));
        System.out.println(Arrays.toString(nextGreaterElement(new int[]{2, 4}, new int[]{1, 2, 3, 4})));
    }
}
```

**Expected output:**

```text
[-1, 3, -1]
[3, -1]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each x find it in nums2 and scan right. | O(n · m) | O(1) |
| Optimal | Monotonic stack over nums2 fills map[value] = next greater. Then answer nums1 from the map. | O(n + m) | O(m) |

### Key trick

Solve it for all of nums2 once, then look up.

### Follow-ups interviewers ask

- Next Greater Element II (circular)? Loop twice.
- Next Greater Element III (next permutation of digits)? See Next Permutation.

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Searching nums2 for every query.
- Forgetting the -1 default for values left on the stack.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n + m) time and O(m) extra space.
</details>

<details><summary>Why a map?</summary>
nums1 asks by value, and the values are distinct, so value → answer is enough.
</details>

## Quick revision

- **Problem:** For each number in nums1, find the next greater number to its right in nums2.
- **Brute force:** for each x find it in nums2 and scan right. O(n · m).
- **Optimal:** Monotonic stack over nums2 fills map[value] = next greater. Then answer nums1 from the map. O(n + m) time, O(m) space.
- **Key trick:** Solve it for all of nums2 once, then look up.
