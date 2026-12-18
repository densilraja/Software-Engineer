# Binary Tree Right Side View

> **Level:** Intermediate · Return the values you'd see looking at the tree from the right.

## In one line

Return the values you'd see looking at the tree from the right.

## Real-life analogy

Standing to the right of a stadium's seating rows: you see only the last person in each row.

## Why it exists

- **Without it:** the brute force way is to full level order, then take the last of each level. That takes O(n) time and O(n) extra space.
- **With it:** BFS and record the last node of each level (or DFS right-first, adding the first node seen at each new depth). That takes O(n) time and O(width) or O(h) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **BFS queue** → **last node of level** (`level [1]`): [1,2,3,4]: 1 is visible. _(view = [1])_
2. **level** → **last node of level** (`level [2,3]`): 3 is the last. _(view = [1,3])_
3. **level** → **last node of level** (`level [4]`): 4 is under 2 on the left, but it's the only node at depth 2. _(view = [1,3,4])_
4. **last node of level** → **view** (`[1,3,4]`): Not just right children.

## Small example

**Problem** (Medium · LeetCode 199): Given `root`, return the values of the rightmost node at each level, top to bottom.

**Examples:**

- `[1,2,3,null,5,null,4]  →  [1,3,4]`
- `[1,2,3,4]              →  [1,3,4]`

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

    static List<Integer> rightSideView(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        if (root == null) return res;
        Queue<TreeNode> q = new ArrayDeque<>(List.of(root));
        while (!q.isEmpty()) {
            int size = q.size();
            for (int i = 0; i < size; i++) {
                TreeNode n = q.poll();
                if (i == size - 1) res.add(n.val);
                if (n.left != null) q.add(n.left);
                if (n.right != null) q.add(n.right);
            }
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(rightSideView(build(1, 2, 3, null, 5, null, 4)));
        System.out.println(rightSideView(build(1, 2, 3, 4)));
    }
}
```

**Expected output:**

```text
[1, 3, 4]
[1, 3, 4]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | full level order, then take the last of each level. | O(n) | O(n) |
| Optimal | BFS and record the last node of each level (or DFS right-first, adding the first node seen at each new depth). | O(n) | O(width) or O(h) |

### Key trick

The rightmost node may be in a left subtree when the right side is shorter.

### Follow-ups interviewers ask

- Left side view? First node per level.
- Boundary of binary tree (LeetCode 545)?

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Only walking right children (misses [1,2,3,4] where 4 is on the left).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(width) or O(h) extra space.
</details>

<details><summary>DFS version?</summary>
Visit right before left; when depth == result.size(), this node is the first seen at that depth, so add it.
</details>

## Quick revision

- **Problem:** Return the values you'd see looking at the tree from the right.
- **Brute force:** full level order, then take the last of each level. O(n).
- **Optimal:** BFS and record the last node of each level (or DFS right-first, adding the first node seen at each new depth). O(n) time, O(width) or O(h) space.
- **Key trick:** The rightmost node may be in a left subtree when the right side is shorter.
