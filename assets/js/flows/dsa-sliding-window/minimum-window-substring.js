FLOWS["dsa-sliding-window/minimum-window-substring"] = {
  "title": "Minimum Window Substring",
  "nodes": [
    {
      "id": "r",
      "label": "right grows",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "need",
      "label": "need counts / missing",
      "sub": "",
      "icon": "📋",
      "x": 850,
      "y": 130,
      "w": 229
    },
    {
      "id": "l",
      "label": "left shrinks",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "best window",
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
          "from": "r",
          "to": "need",
          "label": "ADOBEC",
          "note": "Grow until A, B and C are all inside: missing = 0 at r = 5.",
          "kind": "ok",
          "vars": {
            "l": 0,
            "r": 5,
            "missing": 0,
            "best": "ADOBEC"
          },
          "code": "public class Main {\n    static String minWindow(String s, String t) {\n        int[] need = new int[128];\n        for (char c : t.toCharArray()) need[c]++;\n        int missing = t.length(), l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;\n        for (int r = 0; r < s.length(); r++) {\n            if (need[s.charAt(r)]-- > 0) missing--;          // this char was still needed\n            while (missing == 0) {                            // valid: try to shrink\n                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }\n                if (++need[s.charAt(l++)] > 0) missing++;     // removed a needed char\n            }\n        }\n        return bestLen == Integer.MAX_VALUE ? \"\" : s.substring(bestL, bestL + bestLen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minWindow(\"ADOBECODEBANC\", \"ABC\"));\n        System.out.println(\"[\" + minWindow(\"a\", \"aa\") + \"]\");\n    }\n}"
        },
        {
          "from": "l",
          "to": "need",
          "label": "drop A",
          "note": "Dropping A breaks the window: missing = 1.",
          "kind": "warn",
          "vars": {
            "l": 1,
            "missing": 1
          },
          "code": "public class Main {\n    static String minWindow(String s, String t) {\n        int[] need = new int[128];\n        for (char c : t.toCharArray()) need[c]++;\n        int missing = t.length(), l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;\n        for (int r = 0; r < s.length(); r++) {\n            if (need[s.charAt(r)]-- > 0) missing--;          // this char was still needed\n            while (missing == 0) {                            // valid: try to shrink\n                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }\n                if (++need[s.charAt(l++)] > 0) missing++;     // removed a needed char\n            }\n        }\n        return bestLen == Integer.MAX_VALUE ? \"\" : s.substring(bestL, bestL + bestLen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minWindow(\"ADOBECODEBANC\", \"ABC\"));\n        System.out.println(\"[\" + minWindow(\"a\", \"aa\") + \"]\");\n    }\n}"
        },
        {
          "from": "r",
          "to": "need",
          "label": "...CODEBA",
          "note": "Grow to r = 10 to find another A.",
          "kind": "ok",
          "vars": {
            "r": 10,
            "missing": 0
          },
          "code": "public class Main {\n    static String minWindow(String s, String t) {\n        int[] need = new int[128];\n        for (char c : t.toCharArray()) need[c]++;\n        int missing = t.length(), l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;\n        for (int r = 0; r < s.length(); r++) {\n            if (need[s.charAt(r)]-- > 0) missing--;          // this char was still needed\n            while (missing == 0) {                            // valid: try to shrink\n                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }\n                if (++need[s.charAt(l++)] > 0) missing++;     // removed a needed char\n            }\n        }\n        return bestLen == Integer.MAX_VALUE ? \"\" : s.substring(bestL, bestL + bestLen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minWindow(\"ADOBECODEBANC\", \"ABC\"));\n        System.out.println(\"[\" + minWindow(\"a\", \"aa\") + \"]\");\n    }\n}"
        },
        {
          "from": "l",
          "to": "need",
          "label": "shrink to CODEBA",
          "note": "Drop D, O, B and E. Dropping B is safe because another B sits at index 9. The window becomes \"CODEBA\", then breaks when C leaves.",
          "kind": "warn",
          "vars": {
            "l": 6,
            "missing": 1
          },
          "code": "public class Main {\n    static String minWindow(String s, String t) {\n        int[] need = new int[128];\n        for (char c : t.toCharArray()) need[c]++;\n        int missing = t.length(), l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;\n        for (int r = 0; r < s.length(); r++) {\n            if (need[s.charAt(r)]-- > 0) missing--;          // this char was still needed\n            while (missing == 0) {                            // valid: try to shrink\n                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }\n                if (++need[s.charAt(l++)] > 0) missing++;     // removed a needed char\n            }\n        }\n        return bestLen == Integer.MAX_VALUE ? \"\" : s.substring(bestL, bestL + bestLen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minWindow(\"ADOBECODEBANC\", \"ABC\"));\n        System.out.println(\"[\" + minWindow(\"a\", \"aa\") + \"]\");\n    }\n}"
        },
        {
          "from": "r",
          "to": "need",
          "label": "...BANC",
          "note": "Grow to r = 12 (C), then shrink to \"BANC\".",
          "kind": "ok",
          "vars": {
            "l": 9,
            "r": 12,
            "missing": 0,
            "best": "BANC"
          },
          "code": "public class Main {\n    static String minWindow(String s, String t) {\n        int[] need = new int[128];\n        for (char c : t.toCharArray()) need[c]++;\n        int missing = t.length(), l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;\n        for (int r = 0; r < s.length(); r++) {\n            if (need[s.charAt(r)]-- > 0) missing--;          // this char was still needed\n            while (missing == 0) {                            // valid: try to shrink\n                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }\n                if (++need[s.charAt(l++)] > 0) missing++;     // removed a needed char\n            }\n        }\n        return bestLen == Integer.MAX_VALUE ? \"\" : s.substring(bestL, bestL + bestLen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minWindow(\"ADOBECODEBANC\", \"ABC\"));\n        System.out.println(\"[\" + minWindow(\"a\", \"aa\") + \"]\");\n    }\n}"
        },
        {
          "from": "need",
          "to": "ans",
          "label": "\"BANC\"",
          "note": "Length 4 is the minimum.",
          "kind": "ok",
          "code": "public class Main {\n    static String minWindow(String s, String t) {\n        int[] need = new int[128];\n        for (char c : t.toCharArray()) need[c]++;\n        int missing = t.length(), l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;\n        for (int r = 0; r < s.length(); r++) {\n            if (need[s.charAt(r)]-- > 0) missing--;          // this char was still needed\n            while (missing == 0) {                            // valid: try to shrink\n                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }\n                if (++need[s.charAt(l++)] > 0) missing++;     // removed a needed char\n            }\n        }\n        return bestLen == Integer.MAX_VALUE ? \"\" : s.substring(bestL, bestL + bestLen);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minWindow(\"ADOBECODEBANC\", \"ABC\"));\n        System.out.println(\"[\" + minWindow(\"a\", \"aa\") + \"]\");\n    }\n}"
        }
      ]
    }
  ]
};
