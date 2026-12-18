FLOWS["dsa-greedy/partition-labels"] = {
  "title": "Partition Labels",
  "nodes": [
    {
      "id": "last",
      "label": "last index per letter",
      "sub": "",
      "icon": "🗂️",
      "x": 150,
      "y": 130,
      "w": 229
    },
    {
      "id": "i",
      "label": "scan i",
      "sub": "",
      "icon": "➡️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "end",
      "label": "part end",
      "sub": "max(last)",
      "icon": "🏁",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "cut",
      "label": "cut when i == end",
      "sub": "",
      "icon": "✂️",
      "x": 850,
      "y": 390,
      "w": 193
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "last",
          "to": "i",
          "label": "a last at 8",
          "note": "\"ababcbaca...\": end = 8.",
          "vars": {
            "i": 0,
            "end": 8
          },
          "code": "public class Main {\n    static List<Integer> partitionLabels(String s) {\n        int[] last = new int[26];\n        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;\n        List<Integer> res = new ArrayList<>();\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            end = Math.max(end, last[s.charAt(i) - 'a']);\n            if (i == end) { res.add(end - start + 1); start = i + 1; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partitionLabels(\"ababcbacadefegdehijhklij\") + \" \" + partitionLabels(\"eccbbbbdec\"));\n    }\n}"
        },
        {
          "from": "i",
          "to": "end",
          "label": "b, c inside",
          "note": "b last at 5, c at 7: end stays 8.",
          "vars": {
            "i": 7,
            "end": 8
          },
          "code": "public class Main {\n    static List<Integer> partitionLabels(String s) {\n        int[] last = new int[26];\n        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;\n        List<Integer> res = new ArrayList<>();\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            end = Math.max(end, last[s.charAt(i) - 'a']);\n            if (i == end) { res.add(end - start + 1); start = i + 1; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partitionLabels(\"ababcbacadefegdehijhklij\") + \" \" + partitionLabels(\"eccbbbbdec\"));\n    }\n}"
        },
        {
          "from": "end",
          "to": "cut",
          "label": "i 8: cut 9",
          "note": "First part \"ababcbaca\".",
          "kind": "ok",
          "vars": {
            "parts": "[9]"
          },
          "code": "public class Main {\n    static List<Integer> partitionLabels(String s) {\n        int[] last = new int[26];\n        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;\n        List<Integer> res = new ArrayList<>();\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            end = Math.max(end, last[s.charAt(i) - 'a']);\n            if (i == end) { res.add(end - start + 1); start = i + 1; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partitionLabels(\"ababcbacadefegdehijhklij\") + \" \" + partitionLabels(\"eccbbbbdec\"));\n    }\n}"
        },
        {
          "from": "i",
          "to": "cut",
          "label": "d e f e g d e",
          "note": "e last at 15: cut 7.",
          "kind": "ok",
          "vars": {
            "parts": "[9,7]"
          },
          "code": "public class Main {\n    static List<Integer> partitionLabels(String s) {\n        int[] last = new int[26];\n        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;\n        List<Integer> res = new ArrayList<>();\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            end = Math.max(end, last[s.charAt(i) - 'a']);\n            if (i == end) { res.add(end - start + 1); start = i + 1; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partitionLabels(\"ababcbacadefegdehijhklij\") + \" \" + partitionLabels(\"eccbbbbdec\"));\n    }\n}"
        },
        {
          "from": "i",
          "to": "cut",
          "label": "h i j h k l i j",
          "note": "Cut 8.",
          "kind": "ok",
          "vars": {
            "parts": "[9,7,8]"
          },
          "code": "public class Main {\n    static List<Integer> partitionLabels(String s) {\n        int[] last = new int[26];\n        for (int i = 0; i < s.length(); i++) last[s.charAt(i) - 'a'] = i;\n        List<Integer> res = new ArrayList<>();\n        int start = 0, end = 0;\n        for (int i = 0; i < s.length(); i++) {\n            end = Math.max(end, last[s.charAt(i) - 'a']);\n            if (i == end) { res.add(end - start + 1); start = i + 1; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(partitionLabels(\"ababcbacadefegdehijhklij\") + \" \" + partitionLabels(\"eccbbbbdec\"));\n    }\n}"
        }
      ]
    }
  ]
};
