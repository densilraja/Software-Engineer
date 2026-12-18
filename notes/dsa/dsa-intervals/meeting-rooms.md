# Meeting Rooms

> **Level:** Beginner · Check if one person can attend every meeting.

## In one line

Check if one person can attend every meeting.

## Real-life analogy

Looking at your own calendar for double bookings.

## Why it exists

- **Without it:** the brute force way is to compare every pair. That takes O(n²) time and O(1) extra space.
- **With it:** Sort by start; if any intervals[i].start < intervals[i-1].end, return false. That takes O(n log n) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **sort by start** → **previous meeting** (`[0,30]`): [[0,30],[5,10],[15,20]]. _(prevEnd = 30)_
2. **start < prev end?** → **can attend?** (`5 < 30`): Clash.
3. **can attend?** → **can attend?** (`false`): One clash is enough.

## Small example

**Problem** (Easy · LeetCode 252 · Blind 75): Given meeting `intervals`, return `true` if none overlap.

**Examples:**

- `[[0,30],[5,10],[15,20]]  →  false`
- `[[7,10],[2,4]]           →  true`

```java
public class Main {
    static boolean canAttendMeetings(int[][] iv) {
        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 1; i < iv.length; i++) if (iv[i][0] < iv[i - 1][1]) return false;
        return true;
    }

    public static void main(String[] args) {
        System.out.println(canAttendMeetings(new int[][]{{0, 30}, {5, 10}, {15, 20}}) + " " + canAttendMeetings(new int[][]{{7, 10}, {2, 4}}));
    }
}
```

**Expected output:**

```text
false true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | compare every pair. | O(n²) | O(1) |
| Optimal | Sort by start; if any intervals[i].start < intervals[i-1].end, return false. | O(n log n) | O(1) |

### Key trick

Sorted order means you only compare neighbours.

### Follow-ups interviewers ask

- How many rooms? Meeting Rooms II.
- Free slots for two people (LeetCode 1229): two pointers over sorted lists.

## Real project use

Calendar apps merge busy slots and find free time, meeting-room booking systems count overlapping bookings, databases merge overlapping index ranges, and video players merge downloaded byte ranges.

## Common mistakes

- Treating end == next start as a clash (it isn't here).

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n log n) time and O(1) extra space.
</details>

<details><summary>Space?</summary>
O(1) extra apart from the sort.
</details>

## Quick revision

- **Problem:** Check if one person can attend every meeting.
- **Brute force:** compare every pair. O(n²).
- **Optimal:** Sort by start; if any intervals[i].start < intervals[i-1].end, return false. O(n log n) time, O(1) space.
- **Key trick:** Sorted order means you only compare neighbours.
