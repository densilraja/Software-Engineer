# Group Anagrams

> **Level:** Intermediate · Group the strings that are anagrams of each other.

## In one line

Group the strings that are anagrams of each other.

## Real-life analogy

Sorting letters at a post office by PIN code. Every word gets a "PIN" made from its sorted letters ("eat" → "aet"), and words with the same PIN go in the same bag.

## Why it exists

- **Without it:** the brute force way is to compare every pair of words with an anagram check and merge groups. That takes O(n² · k) time and O(n) extra space.
- **With it:** Map each word to a key (its sorted letters, or a 26-count signature) and collect words in a HashMap<key, list>. That takes O(n · k log k) time and O(n · k) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **word** → **key = sorted letters** (`eat → aet`): Sort the letters to get the key. _(word = eat, key = aet)_
2. **key = sorted letters** → **HashMap key → list** (`aet: [eat]`): New key: start a new list.
3. **word** → **key = sorted letters** (`tea → aet`): Same key as eat. _(word = tea, key = aet)_
4. **key = sorted letters** → **HashMap key → list** (`aet: [eat, tea]`): Append to the existing group.
5. **word** → **HashMap key → list** (`tan, nat → ant`): tan and nat share key ant; bat gets abt; ate joins aet. _(groups = 3)_
6. **HashMap key → list** → **Groups** (`3 groups`): Return the map's values.

## Small example

**Problem** (Medium · LeetCode 49 · Blind 75): Given an array of strings, group the anagrams together. Order of groups doesn't matter.

**Examples:**

- `["eat","tea","tan","ate","nat","bat"]  →  [["bat"],["nat","tan"],["ate","eat","tea"]]`

```java
public class Main {
    static List<List<String>> groupAnagrams(String[] words) {
        Map<String, List<String>> groups = new TreeMap<>();      // TreeMap only for stable printing
        for (String w : words) {
            char[] c = w.toCharArray();
            Arrays.sort(c);
            groups.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);
        }
        return new ArrayList<>(groups.values());
    }

    static String countKey(String w) {
        int[] cnt = new int[26];
        for (char ch : w.toCharArray()) cnt[ch - 'a']++;
        StringBuilder sb = new StringBuilder();
        for (int x : cnt) sb.append('#').append(x);
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(groupAnagrams(new String[]{"eat", "tea", "tan", "ate", "nat", "bat"}));
        System.out.println(countKey("eat").equals(countKey("tea")));
    }
}
```

**Expected output:**

```text
[[bat], [eat, tea, ate], [tan, nat]]
true
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | compare every pair of words with an anagram check and merge groups. | O(n² · k) | O(n) |
| Optimal | Map each word to a key (its sorted letters, or a 26-count signature) and collect words in a HashMap<key, list>. | O(n · k log k) | O(n · k) |

### Key trick

Anagrams share a canonical form. Choose a key that is identical for all anagrams and different otherwise.

### Follow-ups interviewers ask

- Very long words? Use the 26-count signature as the key to avoid sorting.
- Stream of words? Same map, append as they arrive.

## Real project use

HashMaps are everywhere in backend code: caching lookups by id, de-duplicating events, counting page views, grouping orders by customer. The same "have I seen this before?" trick decides whether a batch job takes seconds or hours.

## Common mistakes

- Using char[] as a map key (arrays compare by identity). Convert to a String.
- Building the count key without separators, so counts like 1,11 and 11,1 collide.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n · k log k) time and O(n · k) extra space. With a count signature instead of sorting, time is O(n · k).
</details>

<details><summary>Sorted key or count key?</summary>
Sorted key costs O(k log k) per word and is simple. A count key like "#1#0#2..." costs O(k) and is better for long words.
</details>

## Quick revision

- **Problem:** Group the strings that are anagrams of each other.
- **Brute force:** compare every pair of words with an anagram check and merge groups. O(n² · k).
- **Optimal:** Map each word to a key (its sorted letters, or a 26-count signature) and collect words in a HashMap<key, list>. O(n · k log k) time, O(n · k) space.
- **Key trick:** Anagrams share a canonical form. Choose a key that is identical for all anagrams and different otherwise.
