# DSA: Start Here

> **Level:** Beginner · Most interview problems are variations of about 20 patterns. Learn them in order (each builds on the one before), and for every new problem ask: which pattern do the signals point to?

## In one line

Most interview problems are variations of about 20 patterns. Learn them in order (each builds on the one before), and for every new problem ask: which pattern do the signals point to?

## Real-life analogy

Learning to cook from recipes versus learning techniques. Memorising 170 recipes is hard; learning 20 techniques (frying, boiling, baking) lets you cook dishes you've never seen.

## Why it exists

- **Without it:** you memorise solutions one by one and freeze when the wording changes.
- **With it:** you recognise the pattern in the first minute, recall its template and complexity, and spend the interview adapting it and explaining trade-offs.

## How it works

Each numbered step below matches one move in the animation above.

1. **Foundations** → **Linked structures** (`HashMap + pointers`): Every later pattern uses arrays, maps and two indices. _(stage = 1)_
2. **Linked structures** → **Search** (`recursion on trees`): Tree DFS is the warm-up for backtracking and graph DFS. _(stage = 2)_
3. **Search** → **Optimisation** (`memoised search = DP`): Add a cache to backtracking and you get top-down DP. _(stage = 3)_
4. **Optimisation** → **Toolbox** (`tools anywhere`): Sorting, bits and maths show up inside all the others. _(stage = 4)_

## Small example

The study order used in this section. Each stage unlocks the next.

```java
public class Main {
    public static void main(String[] args) {
        String[][] stages = {
            {"Foundations", "Arrays & Hashing, Strings, Two Pointers, Sliding Window, Prefix Sum & Kadane, Stack, Binary Search"},
            {"Linked structures", "Linked List, Trees, Tries, Heap"},
            {"Search", "Backtracking, Graphs, Advanced Graphs"},
            {"Optimisation", "1-D DP, 2-D DP, Greedy, Intervals"},
            {"Toolbox", "Math & Matrix, Bit Manipulation, Sorting & Basics"}
        };
        for (int i = 0; i < stages.length; i++) System.out.println((i + 1) + ". " + stages[i][0] + ": " + stages[i][1]);
        System.out.println("Per problem: read, brute force, spot the pattern, optimise, code, dry run, test edge cases.");
    }
}
```

**Expected output:**

```text
1. Foundations: Arrays & Hashing, Strings, Two Pointers, Sliding Window, Prefix Sum & Kadane, Stack, Binary Search
2. Linked structures: Linked List, Trees, Tries, Heap
3. Search: Backtracking, Graphs, Advanced Graphs
4. Optimisation: 1-D DP, 2-D DP, Greedy, Intervals
5. Toolbox: Math & Matrix, Bit Manipulation, Sorting & Basics
Per problem: read, brute force, spot the pattern, optimise, code, dry run, test edge cases.
```

## Hands-on: more code and commands

### How to recognise this pattern

- New to DSA: go in order and do the Easy problems of each pattern first.
- Interview in a few weeks: do the Blind 75 problems (marked in each table) and track them in the Progress tab.
- Stuck on a problem: read the 'Pattern signals' of the matching intro page, then the brute force first.
- After solving: replay the dry run and try the follow-up questions.
- Revise with the Review tab flashcards and timed interview mode.

### Problems in this pattern (easy to hard)

| # | Problem | Difficulty | Core idea |
|---|---|---|---|
| 1 | [Pattern Cheatsheet: If You See X, Think Y](#lesson=dsa-roadmap/pattern-cheatsheet) | Easy | Read constraints first (n decides the complexity), then match the wording to the table, then check the pattern's signals list on its intro page. |
| 2 | [How to Approach Any Interview Problem](#lesson=dsa-roadmap/interview-approach) | Easy | Spend the first 10 minutes on clarify, brute force and optimise. Get agreement before coding. |

## Real project use

Interviewers at product companies rarely ask a problem you've seen word for word. They ask a variation, so the skill that transfers is spotting the pattern from the constraints and wording, then adapting a template you already know.

## Common mistakes

- Jumping to Hard problems before the pattern's Easy ones.
- Reading solutions without writing the code yourself.
- Skipping the brute force; interviewers want to see you get from brute force to optimal.
- Not saying the time and space complexity out loud.

## Interview corner

<details><summary>How many problems are enough?</summary>
Quality beats count. Being able to re-solve and explain the Blind 75 from memory covers most interviews; the full list here (about 170) adds depth.
</details>

<details><summary>What should I say in the first minute?</summary>
Repeat the problem, ask about input size, duplicates, negatives and empty input, then give a brute force with its complexity.
</details>

## Quick revision

- **Order:** foundations, linked structures, search, optimisation, toolbox.
- **Per problem:** brute force first, then the pattern that removes the repeated work.
- **Blind 75:** the core list, tracked in the Progress tab.
- **Always say:** time and space complexity, and edge cases.
