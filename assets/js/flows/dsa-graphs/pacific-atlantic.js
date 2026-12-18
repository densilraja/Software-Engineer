FLOWS["dsa-graphs/pacific-atlantic"] = {
  "title": "Pacific Atlantic Water Flow",
  "nodes": [
    {
      "id": "pac",
      "label": "Pacific border",
      "sub": "top + left",
      "icon": "🌊",
      "x": 150,
      "y": 130,
      "w": 166
    },
    {
      "id": "atl",
      "label": "Atlantic border",
      "sub": "bottom + right",
      "icon": "🌊",
      "x": 850,
      "y": 130,
      "w": 175
    },
    {
      "id": "up",
      "label": "climb to >= height",
      "sub": "",
      "icon": "⛰️",
      "x": 150,
      "y": 390,
      "w": 202
    },
    {
      "id": "both",
      "label": "in both sets",
      "sub": "",
      "icon": "🎯",
      "x": 850,
      "y": 390,
      "w": 148
    }
  ],
  "scenarios": [
    {
      "name": "Dry run",
      "steps": [
        {
          "from": "pac",
          "to": "up",
          "label": "from top and left",
          "note": "Mark every cell the Pacific can reach going uphill.",
          "vars": {
            "pacific": "marked"
          },
          "code": "public class Main {\n    static int R, C;\n    static void dfs(int[][] h, boolean[][] seen, int r, int c, int prev) {\n        if (r < 0 || c < 0 || r >= R || c >= C || seen[r][c] || h[r][c] < prev) return;\n        seen[r][c] = true;\n        dfs(h, seen, r + 1, c, h[r][c]); dfs(h, seen, r - 1, c, h[r][c]);\n        dfs(h, seen, r, c + 1, h[r][c]); dfs(h, seen, r, c - 1, h[r][c]);\n    }\n    static List<List<Integer>> pacificAtlantic(int[][] h) {\n        R = h.length; C = h[0].length;\n        boolean[][] pac = new boolean[R][C], atl = new boolean[R][C];\n        for (int r = 0; r < R; r++) { dfs(h, pac, r, 0, 0); dfs(h, atl, r, C - 1, 0); }\n        for (int c = 0; c < C; c++) { dfs(h, pac, 0, c, 0); dfs(h, atl, R - 1, c, 0); }\n        List<List<Integer>> res = new ArrayList<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (pac[r][c] && atl[r][c]) res.add(List.of(r, c));\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int[][] h = {{1, 2, 2, 3, 5}, {3, 2, 3, 4, 4}, {2, 4, 5, 3, 1}, {6, 7, 1, 4, 5}, {5, 1, 1, 2, 4}};\n        System.out.println(pacificAtlantic(h));\n    }\n}"
        },
        {
          "from": "atl",
          "to": "up",
          "label": "from bottom and right",
          "note": "Same for the Atlantic.",
          "vars": {
            "atlantic": "marked"
          },
          "code": "public class Main {\n    static int R, C;\n    static void dfs(int[][] h, boolean[][] seen, int r, int c, int prev) {\n        if (r < 0 || c < 0 || r >= R || c >= C || seen[r][c] || h[r][c] < prev) return;\n        seen[r][c] = true;\n        dfs(h, seen, r + 1, c, h[r][c]); dfs(h, seen, r - 1, c, h[r][c]);\n        dfs(h, seen, r, c + 1, h[r][c]); dfs(h, seen, r, c - 1, h[r][c]);\n    }\n    static List<List<Integer>> pacificAtlantic(int[][] h) {\n        R = h.length; C = h[0].length;\n        boolean[][] pac = new boolean[R][C], atl = new boolean[R][C];\n        for (int r = 0; r < R; r++) { dfs(h, pac, r, 0, 0); dfs(h, atl, r, C - 1, 0); }\n        for (int c = 0; c < C; c++) { dfs(h, pac, 0, c, 0); dfs(h, atl, R - 1, c, 0); }\n        List<List<Integer>> res = new ArrayList<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (pac[r][c] && atl[r][c]) res.add(List.of(r, c));\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int[][] h = {{1, 2, 2, 3, 5}, {3, 2, 3, 4, 4}, {2, 4, 5, 3, 1}, {6, 7, 1, 4, 5}, {5, 1, 1, 2, 4}};\n        System.out.println(pacificAtlantic(h));\n    }\n}"
        },
        {
          "from": "up",
          "to": "both",
          "label": "(2,2) height 5",
          "note": "The peak reaches both.",
          "kind": "ok",
          "vars": {
            "cell": "(2,2)"
          },
          "code": "public class Main {\n    static int R, C;\n    static void dfs(int[][] h, boolean[][] seen, int r, int c, int prev) {\n        if (r < 0 || c < 0 || r >= R || c >= C || seen[r][c] || h[r][c] < prev) return;\n        seen[r][c] = true;\n        dfs(h, seen, r + 1, c, h[r][c]); dfs(h, seen, r - 1, c, h[r][c]);\n        dfs(h, seen, r, c + 1, h[r][c]); dfs(h, seen, r, c - 1, h[r][c]);\n    }\n    static List<List<Integer>> pacificAtlantic(int[][] h) {\n        R = h.length; C = h[0].length;\n        boolean[][] pac = new boolean[R][C], atl = new boolean[R][C];\n        for (int r = 0; r < R; r++) { dfs(h, pac, r, 0, 0); dfs(h, atl, r, C - 1, 0); }\n        for (int c = 0; c < C; c++) { dfs(h, pac, 0, c, 0); dfs(h, atl, R - 1, c, 0); }\n        List<List<Integer>> res = new ArrayList<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (pac[r][c] && atl[r][c]) res.add(List.of(r, c));\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int[][] h = {{1, 2, 2, 3, 5}, {3, 2, 3, 4, 4}, {2, 4, 5, 3, 1}, {6, 7, 1, 4, 5}, {5, 1, 1, 2, 4}};\n        System.out.println(pacificAtlantic(h));\n    }\n}"
        },
        {
          "from": "up",
          "to": "both",
          "label": "(0,4), (4,0)",
          "note": "Corners touch both oceans directly.",
          "kind": "ok",
          "code": "public class Main {\n    static int R, C;\n    static void dfs(int[][] h, boolean[][] seen, int r, int c, int prev) {\n        if (r < 0 || c < 0 || r >= R || c >= C || seen[r][c] || h[r][c] < prev) return;\n        seen[r][c] = true;\n        dfs(h, seen, r + 1, c, h[r][c]); dfs(h, seen, r - 1, c, h[r][c]);\n        dfs(h, seen, r, c + 1, h[r][c]); dfs(h, seen, r, c - 1, h[r][c]);\n    }\n    static List<List<Integer>> pacificAtlantic(int[][] h) {\n        R = h.length; C = h[0].length;\n        boolean[][] pac = new boolean[R][C], atl = new boolean[R][C];\n        for (int r = 0; r < R; r++) { dfs(h, pac, r, 0, 0); dfs(h, atl, r, C - 1, 0); }\n        for (int c = 0; c < C; c++) { dfs(h, pac, 0, c, 0); dfs(h, atl, R - 1, c, 0); }\n        List<List<Integer>> res = new ArrayList<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (pac[r][c] && atl[r][c]) res.add(List.of(r, c));\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int[][] h = {{1, 2, 2, 3, 5}, {3, 2, 3, 4, 4}, {2, 4, 5, 3, 1}, {6, 7, 1, 4, 5}, {5, 1, 1, 2, 4}};\n        System.out.println(pacificAtlantic(h));\n    }\n}"
        },
        {
          "from": "both",
          "to": "both",
          "label": "7 cells",
          "note": "Intersection of the two sets.",
          "kind": "ok",
          "vars": {
            "cells": 7
          },
          "code": "public class Main {\n    static int R, C;\n    static void dfs(int[][] h, boolean[][] seen, int r, int c, int prev) {\n        if (r < 0 || c < 0 || r >= R || c >= C || seen[r][c] || h[r][c] < prev) return;\n        seen[r][c] = true;\n        dfs(h, seen, r + 1, c, h[r][c]); dfs(h, seen, r - 1, c, h[r][c]);\n        dfs(h, seen, r, c + 1, h[r][c]); dfs(h, seen, r, c - 1, h[r][c]);\n    }\n    static List<List<Integer>> pacificAtlantic(int[][] h) {\n        R = h.length; C = h[0].length;\n        boolean[][] pac = new boolean[R][C], atl = new boolean[R][C];\n        for (int r = 0; r < R; r++) { dfs(h, pac, r, 0, 0); dfs(h, atl, r, C - 1, 0); }\n        for (int c = 0; c < C; c++) { dfs(h, pac, 0, c, 0); dfs(h, atl, R - 1, c, 0); }\n        List<List<Integer>> res = new ArrayList<>();\n        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (pac[r][c] && atl[r][c]) res.add(List.of(r, c));\n        return res;\n    }\n\n    public static void main(String[] args) {\n        int[][] h = {{1, 2, 2, 3, 5}, {3, 2, 3, 4, 4}, {2, 4, 5, 3, 1}, {6, 7, 1, 4, 5}, {5, 1, 1, 2, 4}};\n        System.out.println(pacificAtlantic(h));\n    }\n}"
        }
      ]
    }
  ]
};
