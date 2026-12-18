# Word Break

> **Level:** Intermediate · Check whether a string can be split into dictionary words.

## In one line

Check whether a string can be split into dictionary words.

## Real-life analogy

Reading a hashtag like #ilovejava and checking if it can be broken into real words.

## Why it exists

- **Without it:** the brute force way is to recursion trying every prefix. That takes O(2^n) time and O(n) extra space.
- **With it:** dp[0] = true; dp[i] = true if some j < i has dp[j] and s.substring(j, i) in the set. Limit j to the max word length. That takes O(n² ) substring checks time and O(n) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **prefix length i** → **split point j** (`dp[4]: "leet"`): dp[0] true and "leet" is a word. _(i = 4, dp = T...T)_
2. **prefix length i** → **split point j** (`dp[5..7]`): No split works: "leetc", "c", "co"... aren't words.
3. **split point j** → **dp[]** (`dp[8]: j = 4, "code"`): dp[4] true and "code" is a word. _(i = 8, dp = T...T...T)_
4. **dp[]** → **dp[n]** (`true`): leet + code.

## Small example

**Problem** (Medium · LeetCode 139 · Blind 75): Given `s` and `wordDict`, return `true` if s can be segmented into a sequence of dictionary words (reuse allowed).

**Examples:**

- `"leetcode", [leet,code]            →  true`
- `"applepenapple", [apple,pen]       →  true`
- `"catsandog", [cats,dog,sand,and,cat] →  false`

```java
public class Main {
    static boolean wordBreak(String s, List<String> dict) {
        Set<String> words = new HashSet<>(dict);
        boolean[] dp = new boolean[s.length() + 1];
        dp[0] = true;
        for (int i = 1; i <= s.length(); i++)
            for (int j = 0; j < i && !dp[i]; j++)
                dp[i] = dp[j] && words.contains(s.substring(j, i));
        return dp[s.length()];
    }

    public static void main(String[] args) {
        System.out.println(wordBreak("leetcode", List.of("leet", "code")) + " "
            + wordBreak("applepenapple", List.of("apple", "pen")) + " "
            + wordBreak("catsandog", List.of("cats", "dog", "sand", "and", "cat")));
    }
}
```

**Expected output:**

```text
true true false
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | recursion trying every prefix. | O(2^n) | O(n) |
| Optimal | dp[0] = true; dp[i] = true if some j < i has dp[j] and s.substring(j, i) in the set. Limit j to the max word length. | O(n² ) substring checks | O(n) |

### Key trick

dp[i] means 'the first i characters can be split'.

### Follow-ups interviewers ask

- Return all sentences (LeetCode 140)? Memoised backtracking.
- Trie of words speeds up the inner loop.

## Real project use

Spell checkers and text tools segment words with DP (Word Break), compilers use DP for optimal instruction selection, and payment systems use coin-change style DP to make change or split amounts.

## Common mistakes

- Greedy longest match.
- Not using a HashSet for the dictionary.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(n² ) substring checks time and O(n) extra space.
</details>

<details><summary>Why does catsandog fail?</summary>
cats+and or cat+sand both leave "og", which isn't a word.
</details>

## Quick revision

- **Problem:** Check whether a string can be split into dictionary words.
- **Brute force:** recursion trying every prefix. O(2^n).
- **Optimal:** dp[0] = true; dp[i] = true if some j < i has dp[j] and s.substring(j, i) in the set. Limit j to the max word length. O(n² ) substring checks time, O(n) space.
- **Key trick:** dp[i] means 'the first i characters can be split'.
