FLOWS["dsa-intervals/meeting-rooms-ii"] = {
  "title": "Meeting Rooms II",
  "nodes": [
    {
      "id": "m",
      "label": "next meeting",
      "sub": "by start",
      "icon": "📅",
      "x": 150,
      "y": 130,
      "w": 148
    },
    {
      "id": "heap",
      "label": "end times",
      "sub": "min-heap",
      "icon": "⛰️",
      "x": 850,
      "y": 130,
      "w": 140
    },
    {
      "id": "reuse",
      "label": "free room?",
      "sub": "peek <= start",
      "icon": "🚪",
      "x": 150,
      "y": 390,
      "w": 140
    },
    {
      "id": "ans",
      "label": "max rooms",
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
          "from": "m",
          "to": "heap",
          "label": "[0,30]",
          "note": "Room 1.",
          "vars": {
            "heap": "{30}",
            "rooms": 1
          },
          "code": "public class Main {\n    static int minMeetingRooms(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        PriorityQueue<Integer> ends = new PriorityQueue<>();\n        int best = 0;\n        for (int[] m : iv) {\n            if (!ends.isEmpty() && ends.peek() <= m[0]) ends.poll();\n            ends.offer(m[1]);\n            best = Math.max(best, ends.size());\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minMeetingRooms(new int[][]{{0, 30}, {5, 10}, {15, 20}}) + \" \" + minMeetingRooms(new int[][]{{7, 10}, {2, 4}}) + \" \"\n            + minMeetingRooms(new int[][]{{1, 5}, {2, 6}, {3, 7}, {5, 8}}));\n    }\n}"
        },
        {
          "from": "m",
          "to": "reuse",
          "label": "[5,10]: 30 > 5",
          "note": "No room free: open room 2.",
          "kind": "warn",
          "vars": {
            "heap": "{10,30}",
            "rooms": 2
          },
          "code": "public class Main {\n    static int minMeetingRooms(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        PriorityQueue<Integer> ends = new PriorityQueue<>();\n        int best = 0;\n        for (int[] m : iv) {\n            if (!ends.isEmpty() && ends.peek() <= m[0]) ends.poll();\n            ends.offer(m[1]);\n            best = Math.max(best, ends.size());\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minMeetingRooms(new int[][]{{0, 30}, {5, 10}, {15, 20}}) + \" \" + minMeetingRooms(new int[][]{{7, 10}, {2, 4}}) + \" \"\n            + minMeetingRooms(new int[][]{{1, 5}, {2, 6}, {3, 7}, {5, 8}}));\n    }\n}"
        },
        {
          "from": "m",
          "to": "reuse",
          "label": "[15,20]: 10 <= 15",
          "note": "Reuse the room that freed at 10.",
          "kind": "ok",
          "vars": {
            "heap": "{20,30}",
            "rooms": 2
          },
          "code": "public class Main {\n    static int minMeetingRooms(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        PriorityQueue<Integer> ends = new PriorityQueue<>();\n        int best = 0;\n        for (int[] m : iv) {\n            if (!ends.isEmpty() && ends.peek() <= m[0]) ends.poll();\n            ends.offer(m[1]);\n            best = Math.max(best, ends.size());\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minMeetingRooms(new int[][]{{0, 30}, {5, 10}, {15, 20}}) + \" \" + minMeetingRooms(new int[][]{{7, 10}, {2, 4}}) + \" \"\n            + minMeetingRooms(new int[][]{{1, 5}, {2, 6}, {3, 7}, {5, 8}}));\n    }\n}"
        },
        {
          "from": "heap",
          "to": "ans",
          "label": "2",
          "note": "Peak heap size.",
          "kind": "ok",
          "code": "public class Main {\n    static int minMeetingRooms(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        PriorityQueue<Integer> ends = new PriorityQueue<>();\n        int best = 0;\n        for (int[] m : iv) {\n            if (!ends.isEmpty() && ends.peek() <= m[0]) ends.poll();\n            ends.offer(m[1]);\n            best = Math.max(best, ends.size());\n        }\n        return best;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(minMeetingRooms(new int[][]{{0, 30}, {5, 10}, {15, 20}}) + \" \" + minMeetingRooms(new int[][]{{7, 10}, {2, 4}}) + \" \"\n            + minMeetingRooms(new int[][]{{1, 5}, {2, 6}, {3, 7}, {5, 8}}));\n    }\n}"
        }
      ]
    }
  ]
};
