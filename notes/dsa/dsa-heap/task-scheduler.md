# Task Scheduler

> **Level:** Intermediate · Find the minimum time units to run all tasks when the same task needs n idle units between runs.

## In one line

Find the minimum time units to run all tasks when the same task needs n idle units between runs.

## Real-life analogy

A gym trainer with several clients who each need a rest of n minutes between sets. The trainer fills gaps with other clients and idles only when everyone is resting.

## Why it exists

- **Without it:** the brute force way is to simulate each time unit picking any ready task. That takes O(time · 26) time and O(26) extra space.
- **With it:** maxF = highest count, cnt = tasks with that count. answer = max(tasks.length, (maxF - 1) · (n + 1) + cnt). That takes O(n) time and O(26) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **count tasks** → **frames of n + 1** (`A 3, B 3`): n = 2, maxF = 3, cnt = 2. _(maxF = 3, cnt = 2)_
2. **frames of n + 1** → **fill gaps** (`A _ _ A _ _ A`): maxF - 1 = 2 frames of size 3. _(slots = 6)_
3. **fill gaps** → **fill gaps** (`A B _ A B _ A B`): B fills one gap per frame and joins the last.
4. **fill gaps** → **time units** (`2 · 3 + 2 = 8`): Two idles needed. _(answer = 8)_

## Small example

**Problem** (Medium · LeetCode 621): Given `tasks` (letters) and cooldown `n`, return the least number of units (tasks + idles) to finish all tasks.

**Examples:**

- `[A,A,A,B,B,B], n = 2  →  8 (A B idle A B idle A B)`
- `[A,A,A,B,B,B], n = 0  →  6`

```java
public class Main {
    static int leastInterval(char[] tasks, int n) {
        int[] f = new int[26];
        for (char t : tasks) f[t - 'A']++;
        int maxF = Arrays.stream(f).max().getAsInt();
        int cnt = (int) Arrays.stream(f).filter(x -> x == maxF).count();
        return Math.max(tasks.length, (maxF - 1) * (n + 1) + cnt);
    }

    public static void main(String[] args) {
        char[] t = {'A', 'A', 'A', 'B', 'B', 'B'};
        System.out.println(leastInterval(t, 2) + " " + leastInterval(t, 0));
        System.out.println(leastInterval("AAABBCDEFG".toCharArray(), 2));
    }
}
```

**Expected output:**

```text
8 6
10
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | simulate each time unit picking any ready task. | O(time · 26) | O(26) |
| Optimal | maxF = highest count, cnt = tasks with that count. answer = max(tasks.length, (maxF - 1) · (n + 1) + cnt). | O(n) | O(26) |

### Key trick

The most frequent task sets up maxF - 1 frames of size n + 1; others fill the gaps.

### Follow-ups interviewers ask

- Return the actual order? Heap simulation.
- Reorganize String (LeetCode 767) is the n = 1 case.

## Real project use

Operating system schedulers pick the highest-priority task with a heap, Dijkstra's shortest path in map apps uses a min-heap, Java's ScheduledThreadPoolExecutor keeps delayed tasks in a heap, and 'top 10 trending' features keep a size-10 heap.

## Common mistakes

- Forgetting that the answer can't be less than the number of tasks.
- Missing ties for the maximum frequency (cnt).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(26) extra space. Max-heap + cooldown queue simulation is also accepted and easier to explain.
</details>

<details><summary>Why max with tasks.length?</summary>
When there are enough different tasks, no idling is needed at all.
</details>

## Quick revision

- **Problem:** Find the minimum time units to run all tasks when the same task needs n idle units between runs.
- **Brute force:** simulate each time unit picking any ready task. O(time · 26).
- **Optimal:** maxF = highest count, cnt = tasks with that count. answer = max(tasks.length, (maxF - 1) · (n + 1) + cnt). O(n) time, O(26) space.
- **Key trick:** The most frequent task sets up maxF - 1 frames of size n + 1; others fill the gaps.
