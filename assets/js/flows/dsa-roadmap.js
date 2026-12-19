FLOWS["dsa-roadmap"] = {
  "title": "How the 20 patterns build on each other",
  "nodes": [
    {
      "id": "f",
      "label": "Foundations",
      "sub": "arrays, pointers, windows",
      "icon": "🧱",
      "x": 150,
      "y": 130,
      "w": 220
    },
    {
      "id": "l",
      "label": "Linked structures",
      "sub": "lists, trees, heaps",
      "icon": "🔗",
      "x": 500,
      "y": 130,
      "w": 193
    },
    {
      "id": "s",
      "label": "Search",
      "sub": "backtracking, graphs",
      "icon": "🧭",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "o",
      "label": "Optimisation",
      "sub": "DP, greedy, intervals",
      "icon": "📈",
      "x": 150,
      "y": 390,
      "w": 191.20000000000002
    },
    {
      "id": "t",
      "label": "Toolbox",
      "sub": "math, bits, sorting",
      "icon": "🧰",
      "x": 850,
      "y": 390,
      "w": 176.8
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "f",
          "to": "l",
          "label": "HashMap + pointers",
          "note": "Every later pattern uses arrays, maps and two indices.",
          "vars": {
            "stage": 1
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        String[][] stages = {\n            {\"Foundations\", \"Arrays & Hashing, Strings, Two Pointers, Sliding Window, Prefix Sum & Kadane, Stack, Binary Search\"},\n            {\"Linked structures\", \"Linked List, Trees, Tries, Heap\"},\n            {\"Search\", \"Backtracking, Graphs, Advanced Graphs\"},\n            {\"Optimisation\", \"1-D DP, 2-D DP, Greedy, Intervals\"},\n            {\"Toolbox\", \"Math & Matrix, Bit Manipulation, Sorting & Basics\"}\n        };\n        for (int i = 0; i < stages.length; i++) System.out.println((i + 1) + \". \" + stages[i][0] + \": \" + stages[i][1]);\n        System.out.println(\"Per problem: read, brute force, spot the pattern, optimise, code, dry run, test edge cases.\");\n    }\n}"
        },
        {
          "from": "l",
          "to": "s",
          "label": "recursion on trees",
          "note": "Tree DFS is the warm-up for backtracking and graph DFS.",
          "vars": {
            "stage": 2
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        String[][] stages = {\n            {\"Foundations\", \"Arrays & Hashing, Strings, Two Pointers, Sliding Window, Prefix Sum & Kadane, Stack, Binary Search\"},\n            {\"Linked structures\", \"Linked List, Trees, Tries, Heap\"},\n            {\"Search\", \"Backtracking, Graphs, Advanced Graphs\"},\n            {\"Optimisation\", \"1-D DP, 2-D DP, Greedy, Intervals\"},\n            {\"Toolbox\", \"Math & Matrix, Bit Manipulation, Sorting & Basics\"}\n        };\n        for (int i = 0; i < stages.length; i++) System.out.println((i + 1) + \". \" + stages[i][0] + \": \" + stages[i][1]);\n        System.out.println(\"Per problem: read, brute force, spot the pattern, optimise, code, dry run, test edge cases.\");\n    }\n}"
        },
        {
          "from": "s",
          "to": "o",
          "label": "memoised search = DP",
          "note": "Add a cache to backtracking and you get top-down DP.",
          "kind": "ok",
          "vars": {
            "stage": 3
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        String[][] stages = {\n            {\"Foundations\", \"Arrays & Hashing, Strings, Two Pointers, Sliding Window, Prefix Sum & Kadane, Stack, Binary Search\"},\n            {\"Linked structures\", \"Linked List, Trees, Tries, Heap\"},\n            {\"Search\", \"Backtracking, Graphs, Advanced Graphs\"},\n            {\"Optimisation\", \"1-D DP, 2-D DP, Greedy, Intervals\"},\n            {\"Toolbox\", \"Math & Matrix, Bit Manipulation, Sorting & Basics\"}\n        };\n        for (int i = 0; i < stages.length; i++) System.out.println((i + 1) + \". \" + stages[i][0] + \": \" + stages[i][1]);\n        System.out.println(\"Per problem: read, brute force, spot the pattern, optimise, code, dry run, test edge cases.\");\n    }\n}"
        },
        {
          "from": "o",
          "to": "t",
          "label": "tools anywhere",
          "note": "Sorting, bits and maths show up inside all the others.",
          "kind": "ok",
          "vars": {
            "stage": 4
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        String[][] stages = {\n            {\"Foundations\", \"Arrays & Hashing, Strings, Two Pointers, Sliding Window, Prefix Sum & Kadane, Stack, Binary Search\"},\n            {\"Linked structures\", \"Linked List, Trees, Tries, Heap\"},\n            {\"Search\", \"Backtracking, Graphs, Advanced Graphs\"},\n            {\"Optimisation\", \"1-D DP, 2-D DP, Greedy, Intervals\"},\n            {\"Toolbox\", \"Math & Matrix, Bit Manipulation, Sorting & Basics\"}\n        };\n        for (int i = 0; i < stages.length; i++) System.out.println((i + 1) + \". \" + stages[i][0] + \": \" + stages[i][1]);\n        System.out.println(\"Per problem: read, brute force, spot the pattern, optimise, code, dry run, test edge cases.\");\n    }\n}"
        }
      ]
    }
  ]
};
