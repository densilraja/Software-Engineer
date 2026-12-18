# Word Ladder

> **Level:** Advanced · Find the fewest one-letter changes to turn one word into another using only dictionary words.

## In one line

Find the fewest one-letter changes to turn one word into another using only dictionary words.

## Real-life analogy

A word game: COLD → CORD → CARD → WARD → WARM. Each step changes one letter and must be a real word.

## Why it exists

- **Without it:** the brute force way is to DFS all paths and keep the shortest. That takes exponential time and O(n) extra space.
- **With it:** BFS from beginWord. For each word try changing each position to a-z; if in the set, enqueue and remove it from the set. That takes O(n · L · 26) time and O(n · L) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **BFS level** → **change one letter** (`hit`): Level 1. _(level = 1, queue = [hit])_
2. **change one letter** → **word set** (`hot`): Only neighbour in the list. _(level = 2, queue = [hot])_
3. **change one letter** → **word set** (`dot, lot`): Level 3. _(level = 3, queue = [dot,lot])_
4. **change one letter** → **word set** (`dog, log`): Level 4. _(level = 4, queue = [dog,log])_
5. **change one letter** → **ladder length** (`cog at level 5`): hit, hot, dot, dog, cog. _(level = 5)_

## Small example

**Problem** (Hard · LeetCode 127): Given `beginWord`, `endWord` and `wordList`, return the number of words in the shortest transformation sequence, or 0.

**Examples:**

- `hit → cog, [hot,dot,dog,lot,log,cog]  →  5 (hit, hot, dot, dog, cog)`
- `hit → cog, [hot,dot,dog,lot,log]      →  0`

```java
public class Main {
    static int ladderLength(String begin, String end, List<String> list) {
        Set<String> words = new HashSet<>(list);
        if (!words.contains(end)) return 0;
        Deque<String> q = new ArrayDeque<>(List.of(begin));
        for (int steps = 1; !q.isEmpty(); steps++) {
            for (int i = q.size(); i > 0; i--) {
                char[] w = q.poll().toCharArray();
                if (new String(w).equals(end)) return steps;
                for (int p = 0; p < w.length; p++) {
                    char orig = w[p];
                    for (char c = 'a'; c <= 'z'; c++) {
                        w[p] = c;
                        String next = new String(w);
                        if (words.remove(next)) q.add(next);
                    }
                    w[p] = orig;
                }
            }
        }
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(ladderLength("hit", "cog", List.of("hot", "dot", "dog", "lot", "log", "cog")));
        System.out.println(ladderLength("hit", "cog", List.of("hot", "dot", "dog", "lot", "log")));
    }
}
```

**Expected output:**

```text
5
0
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | DFS all paths and keep the shortest. | exponential | O(n) |
| Optimal | BFS from beginWord. For each word try changing each position to a-z; if in the set, enqueue and remove it from the set. | O(n · L · 26) | O(n · L) |

### Key trick

Generate neighbours by changing letters instead of comparing every pair of words.

### Follow-ups interviewers ask

- Return all shortest ladders (LeetCode 126)? BFS to build parents, then DFS.
- Minimum genetic mutation (LeetCode 433) is the same with ACGT.

## Real project use

Maven and npm resolve dependencies with a topological sort, social networks suggest friends with BFS over the friendship graph, Kubernetes schedules dependent jobs as a DAG, and network tools find connected machines with Union-Find.

## Common mistakes

- Comparing every pair of words (O(n² · L)).
- Not removing visited words (cycles, slow).
- Forgetting endWord must be in the list.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n · L · 26) time and O(n · L) extra space. Bidirectional BFS from both ends is faster in practice.
</details>

<details><summary>Why BFS?</summary>
Every edge has the same cost (one change), so BFS finds the shortest sequence first.
</details>

## Quick revision

- **Problem:** Find the fewest one-letter changes to turn one word into another using only dictionary words.
- **Brute force:** DFS all paths and keep the shortest. exponential.
- **Optimal:** BFS from beginWord. For each word try changing each position to a-z; if in the set, enqueue and remove it from the set. O(n · L · 26) time, O(n · L) space.
- **Key trick:** Generate neighbours by changing letters instead of comparing every pair of words.
