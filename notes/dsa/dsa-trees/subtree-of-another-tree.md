# Subtree of Another Tree

> **Level:** Beginner · Check if one tree appears exactly as a subtree inside another.

## In one line

Check if one tree appears exactly as a subtree inside another.

## Real-life analogy

Looking for a particular department chart inside a full company chart: try matching it at every manager.

## Why it exists

- **Without it:** the brute force way is to sameTree at every node. That takes O(m · n) time and O(h) extra space.
- **With it:** The brute force is the expected answer in interviews. For O(m + n), serialise both with null markers and run KMP or compare hashes. That takes O(m · n) or O(m + n) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **walk root's nodes** → **sameTree(node, sub)** (`at 3`): 3 != 4: not here. _(node = 3)_
2. **sameTree(node, sub)** → **try children** (`go to 4`): Try the left child. _(node = 4)_
3. **walk root's nodes** → **sameTree(node, sub)** (`4,1,2 vs 4,1,2`): Whole subtree matches.
4. **sameTree(node, sub)** → **found?** (`true`): First example returns true.

## Small example

**Problem** (Easy · LeetCode 572 · Blind 75): Return `true` if `subRoot` matches some node of `root` and all of that node's descendants.

**Examples:**

- `root [3,4,5,1,2], sub [4,1,2]                     →  true`
- `root [3,4,5,1,2,null,null,null,null,0], sub [4,1,2] →  false`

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

    static boolean isSubtree(TreeNode root, TreeNode sub) {
        if (root == null) return false;
        return same(root, sub) || isSubtree(root.left, sub) || isSubtree(root.right, sub);
    }

    public static void main(String[] args) {
        System.out.println(isSubtree(build(3, 4, 5, 1, 2), build(4, 1, 2)));
        System.out.println(isSubtree(build(3, 4, 5, 1, 2, null, null, null, null, 0), build(4, 1, 2)));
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
| Brute force | sameTree at every node. | O(m · n) | O(h) |
| Optimal | The brute force is the expected answer in interviews. For O(m + n), serialise both with null markers and run KMP or compare hashes. | O(m · n) or O(m + n) | O(h) |

### Key trick

Reuse Same Tree as a helper.

### Follow-ups interviewers ask

- Merkle-style hashing of subtrees for O(m + n).
- Find duplicate subtrees (LeetCode 652)? Serialise each subtree into a map.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Matching only values at the top and not the full subtree.
- Serialising without null markers (different shapes collide).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(m · n) or O(m + n) time and O(h) extra space.
</details>

<details><summary>Why does 0 under 2 make it false?</summary>
The matching subtree at 4 must be identical all the way down; the extra child breaks it.
</details>

## Quick revision

- **Problem:** Check if one tree appears exactly as a subtree inside another.
- **Brute force:** sameTree at every node. O(m · n).
- **Optimal:** The brute force is the expected answer in interviews. For O(m + n), serialise both with null markers and run KMP or compare hashes. O(m · n) or O(m + n) time, O(h) space.
- **Key trick:** Reuse Same Tree as a helper.
