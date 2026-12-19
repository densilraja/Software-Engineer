# DSA: Arrays & Hashing

> **Level:** Beginner · Arrays & Hashing problems are solved by remembering what you've already seen in a HashMap or HashSet, so each lookup is O(1) instead of another loop.

## In one line

Arrays & Hashing problems are solved by remembering what you've already seen in a HashMap or HashSet, so each lookup is O(1) instead of another loop.

## Real-life analogy

A school register. Instead of walking past every desk to find if Ravi is present, you look at his row in the register. A HashMap is that register: jump straight to the answer by name.

## Why it exists

- **Without it:** you compare every element with every other element using two nested loops, which is O(n²) and times out for n = 100,000.
- **With it:** one pass stores what you've seen (value → index, value → count, key → group), and each check is an O(1) lookup, giving O(n).

## How it works

Each numbered step below matches one move in the animation above.

1. **nums[i]** → **need = target - x** (`x = 2`): Take the first number. We need 9 - 2 = 7. _(i = 0, need = 7)_
2. **need = target - x** → **HashMap seen** (`7 in map?`): The map is empty, so 7 has not been seen yet. _(map = {})_
3. **nums[i]** → **HashMap seen** (`put 2 → 0`): Remember 2 at index 0 for later numbers. _(map = {2:0})_
4. **nums[i]** → **need = target - x** (`x = 7`): Next number 7 needs 9 - 7 = 2. _(i = 1, need = 2)_
5. **need = target - x** → **HashMap seen** (`2 in map? yes`): 2 was seen at index 0: one O(1) lookup instead of a second loop.
6. **HashMap seen** → **Answer** (`[0, 1]`): Return the stored index and the current index. _(answer = [0, 1])_

## Small example

The core template: one pass, a map of what you've seen, and an O(1) question for each new element.

```java
public class Main {
    // "Have I seen this before?" template
    static boolean hasDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int x : nums) {
            if (!seen.add(x)) return true;   // add() returns false if x was already there
        }
        return false;
    }

    // "Count things" template
    static Map<Character, Integer> counts(String s) {
        Map<Character, Integer> freq = new TreeMap<>();
        for (char c : s.toCharArray()) freq.merge(c, 1, Integer::sum);
        return freq;
    }

    public static void main(String[] args) {
        System.out.println(hasDuplicate(new int[]{3, 1, 4, 1, 5}));
        System.out.println(hasDuplicate(new int[]{3, 1, 4}));
        System.out.println(counts("banana"));
    }
}
```

**Expected output:**

```text
true
false
{a=3, b=1, n=2}
```

## Hands-on: more code and commands

### How to recognise this pattern

