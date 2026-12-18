FLOWS["dsa-arrays-hashing/group-anagrams"] = {
  "title": "Group Anagrams",
  "nodes": [
    {
      "id": "w",
      "label": "word",
      "sub": "eat, tea, tan, ate, nat, bat",
      "icon": "📥",
      "x": 150,
      "y": 130,
      "w": 230
    },
    {
      "id": "key",
      "label": "key = sorted letters",
      "sub": "",
      "icon": "🔑",
      "x": 850,
      "y": 130,
      "w": 220
    },
    {
      "id": "map",
      "label": "HashMap key → list",
      "sub": "",
      "icon": "🗂️",
      "x": 150,
      "y": 390,
      "w": 202
    },
    {
      "id": "ans",
      "label": "Groups",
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
          "from": "w",
          "to": "key",
          "label": "eat → aet",
          "note": "Sort the letters to get the key.",
          "vars": {
            "word": "eat",
            "key": "aet"
          },
          "code": "public class Main {\n    static List<List<String>> groupAnagrams(String[] words) {\n        Map<String, List<String>> groups = new TreeMap<>();      // TreeMap only for stable printing\n        for (String w : words) {\n            char[] c = w.toCharArray();\n            Arrays.sort(c);\n            groups.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);\n        }\n        return new ArrayList<>(groups.values());\n    }\n\n    static String countKey(String w) {\n        int[] cnt = new int[26];\n        for (char ch : w.toCharArray()) cnt[ch - 'a']++;\n        StringBuilder sb = new StringBuilder();\n        for (int x : cnt) sb.append('#').append(x);\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(groupAnagrams(new String[]{\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"}));\n        System.out.println(countKey(\"eat\").equals(countKey(\"tea\")));\n    }\n}"
        },
        {
          "from": "key",
          "to": "map",
          "label": "aet: [eat]",
          "note": "New key: start a new list.",
          "kind": "ok",
          "code": "public class Main {\n    static List<List<String>> groupAnagrams(String[] words) {\n        Map<String, List<String>> groups = new TreeMap<>();      // TreeMap only for stable printing\n        for (String w : words) {\n            char[] c = w.toCharArray();\n            Arrays.sort(c);\n            groups.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);\n        }\n        return new ArrayList<>(groups.values());\n    }\n\n    static String countKey(String w) {\n        int[] cnt = new int[26];\n        for (char ch : w.toCharArray()) cnt[ch - 'a']++;\n        StringBuilder sb = new StringBuilder();\n        for (int x : cnt) sb.append('#').append(x);\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(groupAnagrams(new String[]{\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"}));\n        System.out.println(countKey(\"eat\").equals(countKey(\"tea\")));\n    }\n}"
        },
        {
          "from": "w",
          "to": "key",
          "label": "tea → aet",
          "note": "Same key as eat.",
          "vars": {
            "word": "tea",
            "key": "aet"
          },
          "code": "public class Main {\n    static List<List<String>> groupAnagrams(String[] words) {\n        Map<String, List<String>> groups = new TreeMap<>();      // TreeMap only for stable printing\n        for (String w : words) {\n            char[] c = w.toCharArray();\n            Arrays.sort(c);\n            groups.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);\n        }\n        return new ArrayList<>(groups.values());\n    }\n\n    static String countKey(String w) {\n        int[] cnt = new int[26];\n        for (char ch : w.toCharArray()) cnt[ch - 'a']++;\n        StringBuilder sb = new StringBuilder();\n        for (int x : cnt) sb.append('#').append(x);\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(groupAnagrams(new String[]{\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"}));\n        System.out.println(countKey(\"eat\").equals(countKey(\"tea\")));\n    }\n}"
        },
        {
          "from": "key",
          "to": "map",
          "label": "aet: [eat, tea]",
          "note": "Append to the existing group.",
          "kind": "ok",
          "code": "public class Main {\n    static List<List<String>> groupAnagrams(String[] words) {\n        Map<String, List<String>> groups = new TreeMap<>();      // TreeMap only for stable printing\n        for (String w : words) {\n            char[] c = w.toCharArray();\n            Arrays.sort(c);\n            groups.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);\n        }\n        return new ArrayList<>(groups.values());\n    }\n\n    static String countKey(String w) {\n        int[] cnt = new int[26];\n        for (char ch : w.toCharArray()) cnt[ch - 'a']++;\n        StringBuilder sb = new StringBuilder();\n        for (int x : cnt) sb.append('#').append(x);\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(groupAnagrams(new String[]{\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"}));\n        System.out.println(countKey(\"eat\").equals(countKey(\"tea\")));\n    }\n}"
        },
        {
          "from": "w",
          "to": "map",
          "label": "tan, nat → ant",
          "note": "tan and nat share key ant; bat gets abt; ate joins aet.",
          "vars": {
            "groups": 3
          },
          "code": "public class Main {\n    static List<List<String>> groupAnagrams(String[] words) {\n        Map<String, List<String>> groups = new TreeMap<>();      // TreeMap only for stable printing\n        for (String w : words) {\n            char[] c = w.toCharArray();\n            Arrays.sort(c);\n            groups.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);\n        }\n        return new ArrayList<>(groups.values());\n    }\n\n    static String countKey(String w) {\n        int[] cnt = new int[26];\n        for (char ch : w.toCharArray()) cnt[ch - 'a']++;\n        StringBuilder sb = new StringBuilder();\n        for (int x : cnt) sb.append('#').append(x);\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(groupAnagrams(new String[]{\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"}));\n        System.out.println(countKey(\"eat\").equals(countKey(\"tea\")));\n    }\n}"
        },
        {
          "from": "map",
          "to": "ans",
          "label": "3 groups",
          "note": "Return the map's values.",
          "kind": "ok",
          "code": "public class Main {\n    static List<List<String>> groupAnagrams(String[] words) {\n        Map<String, List<String>> groups = new TreeMap<>();      // TreeMap only for stable printing\n        for (String w : words) {\n            char[] c = w.toCharArray();\n            Arrays.sort(c);\n            groups.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(w);\n        }\n        return new ArrayList<>(groups.values());\n    }\n\n    static String countKey(String w) {\n        int[] cnt = new int[26];\n        for (char ch : w.toCharArray()) cnt[ch - 'a']++;\n        StringBuilder sb = new StringBuilder();\n        for (int x : cnt) sb.append('#').append(x);\n        return sb.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(groupAnagrams(new String[]{\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"}));\n        System.out.println(countKey(\"eat\").equals(countKey(\"tea\")));\n    }\n}"
        }
      ]
    }
  ]
};
