FLOWS["dsa-greedy"] = {
  "title": "Greedy notes for INR 380",
  "nodes": [
    {
      "id": "amt",
      "label": "amount left",
      "sub": "",
      "icon": "💰",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "pick",
      "label": "largest note that fits",
      "sub": "",
      "icon": "💵",
      "x": 850,
      "y": 130,
      "w": 230
    },
    {
      "id": "cnt",
      "label": "notes used",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "answer",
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
          "from": "amt",
          "to": "pick",
          "label": "200",
          "note": "380 → 180.",
          "vars": {
            "left": 180,
            "notes": 1
          },
          "code": "public class Main {\n    static int greedyCoins(int[] coins, int amount) {       // coins sorted descending\n        int count = 0;\n        for (int c : coins) { count += amount / c; amount %= c; }\n        return amount == 0 ? count : -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"INR 380 with {200,100,50,20,10}: \" + greedyCoins(new int[]{200, 100, 50, 20, 10}, 380) + \" notes\");\n        System.out.println(\"6 with {4,3,1}: greedy \" + greedyCoins(new int[]{4, 3, 1}, 6) + \" coins, but 3+3 needs only 2\");\n    }\n}"
        },
        {
          "from": "amt",
          "to": "pick",
          "label": "100",
          "note": "180 → 80.",
          "vars": {
            "left": 80,
            "notes": 2
          },
          "code": "public class Main {\n    static int greedyCoins(int[] coins, int amount) {       // coins sorted descending\n        int count = 0;\n        for (int c : coins) { count += amount / c; amount %= c; }\n        return amount == 0 ? count : -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"INR 380 with {200,100,50,20,10}: \" + greedyCoins(new int[]{200, 100, 50, 20, 10}, 380) + \" notes\");\n        System.out.println(\"6 with {4,3,1}: greedy \" + greedyCoins(new int[]{4, 3, 1}, 6) + \" coins, but 3+3 needs only 2\");\n    }\n}"
        },
        {
          "from": "amt",
          "to": "pick",
          "label": "50, 20, 10",
          "note": "80 → 30 → 10 → 0.",
          "kind": "ok",
          "vars": {
            "left": 0,
            "notes": 5
          },
          "code": "public class Main {\n    static int greedyCoins(int[] coins, int amount) {       // coins sorted descending\n        int count = 0;\n        for (int c : coins) { count += amount / c; amount %= c; }\n        return amount == 0 ? count : -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"INR 380 with {200,100,50,20,10}: \" + greedyCoins(new int[]{200, 100, 50, 20, 10}, 380) + \" notes\");\n        System.out.println(\"6 with {4,3,1}: greedy \" + greedyCoins(new int[]{4, 3, 1}, 6) + \" coins, but 3+3 needs only 2\");\n    }\n}"
        },
        {
          "from": "cnt",
          "to": "ans",
          "label": "5 notes",
          "note": "Optimal for this note system.",
          "kind": "ok",
          "code": "public class Main {\n    static int greedyCoins(int[] coins, int amount) {       // coins sorted descending\n        int count = 0;\n        for (int c : coins) { count += amount / c; amount %= c; }\n        return amount == 0 ? count : -1;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"INR 380 with {200,100,50,20,10}: \" + greedyCoins(new int[]{200, 100, 50, 20, 10}, 380) + \" notes\");\n        System.out.println(\"6 with {4,3,1}: greedy \" + greedyCoins(new int[]{4, 3, 1}, 6) + \" coins, but 3+3 needs only 2\");\n    }\n}"
        }
      ]
    }
  ]
};
