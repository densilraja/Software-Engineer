# Meeting Rooms II

> **Level:** Intermediate · Find the minimum number of rooms needed for all meetings.

## In one line

Find the minimum number of rooms needed for all meetings.

## Real-life analogy

An office manager handing out rooms. When a meeting starts, check if the room that frees up earliest is already free; if not, open another room.

## Why it exists

- **Without it:** the brute force way is to for each time point count overlapping meetings. That takes O(n · range) time and O(1) extra space.
- **With it:** Sort by start. Min-heap of end times: if heap.peek() <= start, poll (room reused). Push end. Answer = max heap size. That takes O(n log n) time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **next meeting** → **end times** (`[0,30]`): Room 1. _(heap = {30}, rooms = 1)_
2. **next meeting** → **free room?** (`[5,10]: 30 > 5`): No room free: open room 2. _(heap = {10,30}, rooms = 2)_
3. **next meeting** → **free room?** (`[15,20]: 10 <= 15`): Reuse the room that freed at 10. _(heap = {20,30}, rooms = 2)_
4. **end times** → **max rooms** (`2`): Peak heap size.

## Small example

**Problem** (Medium · LeetCode 253 · Blind 75): Given meeting `intervals`, return the minimum number of conference rooms required.

**Examples:**

- `[[0,30],[5,10],[15,20]]  →  2`
- `[[7,10],[2,4]]           →  1`

```java
public class Main {
    static int minMeetingRooms(int[][] iv) {
        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));
        PriorityQueue<Integer> ends = new PriorityQueue<>();
        int best = 0;
        for (int[] m : iv) {
            if (!ends.isEmpty() && ends.peek() <= m[0]) ends.poll();
            ends.offer(m[1]);
            best = Math.max(best, ends.size());
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println(minMeetingRooms(new int[][]{{0, 30}, {5, 10}, {15, 20}}) + " " + minMeetingRooms(new int[][]{{7, 10}, {2, 4}}) + " "
            + minMeetingRooms(new int[][]{{1, 5}, {2, 6}, {3, 7}, {5, 8}}));
    }
}
```

**Expected output:**

```text
2 1 3
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | for each time point count overlapping meetings. | O(n · range) | O(1) |
| Optimal | Sort by start. Min-heap of end times: if heap.peek() <= start, poll (room reused). Push end. Answer = max heap size. | O(n log n) | O(n) |

### Key trick

The heap's top is the room that frees up first.

### Follow-ups interviewers ask

- Minimum Platforms at a railway station is the same problem.
- Meeting Rooms III (LeetCode 2402): which room is used most.

## Real project use

Calendar apps merge busy slots and find free time, meeting-room booking systems count overlapping bookings, databases merge overlapping index ranges, and video players merge downloaded byte ranges.

## Common mistakes

- Sorting by end.
- Using < instead of <= when a meeting ends exactly as another starts.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) time and O(n) extra space. Sweep line: sort starts and ends separately, two pointers.
</details>

<details><summary>Sweep line version?</summary>
Sort all starts and all ends. Walk starts; if start >= ends[j], j++ (a room freed), else rooms++.
</details>

## Quick revision

- **Problem:** Find the minimum number of rooms needed for all meetings.
- **Brute force:** for each time point count overlapping meetings. O(n · range).
- **Optimal:** Sort by start. Min-heap of end times: if heap.peek() <= start, poll (room reused). Push end. Answer = max heap size. O(n log n) time, O(n) space.
- **Key trick:** The heap's top is the room that frees up first.
