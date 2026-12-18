# Top K Frequent Elements

> **Level:** Intermediate · Return the k most frequent elements of the array.

## In one line

Return the k most frequent elements of the array.

## Real-life analogy

Counting votes, then putting ballots into boxes labelled "1 vote", "2 votes", "3 votes". To find the top k, start from the box with the most votes and work down.

## Why it exists

- **Without it:** the brute force way is to count frequencies, then sort all distinct elements by count. That takes O(n log n) time and O(n) extra space.
- **With it:** Count with a HashMap, then bucket sort: bucket[f] holds numbers seen f times; walk buckets from high to low until k are collected. That takes O(n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **[1,1,1,2,2,3]** → **freq map** (`count`): One pass counts each value. _(freq = {1:3, 2:2, 3:1})_
2. **freq map** → **buckets by count** (`place by count`): bucket[3] = [1], bucket[2] = [2], bucket[1] = [3].
3. **buckets by count** (`walk 6 → 1`): Start from the highest possible frequency (n = 6) and move down. _(f = 3)_
4. **buckets by count** → **Answer** (`take 1, then 2`): bucket[3] gives 1, bucket[2] gives 2: k = 2 collected. _(answer = [1, 2])_

## Small example

**Problem** (Medium · LeetCode 347 · Blind 75): Given `nums` and `k`, return the `k` most frequent elements in any order.

**Examples:**

- `nums = [1,1,1,2,2,3], k = 2  →  [1, 2]`

```java
public class Main {
    static int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : nums) freq.merge(x, 1, Integer::sum);
        List<Integer>[] bucket = new List[nums.length + 1];
        for (var e : freq.entrySet()) {
            int f = e.getValue();
            if (bucket[f] == null) bucket[f] = new ArrayList<>();
            bucket[f].add(e.getKey());
        }
        int[] res = new int[k];
        int idx = 0;
        for (int f = nums.length; f >= 1 && idx < k; f--)
            if (bucket[f] != null) for (int x : bucket[f]) if (idx < k) res[idx++] = x;
        return res;
    }

    static List<Integer> withHeap(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int x : nums) freq.merge(x, 1, Integer::sum);
        PriorityQueue<Integer> heap = new PriorityQueue<>(Comparator.comparingInt(freq::get));   // min-heap by count
        for (int x : freq.keySet()) { heap.add(x); if (heap.size() > k) heap.poll(); }
        List<Integer> res = new ArrayList<>(heap);
        Collections.sort(res);
        return res;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2)));
        System.out.println(withHeap(new int[]{4, 4, 5, 5, 5, 6}, 2));
    }
}
```

**Expected output:**

```text
[1, 2]
[4, 5]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | count frequencies, then sort all distinct elements by count. | O(n log n) | O(n) |
| Optimal | Count with a HashMap, then bucket sort: bucket[f] holds numbers seen f times; walk buckets from high to low until k are collected. | O(n) | O(n) |

### Key trick

A frequency can be at most n, so an array of n+1 buckets indexed by frequency replaces sorting.

### Follow-ups interviewers ask

- Stream of data? Keep counts and a min-heap of size k.
- Top k frequent words with ties broken alphabetically? Heap with a custom comparator.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Sorting the whole map when k is small.
- Using a max-heap of all elements (O(n log n)) instead of a min-heap of size k.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n) time and O(n) extra space. A min-heap of size k is O(n log k) and is the other common answer.
</details>

<details><summary>Heap or bucket sort?</summary>
Bucket sort is O(n). A min-heap of size k is O(n log k), works for streams and is easy to write; both are accepted.
</details>

## Quick revision

- **Problem:** Return the k most frequent elements of the array.
- **Brute force:** count frequencies, then sort all distinct elements by count. O(n log n).
- **Optimal:** Count with a HashMap, then bucket sort: bucket[f] holds numbers seen f times; walk buckets from high to low until k are collected. O(n) time, O(n) space.
- **Key trick:** A frequency can be at most n, so an array of n+1 buckets indexed by frequency replaces sorting.
