# Kth Smallest Element in a BST

> **Level:** Intermediate · Find the k-th smallest value in a BST.

## In one line

Find the k-th smallest value in a BST.

## Real-life analogy

Reading a sorted register from the start and stopping at the k-th name.

## Why it exists

- **Without it:** the brute force way is to collect all values in-order into a list and index k - 1. That takes O(n) time and O(n) extra space.
- **With it:** Iterative in-order with a stack; decrement k on each visit, return when it hits 0. That takes O(h + k) time and O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **go left, push** → **stack** (`push 5, 3, 2, 1`): [5,3,6,2,4,null,null,1], k = 3. _(stack = [5,3,2,1], k = 3)_
2. **stack** → **pop and count** (`pop 1`): 1st smallest. _(visited = 1, k = 2)_
3. **stack** → **pop and count** (`pop 2`): 2nd smallest. _(visited = 2, k = 1)_
4. **stack** → **pop and count** (`pop 3`): k hits 0. _(visited = 3, k = 0)_
5. **pop and count** → **k-th value** (`3`): Stopped early; 4, 5, 6 never visited.

## Small example

**Problem** (Medium · LeetCode 230 · Blind 75): Given a BST `root` and `k` (1-indexed), return the k-th smallest value.

**Examples:**

- `[3,1,4,null,2], k = 1        →  1`
- `[5,3,6,2,4,null,null,1], k = 3  →  3`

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

    static int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> st = new ArrayDeque<>();
        TreeNode n = root;
        while (n != null || !st.isEmpty()) {
            while (n != null) { st.push(n); n = n.left; }
            n = st.pop();
            if (--k == 0) return n.val;
            n = n.right;
        }
        return -1;
    }

    public static void main(String[] args) {
        System.out.println(kthSmallest(build(3, 1, 4, null, 2), 1));
        System.out.println(kthSmallest(build(5, 3, 6, 2, 4, null, null, 1), 3));
    }
}
```

**Expected output:**

```text
1
3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | collect all values in-order into a list and index k - 1. | O(n) | O(n) |
| Optimal | Iterative in-order with a stack; decrement k on each visit, return when it hits 0. | O(h + k) | O(h) |

### Key trick

In-order on a BST visits values in sorted order.

### Follow-ups interviewers ask

- Frequent queries with inserts? Store subtree sizes in each node for O(h) lookup.
- Kth largest? Reverse in-order (right, node, left).

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Traversing the whole tree when you could stop early.
- Off-by-one with k.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(h + k) time and O(h) extra space.
</details>

<details><summary>Why O(h + k)?</summary>
You go down h nodes to the minimum, then visit k nodes.
</details>

## Quick revision

- **Problem:** Find the k-th smallest value in a BST.
- **Brute force:** collect all values in-order into a list and index k - 1. O(n).
- **Optimal:** Iterative in-order with a stack; decrement k on each visit, return when it hits 0. O(h + k) time, O(h) space.
- **Key trick:** In-order on a BST visits values in sorted order.
