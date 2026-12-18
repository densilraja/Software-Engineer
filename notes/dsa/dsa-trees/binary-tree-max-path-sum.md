# Binary Tree Maximum Path Sum

> **Level:** Advanced · Find the path (any start and end node) with the largest sum.

## In one line

Find the path (any start and end node) with the largest sum.

## Real-life analogy

Planning a hike between any two points on a mountain range where each point gives or takes energy. At each peak you decide whether each side is worth adding or should be cut off.

## Why it exists

- **Without it:** the brute force way is to try every pair of nodes and sum their path. That takes O(n²) or worse time and O(h) extra space.
- **With it:** gain(n) = n.val + max(0, gain(left), gain(right)) returned up; best = max(best, n.val + max(0, gainL) + max(0, gainR)). That takes O(n) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **node** → **gains from children** (`9: gain 9`): [-10,9,20,null,null,15,7]. Leaf 9. _(node = 9, best = 9)_
2. **node** → **gains from children** (`15, 7`): Leaves give 15 and 7. _(node = 20, best = 15)_
3. **gains from children** → **best bend here** (`20 + 15 + 7 = 42`): Bending at 20. _(best = 42)_
4. **best bend here** → **return one side** (`20 returns 35`): 20 + max(15, 7) to its parent. _(node = 20)_
5. **gains from children** → **best bend here** (`-10 + 9 + 35 = 34`): Less than 42. _(node = -10)_
6. **best bend here** → **return one side** (`42`): 15 → 20 → 7.

## Small example

**Problem** (Hard · LeetCode 124 · Blind 75): A path is a sequence of connected nodes (each used once). Return the maximum path sum. Values may be negative.

**Examples:**

- `[1,2,3]                      →  6`
- `[-10,9,20,null,null,15,7]    →  42 (15 → 20 → 7)`

```java
public class Main {
    static class TreeNode {
        int val; TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    // Build from level order, null = missing child (LeetCode format)
    static TreeNode build(Integer... v) {
        if (v.length == 0 || v[0] == null) return null;
        TreeNode root = new TreeNode(v[0]);
        Queue<TreeNode> q = new LinkedList<>(List.of(root));
        for (int i = 1; i < v.length; ) {
            TreeNode n = q.poll();
            if (i < v.length && v[i] != null) { n.left = new TreeNode(v[i]); q.add(n.left); }
            i++;
            if (i < v.length && v[i] != null) { n.right = new TreeNode(v[i]); q.add(n.right); }
            i++;
        }
        return root;
    }

    static String show(TreeNode root) {             // level order, trailing nulls removed
        List<String> out = new ArrayList<>();
        Queue<TreeNode> q = new LinkedList<>();
        q.add(root);
        while (!q.isEmpty()) {
            TreeNode n = q.poll();
            if (n == null) { out.add("null"); continue; }
            out.add(String.valueOf(n.val)); q.add(n.left); q.add(n.right);
        }
        while (!out.isEmpty() && out.get(out.size() - 1).equals("null")) out.remove(out.size() - 1);
        return out.toString();
    }

    static int best;

    static int gain(TreeNode n) {
        if (n == null) return 0;
        int l = Math.max(0, gain(n.left)), r = Math.max(0, gain(n.right));
        best = Math.max(best, n.val + l + r);      // path bending at n
        return n.val + Math.max(l, r);             // one side only to the parent
    }

    static int maxPathSum(TreeNode root) { best = Integer.MIN_VALUE; gain(root); return best; }

    public static void main(String[] args) {
        System.out.println(maxPathSum(build(1, 2, 3)));
        System.out.println(maxPathSum(build(-10, 9, 20, null, null, 15, 7)));
        System.out.println(maxPathSum(build(-3)));
    }
}
```

**Expected output:**

```text
6
42
-3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try every pair of nodes and sum their path. | O(n²) or worse | O(h) |
| Optimal | gain(n) = n.val + max(0, gain(left), gain(right)) returned up; best = max(best, n.val + max(0, gainL) + max(0, gainR)). | O(n) | O(h) |

### Key trick

Drop a negative side by taking max(0, gain).

### Follow-ups interviewers ask

- Path Sum III (count paths with a target, LeetCode 437)? Prefix sums on the path.
- Longest path with distinct values? DFS with a set.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Returning both sides up to the parent (a path can't fork).
- Initialising best to 0 (all negative trees).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(h) extra space.
</details>

<details><summary>Why can the parent take only one side?</summary>
A path through the parent can enter this node from one child only; going down both would fork.
</details>

## Quick revision

- **Problem:** Find the path (any start and end node) with the largest sum.
- **Brute force:** try every pair of nodes and sum their path. O(n²) or worse.
- **Optimal:** gain(n) = n.val + max(0, gain(left), gain(right)) returned up; best = max(best, n.val + max(0, gainL) + max(0, gainR)). O(n) time, O(h) space.
- **Key trick:** Drop a negative side by taking max(0, gain).
