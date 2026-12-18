FLOWS["dsa-math-matrix/plus-one"] = {
  "title": "Plus One",
  "nodes": [
    {
      "id": "d",
      "label": "digit from the end",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 202
    },
    {
      "id": "nine",
      "label": "is 9?",
      "sub": "",
      "icon": "9️⃣",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "carry",
      "label": "set 0, carry",
      "sub": "",
      "icon": "↩️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "ans",
      "label": "result",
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
          "from": "d",
          "to": "nine",
          "label": "[1,2,9,9]: last 9",
          "note": "Becomes 0, carry.",
          "kind": "warn",
          "vars": {
            "digits": "[1,2,9,0]"
          },
          "code": "public class Main {\n    static int[] plusOne(int[] d) {\n        for (int i = d.length - 1; i >= 0; i--) {\n            if (d[i] < 9) { d[i]++; return d; }\n            d[i] = 0;\n        }\n        int[] res = new int[d.length + 1];\n        res[0] = 1;\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(plusOne(new int[]{1, 2, 3})) + \" \" + Arrays.toString(plusOne(new int[]{1, 2, 9, 9})) + \" \" + Arrays.toString(plusOne(new int[]{9, 9})));\n    }\n}"
        },
        {
          "from": "nine",
          "to": "carry",
          "label": "next 9",
          "note": "Becomes 0, carry.",
          "kind": "warn",
          "vars": {
            "digits": "[1,2,0,0]"
          },
          "code": "public class Main {\n    static int[] plusOne(int[] d) {\n        for (int i = d.length - 1; i >= 0; i--) {\n            if (d[i] < 9) { d[i]++; return d; }\n            d[i] = 0;\n        }\n        int[] res = new int[d.length + 1];\n        res[0] = 1;\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(plusOne(new int[]{1, 2, 3})) + \" \" + Arrays.toString(plusOne(new int[]{1, 2, 9, 9})) + \" \" + Arrays.toString(plusOne(new int[]{9, 9})));\n    }\n}"
        },
        {
          "from": "d",
          "to": "ans",
          "label": "2 → 3",
          "note": "Stop.",
          "kind": "ok",
          "vars": {
            "digits": "[1,3,0,0]"
          },
          "code": "public class Main {\n    static int[] plusOne(int[] d) {\n        for (int i = d.length - 1; i >= 0; i--) {\n            if (d[i] < 9) { d[i]++; return d; }\n            d[i] = 0;\n        }\n        int[] res = new int[d.length + 1];\n        res[0] = 1;\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(plusOne(new int[]{1, 2, 3})) + \" \" + Arrays.toString(plusOne(new int[]{1, 2, 9, 9})) + \" \" + Arrays.toString(plusOne(new int[]{9, 9})));\n    }\n}"
        }
      ]
    }
  ]
};
