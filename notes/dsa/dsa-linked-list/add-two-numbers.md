# Add Two Numbers

> **Level:** Intermediate · Add two numbers stored as reversed digit lists.

## In one line

Add two numbers stored as reversed digit lists.

## Real-life analogy

Adding numbers on paper from the units column, carrying 1 when a column goes over 9.

## Why it exists

- **Without it:** the brute force way is to convert to numbers, add, convert back (overflows for long lists). That takes O(n) time and O(n) extra space.
- **With it:** Walk both lists with carry; node value = sum % 10, carry = sum / 10; keep going while either list or carry remains. That takes O(max(m, n)) time and O(max(m, n)) for the output extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **digit of a** → **sum + carry** (`2 + 5 = 7`): Units column. _(sum = 7, carry = 0, out = [7])_
2. **digit of b** → **sum + carry** (`4 + 6 = 10`): Write 0, carry 1. _(sum = 10, carry = 1, out = [7,0])_
3. **digit of a** → **sum + carry** (`3 + 4 + 1 = 8`): Hundreds column. _(sum = 8, carry = 0, out = [7,0,8])_
4. **sum + carry** → **result list** (`807`): 342 + 465 = 807.

## Small example

**Problem** (Medium · LeetCode 2): Digits are stored in reverse order (units first). Return the sum as a list in the same format.

**Examples:**

- `[2,4,3] + [5,6,4]          →  [7,0,8]   (342 + 465 = 807)`
- `[9,9,9,9] + [9,9]           →  [8,9,0,0,1]`

```java
public class Main {
    static class ListNode {
        int val; ListNode next;
        ListNode(int v) { val = v; }
    }

    static ListNode build(int... vals) {
        ListNode dummy = new ListNode(0), cur = dummy;
        for (int v : vals) { cur.next = new ListNode(v); cur = cur.next; }
        return dummy.next;
    }

    static String show(ListNode h) {
        StringBuilder sb = new StringBuilder("[");
        for (; h != null; h = h.next) sb.append(h.val).append(h.next != null ? ", " : "");
        return sb.append("]").toString();
    }

    static ListNode add(ListNode a, ListNode b) {
        ListNode dummy = new ListNode(0), tail = dummy;
        int carry = 0;
        while (a != null || b != null || carry != 0) {
            int sum = carry + (a != null ? a.val : 0) + (b != null ? b.val : 0);
            tail.next = new ListNode(sum % 10);
            tail = tail.next;
            carry = sum / 10;
            if (a != null) a = a.next;
            if (b != null) b = b.next;
        }
        return dummy.next;
    }

    public static void main(String[] args) {
        System.out.println(show(add(build(2, 4, 3), build(5, 6, 4))));
        System.out.println(show(add(build(9, 9, 9, 9), build(9, 9))));
    }
}
```

**Expected output:**

```text
[7, 0, 8]
[8, 9, 0, 0, 1]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | convert to numbers, add, convert back (overflows for long lists). | O(n) | O(n) |
| Optimal | Walk both lists with carry; node value = sum % 10, carry = sum / 10; keep going while either list or carry remains. | O(max(m, n)) | O(max(m, n)) for the output |

### Key trick

Loop while a != null || b != null || carry != 0.

### Follow-ups interviewers ask

- Digits in forward order (LeetCode 445)? Use two stacks or reverse first.
- Multiply strings? See Math & Matrix.

## Real project use

Java's LinkedHashMap keeps a doubly linked list for insertion or access order (the basis of an LRU cache), the Linux kernel links processes and buffers with intrusive lists, and a blockchain is a linked list where each block points to the hash of the previous one.

## Common mistakes

- Dropping the final carry.
- Converting to long (overflows at 19+ digits).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(max(m, n)) time and O(max(m, n)) for the output extra space.
</details>

<details><summary>Why does reverse order help?</summary>
The units digit comes first, which is where addition starts.
</details>

## Quick revision

- **Problem:** Add two numbers stored as reversed digit lists.
- **Brute force:** convert to numbers, add, convert back (overflows for long lists). O(n).
- **Optimal:** Walk both lists with carry; node value = sum % 10, carry = sum / 10; keep going while either list or carry remains. O(max(m, n)) time, O(max(m, n)) for the output space.
- **Key trick:** Loop while a != null || b != null || carry != 0.
