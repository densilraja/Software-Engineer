# Alien Dictionary

> **Level:** Advanced · Work out an alien alphabet's letter order from a sorted list of alien words.

## In one line

Work out an alien alphabet's letter order from a sorted list of alien words.

## Real-life analogy

Seeing a sorted register of names in an unknown script. 'tar' before 'tbr' tells you a comes before b in that script.

## Why it exists

- **Without it:** the brute force way is to try every permutation of letters and check the words are sorted. That takes O(26! · total) time and O(26) extra space.
- **With it:** For each adjacent pair, the first differing char gives edge a → b. Kahn's topological sort over all letters seen. Invalid if a cycle or a longer word comes before its own prefix. That takes O(total chars) time and O(26²) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **adjacent words** → **first difference** (`wrt / wrf`): t → f. _(edges = t→f)_
2. **adjacent words** → **first difference** (`wrf / er`): w → e. _(edges = t→f, w→e)_
3. **adjacent words** → **first difference** (`er / ett, ett / rftt`): r → t and e → r. _(edges = t→f, w→e, r→t, e→r)_
4. **first difference** → **topological sort** (`start with w`): Only w has in-degree 0. _(order = w)_
5. **topological sort** → **alphabet** (`w e r t f`): Each letter frees the next. _(order = wertf)_

## Small example

**Problem** (Hard · LeetCode 269 · Blind 75): Given `words` sorted in an alien language, return a string of its letters in a valid order, or "" if the order is invalid.

**Examples:**

- `[wrt,wrf,er,ett,rftt]  →  wertf`
- `[z,x,z]                →  "" (cycle)`
- `[abc,ab]               →  "" (prefix after longer word)`

```java
public class Main {
    static String alienOrder(String[] words) {
        Map<Character, Set<Character>> adj = new TreeMap<>();
        Map<Character, Integer> indeg = new TreeMap<>();
        for (String w : words) for (char c : w.toCharArray()) { adj.putIfAbsent(c, new TreeSet<>()); indeg.putIfAbsent(c, 0); }
        for (int i = 0; i + 1 < words.length; i++) {
            String a = words[i], b = words[i + 1];
            if (a.length() > b.length() && a.startsWith(b)) return "";
            for (int j = 0; j < Math.min(a.length(), b.length()); j++) {
                char x = a.charAt(j), y = b.charAt(j);
                if (x != y) {
                    if (adj.get(x).add(y)) indeg.merge(y, 1, Integer::sum);
                    break;
                }
            }
        }
        Deque<Character> q = new ArrayDeque<>();
        for (var e : indeg.entrySet()) if (e.getValue() == 0) q.add(e.getKey());
        StringBuilder sb = new StringBuilder();
        while (!q.isEmpty()) {
            char c = q.poll();
            sb.append(c);
            for (char nx : adj.get(c)) if (indeg.merge(nx, -1, Integer::sum) == 0) q.add(nx);
        }
        return sb.length() == indeg.size() ? sb.toString() : "";
    }

    public static void main(String[] args) {
        System.out.println(alienOrder(new String[]{"wrt", "wrf", "er", "ett", "rftt"}));
        System.out.println("[" + alienOrder(new String[]{"z", "x", "z"}) + "] [" + alienOrder(new String[]{"abc", "ab"}) + "]");
    }
}
```

**Expected output:**

```text
wertf
[] []
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every permutation of letters and check the words are sorted. | O(26! · total) | O(26) |
| Optimal | For each adjacent pair, the first differing char gives edge a → b. Kahn's topological sort over all letters seen. Invalid if a cycle or a longer word comes before its own prefix. | O(total chars) | O(26²) |

### Key trick

Only the first difference between neighbours carries information.

### Follow-ups interviewers ask

- Verifying an alien dictionary (LeetCode 953) is the easy reverse problem.
- Multiple valid orders? Any topological order is accepted.

## Real project use

Google Maps and ride-hailing apps run Dijkstra-style searches (A*, contraction hierarchies) for routes, internet routing protocols like OSPF use Dijkstra and RIP uses Bellman-Ford, and network or power-grid designers use minimum spanning trees to connect sites with the least cable.

## Common mistakes

- Comparing every pair of words instead of neighbours.
- Missing the prefix rule ("abc" before "ab").
- Forgetting letters that never appear in an edge.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(total chars) time and O(26²) extra space.
</details>

<details><summary>Why only adjacent words?</summary>
Sorting is transitive: if w1 <= w2 <= w3, the w1-w3 relation is implied.
</details>

## Quick revision

- **Problem:** Work out an alien alphabet's letter order from a sorted list of alien words.
- **Brute force:** try every permutation of letters and check the words are sorted. O(26! · total).
- **Optimal:** For each adjacent pair, the first differing char gives edge a → b. Kahn's topological sort over all letters seen. Invalid if a cycle or a longer word comes before its own prefix. O(total chars) time, O(26²) space.
- **Key trick:** Only the first difference between neighbours carries information.
