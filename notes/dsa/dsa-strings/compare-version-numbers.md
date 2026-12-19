# Compare Version Numbers

> **Level:** Intermediate · Compare two version strings like 1.01 and 1.001 revision by revision.

## In one line

Compare two version strings like 1.01 and 1.001 revision by revision.

## Real-life analogy

Your app checks whether the installed version 2.4 is older than the minimum 2.4.1 before forcing an update. It compares 2 with 2, 4 with 4, then 0 (missing) with 1.

## Why it exists

- **Without it:** the brute force way is to compare the strings directly; this is wrong because "1.10" > "1.9" as numbers but not as text. That takes O(n) time and O(n) extra space.
- **With it:** Walk both strings with two indices, parse each revision number on the fly, and compare; use 0 when one side has run out. That takes O(n + m) time and O(1) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **version1 = 2.4** → **compare revision** (`2 vs 2`): First revisions are equal. _(a = 2, b = 2)_
2. **version2 = 2.4.1** → **compare revision** (`4 vs 4`): Second revisions are equal. _(a = 4, b = 4)_
3. **version2 = 2.4.1** → **compare revision** (`0 vs 1`): version1 has no third part, so it counts as 0. _(a = 0, b = 1)_
4. **compare revision** → **Answer** (`return -1`): 2.4 is older: the app asks the user to update.

## Small example

**Problem** (Medium · LeetCode 165): Given `version1` and `version2`, split each by '.' and compare revisions as integers (leading zeros ignored, missing revisions count as 0). Return -1, 0 or 1.

**Examples:**

- `"1.01" vs "1.001"   →  0`
- `"1.0" vs "1.0.0.0"   →  0`
- `"0.1" vs "1.1"       →  -1`
- `"1.0.1" vs "1"       →  1`

```java
public class Main {
    static int compareVersion(String v1, String v2) {
        int i = 0, j = 0;
        while (i < v1.length() || j < v2.length()) {
            int a = 0, b = 0;
            while (i < v1.length() && v1.charAt(i) != '.') a = a * 10 + (v1.charAt(i++) - '0');
            while (j < v2.length() && v2.charAt(j) != '.') b = b * 10 + (v2.charAt(j++) - '0');
            if (a != b) return a < b ? -1 : 1;
            i++; j++;                          // skip the dots
        }
        return 0;
    }

    public static void main(String[] args) {
        System.out.println(compareVersion("1.01", "1.001"));
        System.out.println(compareVersion("1.0", "1.0.0.0"));
        System.out.println(compareVersion("0.1", "1.1"));
        System.out.println(compareVersion("2.4", "2.4.1"));
    }
}
```

**Expected output:**

```text
0
0
-1
-1
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | compare the strings directly; this is wrong because "1.10" > "1.9" as numbers but not as text. | O(n) | O(n) |
| Optimal | Walk both strings with two indices, parse each revision number on the fly, and compare; use 0 when one side has run out. | O(n + m) | O(1) |

### Key trick

Parse numbers, never compare revision text, and treat a missing revision as 0.

### Follow-ups interviewers ask

- Sort a list of versions? Use this as a Comparator.
- Semantic versions with pre-release tags (1.0.0-beta)? Pre-release sorts before the release.

## Real project use

String handling is everywhere in backend work: cleaning user input, comparing app versions before a forced update, compressing repeated log lines, and parsing CSV or query strings.

## Common mistakes

- Using split("."), which is a regex meaning any character; use split("\\.").
- Stopping at the shorter version instead of treating missing parts as 0.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n + m) time and O(1) extra space.
</details>

<details><summary>Why parse instead of comparing strings?</summary>
Text comparison is character by character, so "10" < "9". Revisions must be compared as numbers, and parsing also drops leading zeros.
</details>

## Quick revision

- **Problem:** Compare two version strings like 1.01 and 1.001 revision by revision.
- **Brute force:** compare the strings directly; this is wrong because "1.10" > "1.9" as numbers but not as text. O(n).
- **Optimal:** Walk both strings with two indices, parse each revision number on the fly, and compare; use 0 when one side has run out. O(n + m) time, O(1) space.
- **Key trick:** Parse numbers, never compare revision text, and treat a missing revision as 0.
