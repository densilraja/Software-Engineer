FLOWS["dsa-greedy/gas-station"] = {
  "title": "Gas Station",
  "nodes": [
    {
      "id": "st",
      "label": "station i",
      "sub": "gas - cost",
      "icon": "⛽",
      "x": 150,
      "y": 130,
      "w": 140
    },
    {
      "id": "tank",
      "label": "tank",
      "sub": "",
      "icon": "🛢️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "reset",
      "label": "tank < 0: restart",
      "sub": "",
      "icon": "🔄",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ans",
      "label": "start",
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
          "from": "st",
          "to": "tank",
          "label": "i 0: -2",
          "note": "diffs [-2,-2,-2,3,3].",
          "kind": "err",
          "vars": {
            "tank": 0,
            "start": 1
          },
          "code": "public class Main {\n    static int canCompleteCircuit(int[] gas, int[] cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < gas.length; i++) {\n            int diff = gas[i] - cost[i];\n            total += diff; tank += diff;\n            if (tank < 0) { start = i + 1; tank = 0; }\n        }\n        return total < 0 ? -1 : start;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canCompleteCircuit(new int[]{1, 2, 3, 4, 5}, new int[]{3, 4, 5, 1, 2}));\n        System.out.println(canCompleteCircuit(new int[]{2, 3, 4}, new int[]{3, 4, 3}));\n    }\n}"
        },
        {
          "from": "tank",
          "to": "reset",
          "label": "i 1, i 2: -2 each",
          "note": "Restart each time.",
          "kind": "err",
          "vars": {
            "start": 3
          },
          "code": "public class Main {\n    static int canCompleteCircuit(int[] gas, int[] cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < gas.length; i++) {\n            int diff = gas[i] - cost[i];\n            total += diff; tank += diff;\n            if (tank < 0) { start = i + 1; tank = 0; }\n        }\n        return total < 0 ? -1 : start;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canCompleteCircuit(new int[]{1, 2, 3, 4, 5}, new int[]{3, 4, 5, 1, 2}));\n        System.out.println(canCompleteCircuit(new int[]{2, 3, 4}, new int[]{3, 4, 3}));\n    }\n}"
        },
        {
          "from": "st",
          "to": "tank",
          "label": "i 3: +3, i 4: +3",
          "note": "Tank 6.",
          "kind": "ok",
          "vars": {
            "tank": 6
          },
          "code": "public class Main {\n    static int canCompleteCircuit(int[] gas, int[] cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < gas.length; i++) {\n            int diff = gas[i] - cost[i];\n            total += diff; tank += diff;\n            if (tank < 0) { start = i + 1; tank = 0; }\n        }\n        return total < 0 ? -1 : start;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canCompleteCircuit(new int[]{1, 2, 3, 4, 5}, new int[]{3, 4, 5, 1, 2}));\n        System.out.println(canCompleteCircuit(new int[]{2, 3, 4}, new int[]{3, 4, 3}));\n    }\n}"
        },
        {
          "from": "tank",
          "to": "ans",
          "label": "total 0 >= 0 → 3",
          "note": "Start at station 3.",
          "kind": "ok",
          "vars": {
            "start": 3
          },
          "code": "public class Main {\n    static int canCompleteCircuit(int[] gas, int[] cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < gas.length; i++) {\n            int diff = gas[i] - cost[i];\n            total += diff; tank += diff;\n            if (tank < 0) { start = i + 1; tank = 0; }\n        }\n        return total < 0 ? -1 : start;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canCompleteCircuit(new int[]{1, 2, 3, 4, 5}, new int[]{3, 4, 5, 1, 2}));\n        System.out.println(canCompleteCircuit(new int[]{2, 3, 4}, new int[]{3, 4, 3}));\n    }\n}"
        }
      ]
    }
  ]
};
