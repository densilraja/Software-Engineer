FLOWS["dsa-roadmap/pattern-cheatsheet"] = {
  "title": "Pattern Cheatsheet: If You See X, Think Y",
  "nodes": [
    {
      "id": "read",
      "label": "read problem",
      "sub": "",
      "icon": "📖",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "cons",
      "label": "check constraints",
      "sub": "n decides Big-O",
      "icon": "📏",
      "x": 500,
      "y": 130,
      "w": 193
    },
    {
      "id": "match",
      "label": "match signals",
      "sub": "",
      "icon": "🧩",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "tmpl",
      "label": "recall template",
      "sub": "",
      "icon": "📝",
      "x": 150,
      "y": 390,
      "w": 175
    },
    {
      "id": "ans",
      "label": "adapt and code",
      "sub": "",
      "icon": "✅",
      "x": 850,
      "y": 390,
      "w": 166
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "read",
          "to": "cons",
          "label": "\"top k frequent\"",
          "note": "n up to 10^5.",
          "vars": {
            "n": "1e5"
          },
          "code": "public class Main {\n    static final String[][] RULES = {\n        {\"sorted\", \"Two Pointers / Binary Search\"},\n        {\"substring\", \"Sliding Window\"},\n        {\"subarray sum\", \"Prefix Sum + HashMap\"},\n        {\"next greater\", \"Monotonic Stack\"},\n        {\"top k\", \"Heap\"},\n        {\"all subsets\", \"Backtracking\"},\n        {\"grid\", \"BFS / DFS\"},\n        {\"prerequisite\", \"Topological Sort\"},\n        {\"number of ways\", \"Dynamic Programming\"},\n        {\"intervals\", \"Sort + Sweep\"},\n        {\"prefix\", \"Trie\"},\n        {\"appears twice\", \"XOR\"}\n    };\n\n    static String suggest(String problem) {\n        String p = problem.toLowerCase();\n        List<String> hits = new ArrayList<>();\n        for (String[] r : RULES) if (p.contains(r[0])) hits.add(r[1]);\n        return hits.isEmpty() ? \"write the brute force, then find the repeated work\" : String.join(\" + \", hits);\n    }\n\n    public static void main(String[] args) {\n        String[] problems = {\n            \"Given a sorted array, find two numbers that add up to target\",\n            \"Longest substring without repeating characters\",\n            \"Count the number of ways to climb n stairs\",\n            \"Return the top k frequent elements\",\n            \"Can you finish all courses given prerequisite pairs?\",\n            \"Every element appears twice except one\"\n        };\n        for (String q : problems) System.out.println(q + \"  ->  \" + suggest(q));\n    }\n}"
        },
        {
          "from": "cons",
          "to": "match",
          "label": "needs O(n log n) or better",
          "note": "Rules out sorting pairs of everything twice.",
          "vars": {
            "budget": "n log n"
          },
          "code": "public class Main {\n    static final String[][] RULES = {\n        {\"sorted\", \"Two Pointers / Binary Search\"},\n        {\"substring\", \"Sliding Window\"},\n        {\"subarray sum\", \"Prefix Sum + HashMap\"},\n        {\"next greater\", \"Monotonic Stack\"},\n        {\"top k\", \"Heap\"},\n        {\"all subsets\", \"Backtracking\"},\n        {\"grid\", \"BFS / DFS\"},\n        {\"prerequisite\", \"Topological Sort\"},\n        {\"number of ways\", \"Dynamic Programming\"},\n        {\"intervals\", \"Sort + Sweep\"},\n        {\"prefix\", \"Trie\"},\n        {\"appears twice\", \"XOR\"}\n    };\n\n    static String suggest(String problem) {\n        String p = problem.toLowerCase();\n        List<String> hits = new ArrayList<>();\n        for (String[] r : RULES) if (p.contains(r[0])) hits.add(r[1]);\n        return hits.isEmpty() ? \"write the brute force, then find the repeated work\" : String.join(\" + \", hits);\n    }\n\n    public static void main(String[] args) {\n        String[] problems = {\n            \"Given a sorted array, find two numbers that add up to target\",\n            \"Longest substring without repeating characters\",\n            \"Count the number of ways to climb n stairs\",\n            \"Return the top k frequent elements\",\n            \"Can you finish all courses given prerequisite pairs?\",\n            \"Every element appears twice except one\"\n        };\n        for (String q : problems) System.out.println(q + \"  ->  \" + suggest(q));\n    }\n}"
        },
        {
          "from": "match",
          "to": "tmpl",
          "label": "\"top k\" → heap",
          "note": "Or bucket sort for O(n).",
          "kind": "ok",
          "vars": {
            "pattern": "Heap"
          },
          "code": "public class Main {\n    static final String[][] RULES = {\n        {\"sorted\", \"Two Pointers / Binary Search\"},\n        {\"substring\", \"Sliding Window\"},\n        {\"subarray sum\", \"Prefix Sum + HashMap\"},\n        {\"next greater\", \"Monotonic Stack\"},\n        {\"top k\", \"Heap\"},\n        {\"all subsets\", \"Backtracking\"},\n        {\"grid\", \"BFS / DFS\"},\n        {\"prerequisite\", \"Topological Sort\"},\n        {\"number of ways\", \"Dynamic Programming\"},\n        {\"intervals\", \"Sort + Sweep\"},\n        {\"prefix\", \"Trie\"},\n        {\"appears twice\", \"XOR\"}\n    };\n\n    static String suggest(String problem) {\n        String p = problem.toLowerCase();\n        List<String> hits = new ArrayList<>();\n        for (String[] r : RULES) if (p.contains(r[0])) hits.add(r[1]);\n        return hits.isEmpty() ? \"write the brute force, then find the repeated work\" : String.join(\" + \", hits);\n    }\n\n    public static void main(String[] args) {\n        String[] problems = {\n            \"Given a sorted array, find two numbers that add up to target\",\n            \"Longest substring without repeating characters\",\n            \"Count the number of ways to climb n stairs\",\n            \"Return the top k frequent elements\",\n            \"Can you finish all courses given prerequisite pairs?\",\n            \"Every element appears twice except one\"\n        };\n        for (String q : problems) System.out.println(q + \"  ->  \" + suggest(q));\n    }\n}"
        },
        {
          "from": "tmpl",
          "to": "ans",
          "label": "count map + size-k heap",
          "note": "O(n log k).",
          "kind": "ok",
          "code": "public class Main {\n    static final String[][] RULES = {\n        {\"sorted\", \"Two Pointers / Binary Search\"},\n        {\"substring\", \"Sliding Window\"},\n        {\"subarray sum\", \"Prefix Sum + HashMap\"},\n        {\"next greater\", \"Monotonic Stack\"},\n        {\"top k\", \"Heap\"},\n        {\"all subsets\", \"Backtracking\"},\n        {\"grid\", \"BFS / DFS\"},\n        {\"prerequisite\", \"Topological Sort\"},\n        {\"number of ways\", \"Dynamic Programming\"},\n        {\"intervals\", \"Sort + Sweep\"},\n        {\"prefix\", \"Trie\"},\n        {\"appears twice\", \"XOR\"}\n    };\n\n    static String suggest(String problem) {\n        String p = problem.toLowerCase();\n        List<String> hits = new ArrayList<>();\n        for (String[] r : RULES) if (p.contains(r[0])) hits.add(r[1]);\n        return hits.isEmpty() ? \"write the brute force, then find the repeated work\" : String.join(\" + \", hits);\n    }\n\n    public static void main(String[] args) {\n        String[] problems = {\n            \"Given a sorted array, find two numbers that add up to target\",\n            \"Longest substring without repeating characters\",\n            \"Count the number of ways to climb n stairs\",\n            \"Return the top k frequent elements\",\n            \"Can you finish all courses given prerequisite pairs?\",\n            \"Every element appears twice except one\"\n        };\n        for (String q : problems) System.out.println(q + \"  ->  \" + suggest(q));\n    }\n}"
        }
      ]
    }
  ]
};
