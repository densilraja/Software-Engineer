FLOWS["dsa-advanced-graphs/cheapest-flights-k-stops"] = {
  "title": "Cheapest Flights Within K Stops",
  "nodes": [
    {
      "id": "round",
      "label": "round r",
      "sub": "r flights allowed",
      "icon": "🔁",
      "x": 150,
      "y": 130,
      "w": 162.4
    },
    {
      "id": "copy",
      "label": "copy prices",
      "sub": "",
      "icon": "📄",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "relax",
      "label": "relax all flights",
      "sub": "",
      "icon": "✈️",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ans",
      "label": "price[dst]",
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
          "from": "round",
          "to": "copy",
          "label": "start",
          "note": "price = [0, ∞, ∞, ∞].",
          "vars": {
            "round": 0,
            "price": "[0,∞,∞,∞]"
          },
          "code": "public class Main {\n    static int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {\n        int[] price = new int[n];\n        Arrays.fill(price, Integer.MAX_VALUE);\n        price[src] = 0;\n        for (int round = 0; round <= k; round++) {\n            int[] next = price.clone();\n            for (int[] f : flights) {\n                if (price[f[0]] == Integer.MAX_VALUE) continue;\n                next[f[1]] = Math.min(next[f[1]], price[f[0]] + f[2]);\n            }\n            price = next;\n        }\n        return price[dst] == Integer.MAX_VALUE ? -1 : price[dst];\n    }\n\n    public static void main(String[] args) {\n        int[][] f = {{0, 1, 100}, {1, 2, 100}, {2, 0, 100}, {1, 3, 600}, {2, 3, 200}};\n        System.out.println(findCheapestPrice(4, f, 0, 3, 1));\n        int[][] g = {{0, 1, 100}, {1, 2, 100}, {0, 2, 500}};\n        System.out.println(findCheapestPrice(3, g, 0, 2, 1) + \" \" + findCheapestPrice(3, g, 0, 2, 0));\n    }\n}"
        },
        {
          "from": "copy",
          "to": "relax",
          "label": "round 1",
          "note": "Only 0 → 1 (100) is reachable.",
          "kind": "ok",
          "vars": {
            "round": 1,
            "price": "[0,100,∞,∞]"
          },
          "code": "public class Main {\n    static int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {\n        int[] price = new int[n];\n        Arrays.fill(price, Integer.MAX_VALUE);\n        price[src] = 0;\n        for (int round = 0; round <= k; round++) {\n            int[] next = price.clone();\n            for (int[] f : flights) {\n                if (price[f[0]] == Integer.MAX_VALUE) continue;\n                next[f[1]] = Math.min(next[f[1]], price[f[0]] + f[2]);\n            }\n            price = next;\n        }\n        return price[dst] == Integer.MAX_VALUE ? -1 : price[dst];\n    }\n\n    public static void main(String[] args) {\n        int[][] f = {{0, 1, 100}, {1, 2, 100}, {2, 0, 100}, {1, 3, 600}, {2, 3, 200}};\n        System.out.println(findCheapestPrice(4, f, 0, 3, 1));\n        int[][] g = {{0, 1, 100}, {1, 2, 100}, {0, 2, 500}};\n        System.out.println(findCheapestPrice(3, g, 0, 2, 1) + \" \" + findCheapestPrice(3, g, 0, 2, 0));\n    }\n}"
        },
        {
          "from": "copy",
          "to": "relax",
          "label": "round 2",
          "note": "1 → 2 = 200, 1 → 3 = 700. 2 → 3 uses old ∞.",
          "kind": "ok",
          "vars": {
            "round": 2,
            "price": "[0,100,200,700]"
          },
          "code": "public class Main {\n    static int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {\n        int[] price = new int[n];\n        Arrays.fill(price, Integer.MAX_VALUE);\n        price[src] = 0;\n        for (int round = 0; round <= k; round++) {\n            int[] next = price.clone();\n            for (int[] f : flights) {\n                if (price[f[0]] == Integer.MAX_VALUE) continue;\n                next[f[1]] = Math.min(next[f[1]], price[f[0]] + f[2]);\n            }\n            price = next;\n        }\n        return price[dst] == Integer.MAX_VALUE ? -1 : price[dst];\n    }\n\n    public static void main(String[] args) {\n        int[][] f = {{0, 1, 100}, {1, 2, 100}, {2, 0, 100}, {1, 3, 600}, {2, 3, 200}};\n        System.out.println(findCheapestPrice(4, f, 0, 3, 1));\n        int[][] g = {{0, 1, 100}, {1, 2, 100}, {0, 2, 500}};\n        System.out.println(findCheapestPrice(3, g, 0, 2, 1) + \" \" + findCheapestPrice(3, g, 0, 2, 0));\n    }\n}"
        },
        {
          "from": "relax",
          "to": "ans",
          "label": "700",
          "note": "With k = 1, 0 → 1 → 2 → 3 (400) needs 2 stops, so it's not allowed.",
          "kind": "ok",
          "code": "public class Main {\n    static int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {\n        int[] price = new int[n];\n        Arrays.fill(price, Integer.MAX_VALUE);\n        price[src] = 0;\n        for (int round = 0; round <= k; round++) {\n            int[] next = price.clone();\n            for (int[] f : flights) {\n                if (price[f[0]] == Integer.MAX_VALUE) continue;\n                next[f[1]] = Math.min(next[f[1]], price[f[0]] + f[2]);\n            }\n            price = next;\n        }\n        return price[dst] == Integer.MAX_VALUE ? -1 : price[dst];\n    }\n\n    public static void main(String[] args) {\n        int[][] f = {{0, 1, 100}, {1, 2, 100}, {2, 0, 100}, {1, 3, 600}, {2, 3, 200}};\n        System.out.println(findCheapestPrice(4, f, 0, 3, 1));\n        int[][] g = {{0, 1, 100}, {1, 2, 100}, {0, 2, 500}};\n        System.out.println(findCheapestPrice(3, g, 0, 2, 1) + \" \" + findCheapestPrice(3, g, 0, 2, 0));\n    }\n}"
        }
      ]
    }
  ]
};
