# 3Sum

> **Level:** Intermediate · Find all unique triplets in the array that sum to zero.

## In one line

Find all unique triplets in the array that sum to zero.

## Real-life analogy

Picking teams of three whose scores balance to zero. Line everyone up by score, fix the first member, then use two pointers on the rest to find partners, skipping people with the same score you've already tried.

## Why it exists

- **Without it:** the brute force way is to try all triples and de-duplicate with a set. That takes O(n³) time and O(n) extra space.
- **With it:** Sort; for each i, run Two Sum II on the part after i for target -nums[i]; skip equal values to avoid duplicates. That takes O(n²) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **fixed nums[i]** → **l** (`i=0 (-4)`): Need l + r = 4; max is 1 + 2 = 3, no match. _(i = 0)_
2. **fixed nums[i]** → **l** (`i=1 (-1)`): Need l + r = 1. _(i = 1, l = 2, r = 5)_
3. **l** → **triplets** (`-1 + 2 = 1 → [-1,-1,2]`): Match. Move both pointers. _(l = 3, r = 4)_
4. **l** → **triplets** (`0 + 1 = 1 → [-1,0,1]`): Second match.
5. **fixed nums[i]** → **fixed nums[i]** (`i=2 (-1) skip`): Same as previous fixed value: skip to avoid duplicates. _(i = 2)_
6. **triplets** (`2 triplets`): O(n²) total.

## Small example

**Problem** (Medium · LeetCode 15 · Blind 75): Given `nums`, return all unique triplets [a, b, c] with a + b + c = 0. No duplicate triplets.

**Examples:**

- `[-1, 0, 1, 2, -1, -4]  →  [[-1, -1, 2], [-1, 0, 1]]`

```java
public class Main {
    static List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;          // skip duplicate fixed value
            int l = i + 1, r = nums.length - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum < 0) l++;
                else if (sum > 0) r--;
                else {
                    res.add(List.of(nums[i], nums[l], nums[r]));
                    l++; r--;
                    while (l < r && nums[l] == nums[l - 1]) l++;     // skip duplicate left values
                }
            }
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(threeSum(new int[]{-1, 0, 1, 2, -1, -4}));
        System.out.println(threeSum(new int[]{0, 0, 0, 0}));
    }
}
```

**Expected output:**

```text
[[-1, -1, 2], [-1, 0, 1]]
[[0, 0, 0]]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | try all triples and de-duplicate with a set. | O(n³) | O(n) |
| Optimal | Sort; for each i, run Two Sum II on the part after i for target -nums[i]; skip equal values to avoid duplicates. | O(n²) | O(1) |

### Key trick

Skip duplicates in two places: the fixed element (nums[i] == nums[i-1]) and the left pointer after a match.

### Follow-ups interviewers ask

- 3Sum Closest? Track the minimum |sum - target|.
- 4Sum? Add one more outer loop: O(n³).

## Real project use

Two-pointer merges are how databases join sorted data (merge join), how log files from two servers are merged by timestamp, and how in-place array clean-ups avoid allocating new memory in hot paths.

## Common mistakes

- Duplicate triplets from not skipping equal values.
- Stopping after the first match instead of moving both pointers.
- Not breaking early when nums[i] > 0.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n²) time and O(1) extra space. Ignoring the output and the sort's own space.
</details>

<details><summary>Why sort first?</summary>
Sorting enables two pointers and puts duplicates next to each other so they're easy to skip.
</details>

## Quick revision

- **Problem:** Find all unique triplets in the array that sum to zero.
- **Brute force:** try all triples and de-duplicate with a set. O(n³).
- **Optimal:** Sort; for each i, run Two Sum II on the part after i for target -nums[i]; skip equal values to avoid duplicates. O(n²) time, O(1) space.
- **Key trick:** Skip duplicates in two places: the fixed element (nums[i] == nums[i-1]) and the left pointer after a match.
