# Same Tree

> **Level:** Beginner · Check if two trees have the same shape and values.

## In one line

Check if two trees have the same shape and values.

## Real-life analogy

Comparing two printed org charts box by box, starting at the top.

## Why it exists

- **Without it:** the brute force way is to serialise both trees and compare strings. That takes O(n) time and O(n) extra space.
- **With it:** If both null → true; if one null or values differ → false; else recurse on both pairs of children. That takes O(n) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **tree p** → **compare** (`1 == 1`): [1,2] vs [1,null,2]: roots match.
2. **tree q** → **compare** (`left: 2 vs null`): One side is null, the other isn't.
3. **compare** → **same?** (`false`): Same values, different shape.

## Small example

**Problem** (Easy · LeetCode 100 · Blind 75): Given roots `p` and `q`, return `true` if they are structurally identical with equal values.

**Examples:**

- `[1,2,3] and [1,2,3]  →  true`
- `[1,2] and [1,null,2] →  false`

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

    static boolean same(TreeNode p, TreeNode q) {
        if (p == null || q == null) return p == q;
        return p.val == q.val && same(p.left, q.left) && same(p.right, q.right);
    }

    public static void main(String[] args) {
        System.out.println(same(build(1, 2, 3), build(1, 2, 3)));
        System.out.println(same(build(1, 2), build(1, null, 2)));
    }
}
```

**Expected output:**

```text
true
false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | serialise both trees and compare strings. | O(n) | O(n) |
| Optimal | If both null → true; if one null or values differ → false; else recurse on both pairs of children. | O(n) | O(h) |

### Key trick

Handle the null cases first.

### Follow-ups interviewers ask

- Subtree of Another Tree uses this as a helper.
- Symmetric Tree compares left with right instead.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Comparing only values, not structure.
- Null pointer when one side is null.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(h) extra space.
</details>

<details><summary>Stops early?</summary>
Yes, && short-circuits on the first difference.
</details>

## Quick revision

- **Problem:** Check if two trees have the same shape and values.
- **Brute force:** serialise both trees and compare strings. O(n).
- **Optimal:** If both null → true; if one null or values differ → false; else recurse on both pairs of children. O(n) time, O(h) space.
- **Key trick:** Handle the null cases first.