- "Find a pair / complement" → store value → index in a HashMap.
- "Any duplicates?" or "unique" → HashSet.
- "Anagram", "frequency", "most common" → counting array (int[26]) or HashMap of counts.
- "Group things that are the same in some way" → HashMap from a canonical key to a list.
- "Without division" or "except self" → prefix and suffix arrays.
- "O(n) but sorted would be easy" → a HashSet can often replace sorting.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Two Sum](#lesson=dsa-arrays-hashing/two-sum) | Easy | look up target - x before storing x |
| 2 | [Contains Duplicate](#lesson=dsa-arrays-hashing/contains-duplicate) | Easy | Add each number to a HashSet; if add() returns false, it was already there. |
| 3 | [Valid Anagram](#lesson=dsa-arrays-hashing/valid-anagram) | Easy | Count letters with an int[26]: +1 for each char of s, -1 for each char of t; all zeros means anagram. |
| 4 | [Majority Element](#lesson=dsa-arrays-hashing/majority-element) | Easy | Boyer-Moore voting: keep a candidate and a counter; same value +1, different value -1, and pick a new candidate when the counter hits 0. |
| 5 | [Find the Number of Good Pairs I](#lesson=dsa-arrays-hashing/good-pairs-i) | Easy | The same double loop is already optimal for n, m ≤ 50 (at most 2,500 checks). |
| 6 | [Group Anagrams](#lesson=dsa-arrays-hashing/group-anagrams) | Medium | Map each word to a key (its sorted letters, or a 26-count signature) and collect words in a HashMap<key, list>. |
| 7 | [Top K Frequent Elements](#lesson=dsa-arrays-hashing/top-k-frequent) | Medium | Count with a HashMap, then bucket sort: bucket[f] holds numbers seen f times; walk buckets from high to low until k are collected. |
| 8 | [Product of Array Except Self](#lesson=dsa-arrays-hashing/product-except-self) | Medium | First pass stores the product of everything to the left in answer[i]; second pass multiplies in a running product of everything to the right. |
| 9 | [Valid Sudoku](#lesson=dsa-arrays-hashing/valid-sudoku) | Medium | One pass over the cells; record strings like "5 in row 0", "5 in col 3", "5 in box 0-1" in a single HashSet; a failed add means a repeat. |
| 10 | [Longest Consecutive Sequence](#lesson=dsa-arrays-hashing/longest-consecutive) | Medium | Put all numbers in a HashSet; for each x where x - 1 is NOT in the set, count x, x+1, x+2... while they exist. |
| 11 | [Encode and Decode Strings](#lesson=dsa-arrays-hashing/encode-decode-strings) | Medium | Write each string as length + '#' + string; when decoding, read digits up to '#', then take exactly that many characters. |
| 12 | [Sort Colors (Dutch National Flag)](#lesson=dsa-arrays-hashing/sort-colors) | Medium | Dutch National Flag: pointers low, mid, high; 0 swaps to low, 2 swaps to high, 1 just moves mid. |
| 13 | [Next Permutation](#lesson=dsa-arrays-hashing/next-permutation) | Medium | From the right, find the first i with a[i] < a[i+1]; swap a[i] with the rightmost element bigger than it; reverse the suffix after i. |
| 14 | [Find the Number of Good Pairs II](#lesson=dsa-arrays-hashing/good-pairs-ii) | Medium | Keep only nums1 values divisible by k and store cnt[a / k]. For each distinct value b in nums2, add cnt[b] + cnt[2b] + cnt[3b] + ... up to the max, times how often b appears. |
| 15 | [Minimum Array Changes to Make Differences Equal](#lesson=dsa-arrays-hashing/min-array-changes) | Medium | For each pair with d = |a-b| and reach = max(max(a,b), k - min(a,b)): X = d costs 0, X ≤ reach costs 1, larger X costs 2. Count d values, and count how many pairs have reach < X with a prefix sum, then cost(X) = pairs - same[X] + tooFar(X). |

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Using a nested loop when a HashMap lookup would do.
- Mutating a map while iterating over it.
- Using an int[] key in a HashMap (arrays use identity equality); convert to a String or List.
- Forgetting that HashMap iteration order is not sorted; use TreeMap or sort when order matters.

## Interview corner

<details><summary>Why is a HashMap lookup O(1)?</summary>
The key's hashCode picks a bucket directly, so on average only one or two entries are compared. In the worst case (many collisions) it degrades, but Java 8+ turns long bucket chains into balanced trees, giving O(log n).
</details>

<details><summary>When would you use an int[26] instead of a HashMap?</summary>
When keys are a small fixed range like lowercase letters. An array is faster and uses less memory than boxing characters into a HashMap.
</details>

<details><summary>What is the space-time trade-off in these problems?</summary>
We spend O(n) extra memory on the map or set to save time, turning O(n²) comparisons into O(n) lookups.
</details>

## Quick revision

- **Pattern:** remember what you've seen in a HashMap or HashSet.
- **Pairs:** store value → index; look up target - x.
- **Counts:** int[26] for letters, HashMap otherwise.
- **Groups:** HashMap from a canonical key (sorted string, count signature) to a list.
- **Cost:** O(n) time, O(n) space instead of O(n²) time.
