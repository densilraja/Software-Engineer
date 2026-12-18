FLOWS["dsa-math-matrix/spiral-matrix"] = {
  "title": "Spiral Matrix",
  "nodes": [
    {
      "id": "top",
      "label": "top row →",
      "sub": "",
      "icon": "➡️",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "right",
      "label": "right col ↓",
      "sub": "",
      "icon": "⬇️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "bottom",
      "label": "bottom row ←",
      "sub": "",
      "icon": "⬅️",
      "x": 150,
      "y": 390,
      "w": 148
    },
    {
      "id": "left",
      "label": "left col ↑",
      "sub": "",
      "icon": "⬆️",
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
          "from": "top",
          "to": "right",
          "label": "1 2 3 4",
          "note": "3 × 4 matrix. top = 1.",
          "vars": {
            "out": "1,2,3,4"
          },
          "code": "public class Main {\n    static List<Integer> spiralOrder(int[][] m) {\n        List<Integer> res = new ArrayList<>();\n        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;\n        while (top <= bottom && left <= right) {\n            for (int c = left; c <= right; c++) res.add(m[top][c]);\n            top++;\n            for (int r = top; r <= bottom; r++) res.add(m[r][right]);\n            right--;\n            if (top <= bottom) { for (int c = right; c >= left; c--) res.add(m[bottom][c]); bottom--; }\n            if (left <= right) { for (int r = bottom; r >= top; r--) res.add(m[r][left]); left++; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}));\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}));\n    }\n}"
        },
        {
          "from": "right",
          "to": "bottom",
          "label": "8 12",
          "note": "right = 2.",
          "vars": {
            "out": "...,8,12"
          },
          "code": "public class Main {\n    static List<Integer> spiralOrder(int[][] m) {\n        List<Integer> res = new ArrayList<>();\n        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;\n        while (top <= bottom && left <= right) {\n            for (int c = left; c <= right; c++) res.add(m[top][c]);\n            top++;\n            for (int r = top; r <= bottom; r++) res.add(m[r][right]);\n            right--;\n            if (top <= bottom) { for (int c = right; c >= left; c--) res.add(m[bottom][c]); bottom--; }\n            if (left <= right) { for (int r = bottom; r >= top; r--) res.add(m[r][left]); left++; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}));\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}));\n    }\n}"
        },
        {
          "from": "bottom",
          "to": "left",
          "label": "11 10 9",
          "note": "bottom = 1.",
          "vars": {
            "out": "...,11,10,9"
          },
          "code": "public class Main {\n    static List<Integer> spiralOrder(int[][] m) {\n        List<Integer> res = new ArrayList<>();\n        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;\n        while (top <= bottom && left <= right) {\n            for (int c = left; c <= right; c++) res.add(m[top][c]);\n            top++;\n            for (int r = top; r <= bottom; r++) res.add(m[r][right]);\n            right--;\n            if (top <= bottom) { for (int c = right; c >= left; c--) res.add(m[bottom][c]); bottom--; }\n            if (left <= right) { for (int r = bottom; r >= top; r--) res.add(m[r][left]); left++; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}));\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}));\n    }\n}"
        },
        {
          "from": "left",
          "to": "top",
          "label": "5",
          "note": "left = 1.",
          "vars": {
            "out": "...,5"
          },
          "code": "public class Main {\n    static List<Integer> spiralOrder(int[][] m) {\n        List<Integer> res = new ArrayList<>();\n        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;\n        while (top <= bottom && left <= right) {\n            for (int c = left; c <= right; c++) res.add(m[top][c]);\n            top++;\n            for (int r = top; r <= bottom; r++) res.add(m[r][right]);\n            right--;\n            if (top <= bottom) { for (int c = right; c >= left; c--) res.add(m[bottom][c]); bottom--; }\n            if (left <= right) { for (int r = bottom; r >= top; r--) res.add(m[r][left]); left++; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}));\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}));\n    }\n}"
        },
        {
          "from": "top",
          "to": "right",
          "label": "6 7",
          "note": "Inner row; the checks stop a second pass over it.",
          "kind": "ok",
          "vars": {
            "out": "1,2,3,4,8,12,11,10,9,5,6,7"
          },
          "code": "public class Main {\n    static List<Integer> spiralOrder(int[][] m) {\n        List<Integer> res = new ArrayList<>();\n        int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;\n        while (top <= bottom && left <= right) {\n            for (int c = left; c <= right; c++) res.add(m[top][c]);\n            top++;\n            for (int r = top; r <= bottom; r++) res.add(m[r][right]);\n            right--;\n            if (top <= bottom) { for (int c = right; c >= left; c--) res.add(m[bottom][c]); bottom--; }\n            if (left <= right) { for (int r = bottom; r >= top; r--) res.add(m[r][left]); left++; }\n        }\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}));\n        System.out.println(spiralOrder(new int[][]{{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}}));\n    }\n}"
        }
      ]
    }
  ]
};
