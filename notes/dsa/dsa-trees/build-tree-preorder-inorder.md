# Construct Binary Tree from Preorder and Inorder

> **Level:** Intermediate · Rebuild a tree from its preorder and inorder traversals.

## In one line

Rebuild a tree from its preorder and inorder traversals.

## Real-life analogy

Preorder tells you who the boss is first; inorder tells you who sits on the boss's left and who on the right. Repeat for each team.

## Why it exists

- **Without it:** the brute force way is to for each root, scan inorder to find it and copy subarrays. That takes O(n²) time and O(n²) extra space.
- **With it:** HashMap value → inorder index. Recurse with a moving preorder pointer and inorder bounds [lo, hi]. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next preorder value** → **inorder index** (`root 3 at in[1]`): Left part [9], right part [15,20,7]. _(root = 3, lo = 0, hi = 4)_
2. **inorder index** → **build left, then right** (`left: 9`): Single node, no children. _(root = 9, lo = 0, hi = 0)_
3. **next preorder value** → **inorder index** (`root 20 at in[3]`): Left [15], right [7]. _(root = 20, lo = 2, hi = 4)_
4. **inorder index** → **build left, then right** (`15 and 7`): Leaves.
5. **build left, then right** → **tree** (`[3,9,20,null,null,15,7]`): O(n) with the index map.

## Small example

**Problem** (Medium · LeetCode 105 · Blind 75): Given `preorder` and `inorder` of a tree with unique values, build and return the tree.

**Examples:**

- `preorder [3,9,20,15,7], inorder [9,3,15,20,7]  →  [3,9,20,null,null,15,7]`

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

    static int pre;
    static Map<Integer, Integer> pos;

    static TreeNode buildTree(int[] preorder, int[] inorder) {
        pre = 0; pos = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) pos.put(inorder[i], i);
        return make(preorder, 0, inorder.length - 1);
    }

    static TreeNode make(int[] preorder, int lo, int hi) {
        if (lo > hi) return null;
        TreeNode root = new TreeNode(preorder[pre++]);
        int mid = pos.get(root.val);
        root.left = make(preorder, lo, mid - 1);
        root.right = make(preorder, mid + 1, hi);
        return root;
    }

    public static void main(String[] args) {
        System.out.println(show(buildTree(new int[]{3, 9, 20, 15, 7}, new int[]{9, 3, 15, 20, 7})));
    }
}
```

**Expected output:**

```text
[3, 9, 20, null, null, 15, 7]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each root, scan inorder to find it and copy subarrays. | O(n²) | O(n²) |
| Optimal | HashMap value → inorder index. Recurse with a moving preorder pointer and inorder bounds [lo, hi]. | O(n) | O(n) |

### Key trick

Left subtree size = (root's inorder index - lo).

### Follow-ups interviewers ask

- From inorder and postorder (LeetCode 106)? Root comes from the end of postorder; build right first.
- Preorder alone for a BST (LeetCode 1008)? Use value bounds.

## Real project use

The DOM in a browser is a tree, file systems are trees, database indexes are B+ trees, Java's TreeMap is a red-black tree, and JSON parsers build a tree of objects and arrays.

## Common mistakes

- Building right before left with a preorder pointer.
- Copying subarrays (O(n²) memory).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space.
</details>

<details><summary>Why can't preorder alone rebuild a normal tree?</summary>
It doesn't tell you where the left subtree ends.
</details>

## Quick revision

- **Problem:** Rebuild a tree from its preorder and inorder traversals.
- **Brute force:** for each root, scan inorder to find it and copy subarrays. O(n²).
- **Optimal:** HashMap value → inorder index. Recurse with a moving preorder pointer and inorder bounds [lo, hi]. O(n) time, O(n) space.
- **Key trick:** Left subtree size = (root's inorder index - lo).
