FLOWS["dsa-strings"] = {
  "title": "Counting letters of \"biryani\" with int[26]",
  "nodes": [
    {
      "id": "s",
      "label": "String s",
      "sub": "\"biryani\"",
      "icon": "🔤",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "loop",
      "label": "for each char c",
      "sub": "count[c - 'a']++",
      "icon": "🔁",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "arr",
      "label": "int[26] counts",
      "sub": "one slot per letter",
      "icon": "🧮",
      "x": 150,
      "y": 390,
      "w": 176.8
    },
    {
      "id": "ans",
      "label": "Answer",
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
          "from": "s",
          "to": "loop",
          "label": "c = 'b'",
          "note": "Read the first character.",
          "vars": {
            "c": "b",
            "index": 1
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"biryani\";\n\n        // 1. Count letters with an int[26]\n        int[] count = new int[26];\n        for (char c : s.toCharArray()) count[c - 'a']++;\n        System.out.println(\"i appears \" + count['i' - 'a'] + \" times\");\n\n        // 2. Reverse in place with two indices on a char[]\n        char[] a = s.toCharArray();\n        for (int l = 0, r = a.length - 1; l < r; l++, r--) {\n            char t = a[l]; a[l] = a[r]; a[r] = t;\n        }\n        System.out.println(new String(a));\n\n        // 3. Build output with StringBuilder, not +\n        StringBuilder sb = new StringBuilder();\n        for (String w : \"order 48213 placed\".split(\" \")) sb.append(w.toUpperCase()).append('-');\n        sb.setLength(sb.length() - 1);\n        System.out.println(sb);\n    }\n}"
        },
        {
          "from": "loop",
          "to": "arr",
          "label": "count[1]++",
          "note": "'b' - 'a' = 1, so slot 1 goes up.",
          "kind": "ok",
          "vars": {
            "count[b]": 1
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"biryani\";\n\n        // 1. Count letters with an int[26]\n        int[] count = new int[26];\n        for (char c : s.toCharArray()) count[c - 'a']++;\n        System.out.println(\"i appears \" + count['i' - 'a'] + \" times\");\n\n        // 2. Reverse in place with two indices on a char[]\n        char[] a = s.toCharArray();\n        for (int l = 0, r = a.length - 1; l < r; l++, r--) {\n            char t = a[l]; a[l] = a[r]; a[r] = t;\n        }\n        System.out.println(new String(a));\n\n        // 3. Build output with StringBuilder, not +\n        StringBuilder sb = new StringBuilder();\n        for (String w : \"order 48213 placed\".split(\" \")) sb.append(w.toUpperCase()).append('-');\n        sb.setLength(sb.length() - 1);\n        System.out.println(sb);\n    }\n}"
        },
        {
          "from": "s",
          "to": "loop",
          "label": "c = 'i'",
          "note": "Next character.",
          "vars": {
            "c": "i",
            "index": 8
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"biryani\";\n\n        // 1. Count letters with an int[26]\n        int[] count = new int[26];\n        for (char c : s.toCharArray()) count[c - 'a']++;\n        System.out.println(\"i appears \" + count['i' - 'a'] + \" times\");\n\n        // 2. Reverse in place with two indices on a char[]\n        char[] a = s.toCharArray();\n        for (int l = 0, r = a.length - 1; l < r; l++, r--) {\n            char t = a[l]; a[l] = a[r]; a[r] = t;\n        }\n        System.out.println(new String(a));\n\n        // 3. Build output with StringBuilder, not +\n        StringBuilder sb = new StringBuilder();\n        for (String w : \"order 48213 placed\".split(\" \")) sb.append(w.toUpperCase()).append('-');\n        sb.setLength(sb.length() - 1);\n        System.out.println(sb);\n    }\n}"
        },
        {
          "from": "loop",
          "to": "arr",
          "label": "count[8]++",
          "note": "Slot 8 is 'i'.",
          "kind": "ok",
          "vars": {
            "count[i]": 1
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"biryani\";\n\n        // 1. Count letters with an int[26]\n        int[] count = new int[26];\n        for (char c : s.toCharArray()) count[c - 'a']++;\n        System.out.println(\"i appears \" + count['i' - 'a'] + \" times\");\n\n        // 2. Reverse in place with two indices on a char[]\n        char[] a = s.toCharArray();\n        for (int l = 0, r = a.length - 1; l < r; l++, r--) {\n            char t = a[l]; a[l] = a[r]; a[r] = t;\n        }\n        System.out.println(new String(a));\n\n        // 3. Build output with StringBuilder, not +\n        StringBuilder sb = new StringBuilder();\n        for (String w : \"order 48213 placed\".split(\" \")) sb.append(w.toUpperCase()).append('-');\n        sb.setLength(sb.length() - 1);\n        System.out.println(sb);\n    }\n}"
        },
        {
          "at": "arr",
          "label": "... 'i' again at the end",
          "note": "The last letter is 'i' too.",
          "vars": {
            "count[i]": 2
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"biryani\";\n\n        // 1. Count letters with an int[26]\n        int[] count = new int[26];\n        for (char c : s.toCharArray()) count[c - 'a']++;\n        System.out.println(\"i appears \" + count['i' - 'a'] + \" times\");\n\n        // 2. Reverse in place with two indices on a char[]\n        char[] a = s.toCharArray();\n        for (int l = 0, r = a.length - 1; l < r; l++, r--) {\n            char t = a[l]; a[l] = a[r]; a[r] = t;\n        }\n        System.out.println(new String(a));\n\n        // 3. Build output with StringBuilder, not +\n        StringBuilder sb = new StringBuilder();\n        for (String w : \"order 48213 placed\".split(\" \")) sb.append(w.toUpperCase()).append('-');\n        sb.setLength(sb.length() - 1);\n        System.out.println(sb);\n    }\n}"
        },
        {
          "from": "arr",
          "to": "ans",
          "label": "i appears 2 times",
          "note": "One pass, fixed 26 slots of memory.",
          "kind": "ok",
          "code": "public class Main {\n    public static void main(String[] args) {\n        String s = \"biryani\";\n\n        // 1. Count letters with an int[26]\n        int[] count = new int[26];\n        for (char c : s.toCharArray()) count[c - 'a']++;\n        System.out.println(\"i appears \" + count['i' - 'a'] + \" times\");\n\n        // 2. Reverse in place with two indices on a char[]\n        char[] a = s.toCharArray();\n        for (int l = 0, r = a.length - 1; l < r; l++, r--) {\n            char t = a[l]; a[l] = a[r]; a[r] = t;\n        }\n        System.out.println(new String(a));\n\n        // 3. Build output with StringBuilder, not +\n        StringBuilder sb = new StringBuilder();\n        for (String w : \"order 48213 placed\".split(\" \")) sb.append(w.toUpperCase()).append('-');\n        sb.setLength(sb.length() - 1);\n        System.out.println(sb);\n    }\n}"
        }
      ]
    }
  ]
};
