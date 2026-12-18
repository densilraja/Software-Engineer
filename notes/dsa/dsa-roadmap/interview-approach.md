# How to Approach Any Interview Problem

> **Level:** Beginner · A repeatable six-step routine for solving and explaining a coding problem in an interview.

## In one line

A repeatable six-step routine for solving and explaining a coding problem in an interview.

## Real-life analogy

A pilot's pre-flight checklist. Even experienced pilots follow it every time, because skipping a step is how mistakes happen under pressure.

## Why it exists

- **Without it:** the brute force way is to start coding the first idea immediately. That takes risky time and - extra space.
- **With it:** Spend the first 10 minutes on clarify, brute force and optimise. Get agreement before coding. That takes 45 min time and - extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **1. Clarify** → **2. Brute force** (`"can there be duplicates?"`): Two Sum: yes, and exactly one answer. _(minute = 3)_
2. **2. Brute force** → **3. Optimise** (`all pairs: O(n²)`): Say it, then ask what's repeated: searching for the complement. _(minute = 6)_
3. **3. Optimise** → **4. Code** (`HashMap: O(n)`): Agree on the plan before typing. _(minute = 12)_
4. **4. Code** → **5. Dry run** (`[2,7,11,15], 9`): Walk through: 2 stored, 7 finds 2. _(minute = 30)_
5. **5. Dry run** → **6. Test** (`[3,3], negatives, empty`): Edge cases pass. _(minute = 38)_

## Small example

**Problem** (Easy): Given any coding question in a 45-minute interview, structure your time so the interviewer sees clear thinking, working code and tested edge cases.

**Examples:**

- `1. Clarify (3-5 min): inputs, sizes, duplicates, negatives, empty input, expected output format`
- `2. Brute force (3 min): say it and its complexity, even if obvious`
- `3. Optimise (5-10 min): find the repeated work, pick the pattern, state the new complexity`
- `4. Code (15 min): clear names, helper functions, talk while typing`
- `5. Dry run (5 min): walk a small example line by line`
- `6. Test (5 min): edge cases (empty, one item, all same, negatives, overflow)`

```java
public class Main {
    // Example: the routine applied to "Two Sum", with the checks you'd say out loud
    static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();          // optimised: O(n) time, O(n) space
        for (int i = 0; i < nums.length; i++) {
            Integer j = seen.get(target - nums[i]);
            if (j != null) return new int[]{j, i};
            seen.put(nums[i], i);
        }
        return new int[0];                                     // clarified: return empty if none
    }

    public static void main(String[] args) {
        System.out.println("normal     " + Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));
        System.out.println("duplicates " + Arrays.toString(twoSum(new int[]{3, 3}, 6)));
        System.out.println("negatives  " + Arrays.toString(twoSum(new int[]{-1, -2, -3, -4}, -6)));
        System.out.println("no answer  " + Arrays.toString(twoSum(new int[]{1, 2}, 7)));
        System.out.println("empty      " + Arrays.toString(twoSum(new int[0], 1)));
    }
}
```

**Expected output:**

```text
normal     [0, 1]
duplicates [0, 1]
negatives  [1, 3]
no answer  []
empty      []
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | start coding the first idea immediately. | risky | - |
| Optimal | Spend the first 10 minutes on clarify, brute force and optimise. Get agreement before coding. | 45 min | - |

### Key trick

Saying the brute force out loud earns credit and often reveals the optimisation.

### Follow-ups interviewers ask

- Stuck? Try a smaller example by hand, or ask what information you're recomputing.
- Finished early? Discuss trade-offs, alternative approaches, and how it scales.

## Real project use

Interviewers at product companies rarely ask a problem you've seen word for word. They ask a variation, so the skill that transfers is spotting the pattern from the constraints and wording, then adapting a template you already know.

## Common mistakes

- Silent coding.
- Not asking about input size.
- Skipping the dry run and missing an off-by-one.
- Arguing with hints instead of using them.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
45 min time and - extra space.
</details>

<details><summary>What if I don't know the optimal solution?</summary>
Code the brute force cleanly and correctly. A working O(n²) with a clear explanation beats a broken O(n).
</details>

<details><summary>How do I handle a hint?</summary>
Repeat it in your own words, connect it to a pattern, and try it. Hints are part of the interview, not a penalty.
</details>

## Quick revision

- **Problem:** A repeatable six-step routine for solving and explaining a coding problem in an interview.
- **Brute force:** start coding the first idea immediately. risky.
- **Optimal:** Spend the first 10 minutes on clarify, brute force and optimise. Get agreement before coding. 45 min time, - space.
- **Key trick:** Saying the brute force out loud earns credit and often reveals the optimisation.
- **Clarify:** size, duplicates, negatives, empty input.
- **Brute force:** always say it with its complexity.
- **Optimise:** remove the repeated work.
- **Dry run + test:** small example, then edge cases.
