# Daily Temperatures

> **Level:** Intermediate · For each day, count how many days until a warmer temperature.

## In one line

For each day, count how many days until a warmer temperature.

## Real-life analogy

People in a queue each waiting for someone taller to arrive. When a tall person shows up, everyone shorter in the queue gets their answer and leaves.

## Why it exists

- **Without it:** the brute force way is to for each day scan forward for a warmer day. That takes O(n²) time and O(1) extra space.
- **With it:** Stack of indices with decreasing temperatures. A warmer day pops colder days and sets ans[j] = i - j. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **day i** → **warmer: pop** (`74 pops 73, 75 pops 74`): Each waited one day. _(i = 2, stack = [75], ans = [1,1,0,0,0,0,0,0])_
2. **day i** → **waiting days** (`push 71, 69`): Colder days wait on top of 75. _(i = 4, stack = [75,71,69])_
3. **day i** → **warmer: pop** (`72 pops 69, 71`): ans[4] = 1, ans[3] = 2. _(i = 5, stack = [75,72], ans = [1,1,0,2,1,0,0,0])_
4. **day i** → **warmer: pop** (`76 pops 72, 75`): ans[5] = 1, ans[2] = 6 - 2 = 4. _(i = 6, stack = [76], ans = [1,1,4,2,1,1,0,0])_
5. **waiting days** → **answer** (`[1,1,4,2,1,1,0,0]`): 76 and 73 never see a warmer day.

## Small example

**Problem** (Medium · LeetCode 739): Given `temperatures`, return `answer[i]` = number of days after day i until a warmer day, or 0 if none.

**Examples:**

- `[73,74,75,71,69,72,76,73]  →  [1,1,4,2,1,1,0,0]`

```java
public class Main {
    static int[] dailyTemperatures(int[] t) {
        int[] ans = new int[t.length];
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < t.length; i++) {
            while (!st.isEmpty() && t[st.peek()] < t[i]) {
                int j = st.pop();
                ans[j] = i - j;
            }
            st.push(i);
        }
        return ans;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(dailyTemperatures(new int[]{73, 74, 75, 71, 69, 72, 76, 73})));
    }
}
```

**Expected output:**

```text
[1, 1, 4, 2, 1, 1, 0, 0]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each day scan forward for a warmer day. | O(n²) | O(1) |
| Optimal | Stack of indices with decreasing temperatures. A warmer day pops colder days and sets ans[j] = i - j. | O(n) | O(n) |

### Key trick

Store indices, because the answer is a distance.

### Follow-ups interviewers ask

- Next greater in a circular array (LeetCode 503)? Loop 2n times with i % n.
- Stock span (LeetCode 901)? Previous greater with a stack.

## Real project use

The JVM keeps a call stack of method frames (that's where StackOverflowError comes from), browsers keep back-button history as a stack, editors use a stack for undo, and compilers check balanced brackets and evaluate expressions with stacks.

## Common mistakes

- Popping on equal temperatures (must be strictly warmer).
- Storing temperatures instead of indices.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>What remains on the stack at the end?</summary>
Days that never got a warmer day; their answer stays 0.
</details>

## Quick revision

- **Problem:** For each day, count how many days until a warmer temperature.
- **Brute force:** for each day scan forward for a warmer day. O(n²).
- **Optimal:** Stack of indices with decreasing temperatures. A warmer day pops colder days and sets ans[j] = i - j. O(n) time, O(n) space.
- **Key trick:** Store indices, because the answer is a distance.
