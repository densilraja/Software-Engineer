FLOWS["dsa-sorting"] = {
  "title": "Merge sort on [5, 2, 4, 1]",
  "nodes": [
    {
      "id": "split",
      "label": "split",
      "sub": "halve until size 1",
      "icon": "✂️",
      "x": 150,
      "y": 130,
      "w": 169.6
    },
    {
      "id": "left",
      "label": "left half",
      "sub": "",
      "icon": "⬅️",
      "x": 500,
      "y": 130,
      "w": 140
    },
    {
      "id": "right",
      "label": "right half",
      "sub": "",
      "icon": "➡️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "merge",
      "label": "merge",
      "sub": "take smaller head",
      "icon": "🔗",
      "x": 150,
      "y": 390,
      "w": 162.4
    },
    {
      "id": "ans",
      "label": "sorted",
      "sub": "",
      "icon": "✅",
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
          "from": "split",
          "to": "left",
          "label": "[5,2] | [4,1]",
          "note": "Split in the middle.",
          "vars": {
            "level": 1
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(a);                                        // dual-pivot quicksort for primitives\n        System.out.println(Arrays.toString(a));\n\n        Integer[] b = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(b, Collections.reverseOrder());            // TimSort for objects, stable\n        System.out.println(Arrays.toString(b));\n\n        List<String> words = new ArrayList<>(List.of(\"pear\", \"fig\", \"banana\", \"kiwi\"));\n        words.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(words);\n    }\n}"
        },
        {
          "from": "left",
          "to": "merge",
          "label": "[5] [2] → [2,5]",
          "note": "Merge two single items.",
          "kind": "ok",
          "vars": {
            "left": "[2,5]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(a);                                        // dual-pivot quicksort for primitives\n        System.out.println(Arrays.toString(a));\n\n        Integer[] b = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(b, Collections.reverseOrder());            // TimSort for objects, stable\n        System.out.println(Arrays.toString(b));\n\n        List<String> words = new ArrayList<>(List.of(\"pear\", \"fig\", \"banana\", \"kiwi\"));\n        words.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(words);\n    }\n}"
        },
        {
          "from": "right",
          "to": "merge",
          "label": "[4] [1] → [1,4]",
          "note": "Same for the right half.",
          "kind": "ok",
          "vars": {
            "right": "[1,4]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(a);                                        // dual-pivot quicksort for primitives\n        System.out.println(Arrays.toString(a));\n\n        Integer[] b = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(b, Collections.reverseOrder());            // TimSort for objects, stable\n        System.out.println(Arrays.toString(b));\n\n        List<String> words = new ArrayList<>(List.of(\"pear\", \"fig\", \"banana\", \"kiwi\"));\n        words.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(words);\n    }\n}"
        },
        {
          "from": "merge",
          "to": "merge",
          "label": "1, 2, 4, 5",
          "note": "Compare heads: 1 < 2, 2 < 4, 4 < 5, then 5.",
          "kind": "ok",
          "vars": {
            "out": "[1,2,4,5]"
          },
          "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(a);                                        // dual-pivot quicksort for primitives\n        System.out.println(Arrays.toString(a));\n\n        Integer[] b = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(b, Collections.reverseOrder());            // TimSort for objects, stable\n        System.out.println(Arrays.toString(b));\n\n        List<String> words = new ArrayList<>(List.of(\"pear\", \"fig\", \"banana\", \"kiwi\"));\n        words.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(words);\n    }\n}"
        },
        {
          "from": "merge",
          "to": "ans",
          "label": "log n levels × n work",
          "note": "O(n log n).",
          "kind": "ok",
          "code": "public class Main {\n    public static void main(String[] args) {\n        int[] a = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(a);                                        // dual-pivot quicksort for primitives\n        System.out.println(Arrays.toString(a));\n\n        Integer[] b = {5, 2, 9, 1, 5, 6};\n        Arrays.sort(b, Collections.reverseOrder());            // TimSort for objects, stable\n        System.out.println(Arrays.toString(b));\n\n        List<String> words = new ArrayList<>(List.of(\"pear\", \"fig\", \"banana\", \"kiwi\"));\n        words.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(words);\n    }\n}"
        }
      ]
    }
  ]
};
