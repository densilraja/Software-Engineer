FLOWS["dsa-dp-1d/word-break"] = {
  "title": "Word Break",
  "nodes": [
    {
      "id": "i",
      "label": "prefix length i",
      "sub": "",
      "icon": "📏",
      "x": 150,
      "y": 130,
      "w": 175
    },
    {
      "id": "j",
      "label": "split point j",
      "sub": "",
      "icon": "✂️",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "dp",
      "label": "dp[]",
      "sub": "",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "dp[n]",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "i",
          "to": "j",
          "label": "dp[4]: \"leet\"",
          "note": "dp[0] true and \"leet\" is a word.",
          "kind": "ok",
          "vars": {
            "i": 4,
            "dp": "T...T"
          },
          "code": "public class Main {\n    static boolean wordBreak(String s, List<String> dict) {\n        Set<String> words = new HashSet<>(dict);\n        boolean[] dp = new boolean[s.length() + 1];\n        dp[0] = true;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = 0; j < i && !dp[i]; j++)\n                dp[i] = dp[j] && words.contains(s.substring(j, i));\n        return dp[s.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(wordBreak(\"leetcode\", List.of(\"leet\", \"code\")) + \" \"\n            + wordBreak(\"applepenapple\", List.of(\"apple\", \"pen\")) + \" \"\n            + wordBreak(\"catsandog\", List.of(\"cats\", \"dog\", \"sand\", \"and\", \"cat\")));\n    }\n}"
        },
        {
          "from": "i",
          "to": "j",
          "label": "dp[5..7]",
          "note": "No split works: \"leetc\", \"c\", \"co\"... aren't words.",
          "kind": "err",
          "code": "public class Main {\n    static boolean wordBreak(String s, List<String> dict) {\n        Set<String> words = new HashSet<>(dict);\n        boolean[] dp = new boolean[s.length() + 1];\n        dp[0] = true;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = 0; j < i && !dp[i]; j++)\n                dp[i] = dp[j] && words.contains(s.substring(j, i));\n        return dp[s.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(wordBreak(\"leetcode\", List.of(\"leet\", \"code\")) + \" \"\n            + wordBreak(\"applepenapple\", List.of(\"apple\", \"pen\")) + \" \"\n            + wordBreak(\"catsandog\", List.of(\"cats\", \"dog\", \"sand\", \"and\", \"cat\")));\n    }\n}"
        },
        {
          "from": "j",
          "to": "dp",
          "label": "dp[8]: j = 4, \"code\"",
          "note": "dp[4] true and \"code\" is a word.",
          "kind": "ok",
          "vars": {
            "i": 8,
            "dp": "T...T...T"
          },
          "code": "public class Main {\n    static boolean wordBreak(String s, List<String> dict) {\n        Set<String> words = new HashSet<>(dict);\n        boolean[] dp = new boolean[s.length() + 1];\n        dp[0] = true;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = 0; j < i && !dp[i]; j++)\n                dp[i] = dp[j] && words.contains(s.substring(j, i));\n        return dp[s.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(wordBreak(\"leetcode\", List.of(\"leet\", \"code\")) + \" \"\n            + wordBreak(\"applepenapple\", List.of(\"apple\", \"pen\")) + \" \"\n            + wordBreak(\"catsandog\", List.of(\"cats\", \"dog\", \"sand\", \"and\", \"cat\")));\n    }\n}"
        },
        {
          "from": "dp",
          "to": "ans",
          "label": "true",
          "note": "leet + code.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean wordBreak(String s, List<String> dict) {\n        Set<String> words = new HashSet<>(dict);\n        boolean[] dp = new boolean[s.length() + 1];\n        dp[0] = true;\n        for (int i = 1; i <= s.length(); i++)\n            for (int j = 0; j < i && !dp[i]; j++)\n                dp[i] = dp[j] && words.contains(s.substring(j, i));\n        return dp[s.length()];\n    }\n\n    public static void main(String[] args) {\n        System.out.println(wordBreak(\"leetcode\", List.of(\"leet\", \"code\")) + \" \"\n            + wordBreak(\"applepenapple\", List.of(\"apple\", \"pen\")) + \" \"\n            + wordBreak(\"catsandog\", List.of(\"cats\", \"dog\", \"sand\", \"and\", \"cat\")));\n    }\n}"
        }
      ]
    }
  ]
};
