FLOWS["dsa-sliding-window/permutation-in-string"] = {
  "title": "Permutation in String",
  "nodes": [
    {
      "id": "in",
      "label": "char enters",
      "sub": "s2[r]",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "win",
      "label": "window counts",
      "sub": "size 2",
      "icon": "🪟",
      "x": 850,
      "y": 130,
      "w": 157
    },
    {
      "id": "out",
      "label": "char leaves",
      "sub": "s2[r-2]",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "counts equal?",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 157
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "in",
          "to": "win",
          "label": "\"ei\"",
          "note": "need = {a:1, b:1}. First window has e, i.",
          "kind": "err",
          "vars": {
            "r": 1,
            "window": "ei"
          },
          "code": "public class Main {\n    static boolean checkInclusion(String s1, String s2) {\n        if (s1.length() > s2.length()) return false;\n        int[] need = new int[26], have = new int[26];\n        for (char c : s1.toCharArray()) need[c - 'a']++;\n        int k = s1.length();\n        for (int r = 0; r < s2.length(); r++) {\n            have[s2.charAt(r) - 'a']++;\n            if (r >= k) have[s2.charAt(r - k) - 'a']--;   // drop the char leaving the window\n            if (r >= k - 1 && Arrays.equals(need, have)) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(checkInclusion(\"ab\", \"eidbaooo\"));\n        System.out.println(checkInclusion(\"ab\", \"eidboaoo\"));\n    }\n}"
        },
        {
          "from": "in",
          "to": "win",
          "label": "+d",
          "note": "Add d.",
          "vars": {
            "r": 2
          },
          "code": "public class Main {\n    static boolean checkInclusion(String s1, String s2) {\n        if (s1.length() > s2.length()) return false;\n        int[] need = new int[26], have = new int[26];\n        for (char c : s1.toCharArray()) need[c - 'a']++;\n        int k = s1.length();\n        for (int r = 0; r < s2.length(); r++) {\n            have[s2.charAt(r) - 'a']++;\n            if (r >= k) have[s2.charAt(r - k) - 'a']--;   // drop the char leaving the window\n            if (r >= k - 1 && Arrays.equals(need, have)) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(checkInclusion(\"ab\", \"eidbaooo\"));\n        System.out.println(checkInclusion(\"ab\", \"eidboaoo\"));\n    }\n}"
        },
        {
          "from": "out",
          "to": "win",
          "label": "-e: \"id\"",
          "note": "Drop e. Not equal.",
          "kind": "err",
          "vars": {
            "window": "id"
          },
          "code": "public class Main {\n    static boolean checkInclusion(String s1, String s2) {\n        if (s1.length() > s2.length()) return false;\n        int[] need = new int[26], have = new int[26];\n        for (char c : s1.toCharArray()) need[c - 'a']++;\n        int k = s1.length();\n        for (int r = 0; r < s2.length(); r++) {\n            have[s2.charAt(r) - 'a']++;\n            if (r >= k) have[s2.charAt(r - k) - 'a']--;   // drop the char leaving the window\n            if (r >= k - 1 && Arrays.equals(need, have)) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(checkInclusion(\"ab\", \"eidbaooo\"));\n        System.out.println(checkInclusion(\"ab\", \"eidboaoo\"));\n    }\n}"
        },
        {
          "from": "in",
          "to": "win",
          "label": "\"db\"",
          "note": "Add b, drop i. Not equal yet.",
          "kind": "err",
          "vars": {
            "r": 3,
            "window": "db"
          },
          "code": "public class Main {\n    static boolean checkInclusion(String s1, String s2) {\n        if (s1.length() > s2.length()) return false;\n        int[] need = new int[26], have = new int[26];\n        for (char c : s1.toCharArray()) need[c - 'a']++;\n        int k = s1.length();\n        for (int r = 0; r < s2.length(); r++) {\n            have[s2.charAt(r) - 'a']++;\n            if (r >= k) have[s2.charAt(r - k) - 'a']--;   // drop the char leaving the window\n            if (r >= k - 1 && Arrays.equals(need, have)) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(checkInclusion(\"ab\", \"eidbaooo\"));\n        System.out.println(checkInclusion(\"ab\", \"eidboaoo\"));\n    }\n}"
        },
        {
          "from": "in",
          "to": "win",
          "label": "\"ba\"",
          "note": "Add a, drop d: counts {a:1, b:1}.",
          "kind": "ok",
          "vars": {
            "r": 4,
            "window": "ba"
          },
          "code": "public class Main {\n    static boolean checkInclusion(String s1, String s2) {\n        if (s1.length() > s2.length()) return false;\n        int[] need = new int[26], have = new int[26];\n        for (char c : s1.toCharArray()) need[c - 'a']++;\n        int k = s1.length();\n        for (int r = 0; r < s2.length(); r++) {\n            have[s2.charAt(r) - 'a']++;\n            if (r >= k) have[s2.charAt(r - k) - 'a']--;   // drop the char leaving the window\n            if (r >= k - 1 && Arrays.equals(need, have)) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(checkInclusion(\"ab\", \"eidbaooo\"));\n        System.out.println(checkInclusion(\"ab\", \"eidboaoo\"));\n    }\n}"
        },
        {
          "from": "win",
          "to": "ans",
          "label": "true",
          "note": "Counts match need, so a permutation exists.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean checkInclusion(String s1, String s2) {\n        if (s1.length() > s2.length()) return false;\n        int[] need = new int[26], have = new int[26];\n        for (char c : s1.toCharArray()) need[c - 'a']++;\n        int k = s1.length();\n        for (int r = 0; r < s2.length(); r++) {\n            have[s2.charAt(r) - 'a']++;\n            if (r >= k) have[s2.charAt(r - k) - 'a']--;   // drop the char leaving the window\n            if (r >= k - 1 && Arrays.equals(need, have)) return true;\n        }\n        return false;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(checkInclusion(\"ab\", \"eidbaooo\"));\n        System.out.println(checkInclusion(\"ab\", \"eidboaoo\"));\n    }\n}"
        }
      ]
    }
  ]
};
