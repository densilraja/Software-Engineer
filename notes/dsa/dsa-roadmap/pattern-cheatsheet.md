# Pattern Cheatsheet: If You See X, Think Y

> **Level:** Beginner · A lookup table from the words and constraints in a problem to the pattern that usually solves it.

## In one line

A lookup table from the words and constraints in a problem to the pattern that usually solves it.

## Real-life analogy

A doctor's quick reference: these symptoms usually mean this condition, so start with this test.

## Why it exists

- **Without it:** the brute force way is to try patterns at random until one fits. That takes slow time and - extra space.
- **With it:** Read constraints first (n decides the complexity), then match the wording to the table, then check the pattern's signals list on its intro page. That takes about a minute time and - extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **read problem** → **check constraints** (`"top k frequent"`): n up to 10^5. _(n = 1e5)_
2. **check constraints** → **match signals** (`needs O(n log n) or better`): Rules out sorting pairs of everything twice. _(budget = n log n)_
3. **match signals** → **recall template** (`"top k" → heap`): Or bucket sort for O(n). _(pattern = Heap)_
4. **recall template** → **adapt and code** (`count map + size-k heap`): O(n log k).

## Small example

**Problem** (Easy): Given a problem description, pick the most likely pattern from its signals before writing any code.

**Examples:**

- `"sorted array, find a pair"                 →  Two Pointers or Binary Search`
- `"longest / shortest substring with a rule"   →  Sliding Window`
- `"subarray sum equals k, negatives allowed"   →  Prefix Sum + HashMap`
- `"next greater / warmer day"                  →  Monotonic Stack`
- `"minimum X such that ... (monotonic check)"  →  Binary Search on the answer`
- `"cycle, middle, k-th from end in a list"     →  Fast and slow pointers`
- `"top K, k closest, median of a stream"       →  Heap`
- `"all subsets / permutations / combinations"  →  Backtracking`
- `"islands, regions, shortest steps in a grid" →  BFS / DFS`
- `"dependencies, ordering, prerequisites"      →  Topological sort`
- `"weighted shortest path"                     →  Dijkstra (Bellman-Ford if negative or k stops)`
- `"count ways / min cost / is it possible"     →  Dynamic Programming`
- `"two strings, edit / match / common"         →  2-D DP on prefixes`
- `"meetings, ranges, overlaps"                 →  Sort intervals, sweep`
- `"prefix search, autocomplete, many words"    →  Trie`
- `"appears twice except one, O(1) space"       →  XOR`

```java
public class Main {
    static final String[][] RULES = {
        {"sorted", "Two Pointers / Binary Search"},
        {"substring", "Sliding Window"},
        {"subarray sum", "Prefix Sum + HashMap"},
        {"next greater", "Monotonic Stack"},
        {"top k", "Heap"},
        {"all subsets", "Backtracking"},
        {"grid", "BFS / DFS"},
        {"prerequisite", "Topological Sort"},
        {"number of ways", "Dynamic Programming"},
        {"intervals", "Sort + Sweep"},
        {"prefix", "Trie"},
        {"appears twice", "XOR"}
    };

    static String suggest(String problem) {
        String p = problem.toLowerCase();
        List<String> hits = new ArrayList<>();
        for (String[] r : RULES) if (p.contains(r[0])) hits.add(r[1]);
        return hits.isEmpty() ? "write the brute force, then find the repeated work" : String.join(" + ", hits);
    }

    public static void main(String[] args) {
        String[] problems = {
            "Given a sorted array, find two numbers that add up to target",
            "Longest substring without repeating characters",
            "Count the number of ways to climb n stairs",
            "Return the top k frequent elements",
            "Can you finish all courses given prerequisite pairs?",
            "Every element appears twice except one"
        };
        for (String q : problems) System.out.println(q + "  ->  " + suggest(q));
    }
}
```

**Expected output:**

```text
Given a sorted array, find two numbers that add up to target  ->  Two Pointers / Binary Search
Longest substring without repeating characters  ->  Sliding Window
Count the number of ways to climb n stairs  ->  Dynamic Programming
Return the top k frequent elements  ->  Heap
Can you finish all courses given prerequisite pairs?  ->  Topological Sort
Every element appears twice except one  ->  XOR
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try patterns at random until one fits. | slow | - |
| Optimal | Read constraints first (n decides the complexity), then match the wording to the table, then check the pattern's signals list on its intro page. | about a minute | - |

### Key trick

Constraints narrow it down: n <= 20 suggests backtracking or bitmasks, n up to 10^5 needs O(n log n) or better.

### Follow-ups interviewers ask

- Two patterns at once is common: sorting + two pointers, BFS + heap (Dijkstra), DFS + memo (DP).
- If nothing fits, write the brute force and ask which work is repeated; the fix for that repetition is the pattern.

## Real project use

Interviewers at product companies rarely ask a problem you've seen word for word. They ask a variation, so the skill that transfers is spotting the pattern from the constraints and wording, then adapting a template you already know.

## Common mistakes

- Forcing a pattern because the problem looks familiar.
- Ignoring that negatives break sliding window sums.
- Using greedy without a reason it's safe.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
about a minute time and - extra space.
</details>

<details><summary>How do I tell sliding window from prefix sum?</summary>
Sliding window needs the rule to be monotonic as the window grows (non-negative numbers, counts of characters). With negatives or 'exactly k' sums, use prefix sums with a HashMap.
</details>

<details><summary>DP or greedy?</summary>
Try to break greedy with a small counterexample. If you can, it's DP. If you can't and you can argue why (exchange argument), greedy is fine.
</details>

<details><summary>BFS or DFS?</summary>
BFS for shortest steps in unweighted graphs and level order. DFS for exploring everything, connectivity, cycles and backtracking.
</details>

## Quick revision

- **Problem:** A lookup table from the words and constraints in a problem to the pattern that usually solves it.
- **Brute force:** try patterns at random until one fits. slow.
- **Optimal:** Read constraints first (n decides the complexity), then match the wording to the table, then check the pattern's signals list on its intro page. about a minute time, - space.
- **Key trick:** Constraints narrow it down: n <= 20 suggests backtracking or bitmasks, n up to 10^5 needs O(n log n) or better.
- **Sorted + pair:** two pointers.
- **Contiguous + rule:** sliding window.
- **Next greater:** monotonic stack.
- **Count ways / min cost:** DP.
- **Top K:** heap of size K.
- **All combinations:** backtracking.
