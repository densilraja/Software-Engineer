# Partition Labels

> **Level:** Intermediate · Split a string into as many parts as possible so each letter appears in only one part.

## In one line

Split a string into as many parts as possible so each letter appears in only one part.

## Real-life analogy

Cutting a film reel into scenes where no actor appears in two scenes. A scene can't end until the last appearance of everyone who has shown up in it.

## Why it exists

- **Without it:** the brute force way is to for each cut point check letters on both sides. That takes O(n² · 26) time and O(26) extra space.
- **With it:** last[c] = last index of c. Scan with end = max(end, last[s[i]]); when i == end, close a part. That takes O(n) time and O(26) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **last index per letter** → **scan i** (`a last at 8`): "ababcbaca...": end = 8. _(i = 0, end = 8)_
2. **scan i** → **part end** (`b, c inside`): b last at 5, c at 7: end stays 8. _(i = 7, end = 8)_
3. **part end** → **cut when i == end** (`i 8: cut 9`): First part "ababcbaca". _(parts = [9])_
4. **scan i** → **cut when i == end** (`d e f e g d e`): e last at 15: cut 7. _(parts = [9,7])_
5. **scan i** → **cut when i == end** (`h i j h k l i j`): Cut 8. _(parts = [9,7,8])_

## Small example

**Problem** (Medium · LeetCode 763): Given `s`, return the sizes of the parts.

**Examples:**

- `"ababcbacadefegdehijhklij"  →  [9,7,8]`
- `"eccbbbbdec"                →  [10]`

```java
public class Main {
    static List<Integer> partitionLabels(String s) {
        int[] last = new int[26];
        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;
        List<Integer> res = new ArrayList<>();
        int start = 0, end = 0;
        for (int i = 0; i < s.length(); i++) {
            end = Math.max(end, last[s.charAt(i) - 'a']);
            if (i == end) { res.add(end - start + 1); start = i + 1; }
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(partitionLabels("ababcbacadefegdehijhklij") + " " + partitionLabels("eccbbbbdec"));
    }
}
```

**Expected output:**

```text
[9, 7, 8] [10]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each cut point check letters on both sides. | O(n² · 26) | O(26) |
| Optimal | last[c] = last index of c. Scan with end = max(end, last[s[i]]); when i == end, close a part. | O(n) | O(26) |

### Key trick

The part's end is pushed out by every letter inside it.

### Follow-ups interviewers ask

- Merge Intervals view: each letter's [first, last] is an interval; merge them.
- Return the parts as strings? Track starts.

## Real project use

Huffman coding (used in ZIP and JPEG) builds codes greedily, Dijkstra and Prim are greedy graph algorithms, CPU schedulers pick the shortest or highest-priority job, and cash machines hand out notes greedily for standard currency denominations.

## Common mistakes

- Closing a part before reaching the max last index.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(26) extra space.
</details>

<details><summary>Why is cutting as early as possible optimal?</summary>
Cutting at the first valid point leaves the most room for later parts.
</details>

## Quick revision

- **Problem:** Split a string into as many parts as possible so each letter appears in only one part.
- **Brute force:** for each cut point check letters on both sides. O(n² · 26).
- **Optimal:** last[c] = last index of c. Scan with end = max(end, last[s[i]]); when i == end, close a part. O(n) time, O(26) space.
- **Key trick:** The part's end is pushed out by every letter inside it.
