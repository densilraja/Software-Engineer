FLOWS["dsa-arrays-hashing/top-k-frequent"] = {
  "title": "Top K Frequent Elements",
  "nodes": [
    {
      "id": "arr",
      "label": "[1,1,1,2,2,3]",
      "sub": "k = 2",
      "icon": "📥",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "freq",
      "label": "freq map",
      "sub": "",
      "icon": "🧮",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "bucket",
      "label": "buckets by count",
      "sub": "index = frequency",
      "icon": "🪣",
      "x": 150,
      "y": 390,
      "w": 184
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
          "from": "arr",
          "to": "freq",
          "label": "count",
          "note": "One pass counts each value.",
          "vars": {
            "freq": "{1:3, 2:2, 3:1}"
          },
          "code": "public class Main {\n    static int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) freq.merge(x, 1, Integer::sum);\n        List<Integer>[] bucket = new List[nums.length + 1];\n        for (var e : freq.entrySet()) {\n            int f = e.getValue();\n            if (bucket[f] == null) bucket[f] = new ArrayList<>();\n            bucket[f].add(e.getKey());\n        }\n        int[] res = new int[k];\n        int idx = 0;\n        for (int f = nums.length; f >= 1 && idx < k; f--)\n            if (bucket[f] != null) for (int x : bucket[f]) if (idx < k) res[idx++] = x;\n        return res;\n    }\n\n    static List<Integer> withHeap(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) freq.merge(x, 1, Integer::sum);\n        PriorityQueue<Integer> heap = new PriorityQueue<>(Comparator.comparingInt(freq::get));   // min-heap by count\n        for (int x : freq.keySet()) { heap.add(x); if (heap.size() > k) heap.poll(); }\n        List<Integer> res = new ArrayList<>(heap);\n        Collections.sort(res);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2)));\n        System.out.println(withHeap(new int[]{4, 4, 5, 5, 5, 6}, 2));\n    }\n}"
        },
        {
          "from": "freq",
          "to": "bucket",
          "label": "place by count",
          "note": "bucket[3] = [1], bucket[2] = [2], bucket[1] = [3].",
          "kind": "ok",
          "code": "public class Main {\n    static int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) freq.merge(x, 1, Integer::sum);\n        List<Integer>[] bucket = new List[nums.length + 1];\n        for (var e : freq.entrySet()) {\n            int f = e.getValue();\n            if (bucket[f] == null) bucket[f] = new ArrayList<>();\n            bucket[f].add(e.getKey());\n        }\n        int[] res = new int[k];\n        int idx = 0;\n        for (int f = nums.length; f >= 1 && idx < k; f--)\n            if (bucket[f] != null) for (int x : bucket[f]) if (idx < k) res[idx++] = x;\n        return res;\n    }\n\n    static List<Integer> withHeap(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) freq.merge(x, 1, Integer::sum);\n        PriorityQueue<Integer> heap = new PriorityQueue<>(Comparator.comparingInt(freq::get));   // min-heap by count\n        for (int x : freq.keySet()) { heap.add(x); if (heap.size() > k) heap.poll(); }\n        List<Integer> res = new ArrayList<>(heap);\n        Collections.sort(res);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2)));\n        System.out.println(withHeap(new int[]{4, 4, 5, 5, 5, 6}, 2));\n    }\n}"
        },
        {
          "at": "bucket",
          "label": "walk 6 → 1",
          "note": "Start from the highest possible frequency (n = 6) and move down.",
          "vars": {
            "f": 3
          },
          "code": "public class Main {\n    static int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) freq.merge(x, 1, Integer::sum);\n        List<Integer>[] bucket = new List[nums.length + 1];\n        for (var e : freq.entrySet()) {\n            int f = e.getValue();\n            if (bucket[f] == null) bucket[f] = new ArrayList<>();\n            bucket[f].add(e.getKey());\n        }\n        int[] res = new int[k];\n        int idx = 0;\n        for (int f = nums.length; f >= 1 && idx < k; f--)\n            if (bucket[f] != null) for (int x : bucket[f]) if (idx < k) res[idx++] = x;\n        return res;\n    }\n\n    static List<Integer> withHeap(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) freq.merge(x, 1, Integer::sum);\n        PriorityQueue<Integer> heap = new PriorityQueue<>(Comparator.comparingInt(freq::get));   // min-heap by count\n        for (int x : freq.keySet()) { heap.add(x); if (heap.size() > k) heap.poll(); }\n        List<Integer> res = new ArrayList<>(heap);\n        Collections.sort(res);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2)));\n        System.out.println(withHeap(new int[]{4, 4, 5, 5, 5, 6}, 2));\n    }\n}"
        },
        {
          "from": "bucket",
          "to": "ans",
          "label": "take 1, then 2",
          "note": "bucket[3] gives 1, bucket[2] gives 2: k = 2 collected.",
          "kind": "ok",
          "vars": {
            "answer": "[1, 2]"
          },
          "code": "public class Main {\n    static int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) freq.merge(x, 1, Integer::sum);\n        List<Integer>[] bucket = new List[nums.length + 1];\n        for (var e : freq.entrySet()) {\n            int f = e.getValue();\n            if (bucket[f] == null) bucket[f] = new ArrayList<>();\n            bucket[f].add(e.getKey());\n        }\n        int[] res = new int[k];\n        int idx = 0;\n        for (int f = nums.length; f >= 1 && idx < k; f--)\n            if (bucket[f] != null) for (int x : bucket[f]) if (idx < k) res[idx++] = x;\n        return res;\n    }\n\n    static List<Integer> withHeap(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int x : nums) freq.merge(x, 1, Integer::sum);\n        PriorityQueue<Integer> heap = new PriorityQueue<>(Comparator.comparingInt(freq::get));   // min-heap by count\n        for (int x : freq.keySet()) { heap.add(x); if (heap.size() > k) heap.poll(); }\n        List<Integer> res = new ArrayList<>(heap);\n        Collections.sort(res);\n        return res;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(topKFrequent(new int[]{1, 1, 1, 2, 2, 3}, 2)));\n        System.out.println(withHeap(new int[]{4, 4, 5, 5, 5, 6}, 2));\n    }\n}"
        }
      ]
    }
  ]
};
