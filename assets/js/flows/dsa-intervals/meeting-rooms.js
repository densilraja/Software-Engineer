FLOWS["dsa-intervals/meeting-rooms"] = {
  "title": "Meeting Rooms",
  "nodes": [
    {
      "id": "sort",
      "label": "sort by start",
      "sub": "",
      "icon": "🔢",
      "x": 150,
      "y": 130,
      "w": 157
    },
    {
      "id": "prev",
      "label": "previous meeting",
      "sub": "",
      "icon": "📅",
      "x": 850,
      "y": 130,
      "w": 184
    },
    {
      "id": "cmp",
      "label": "start < prev end?",
      "sub": "",
      "icon": "⚖️",
      "x": 150,
      "y": 390,
      "w": 193
    },
    {
      "id": "ans",
      "label": "can attend?",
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
          "from": "sort",
          "to": "prev",
          "label": "[0,30]",
          "note": "[[0,30],[5,10],[15,20]].",
          "vars": {
            "prevEnd": 30
          },
          "code": "public class Main {\n    static boolean canAttendMeetings(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        for (int i = 1; i < iv.length; i++) if (iv[i][0] < iv[i - 1][1]) return false;\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canAttendMeetings(new int[][]{{0, 30}, {5, 10}, {15, 20}}) + \" \" + canAttendMeetings(new int[][]{{7, 10}, {2, 4}}));\n    }\n}"
        },
        {
          "from": "cmp",
          "to": "ans",
          "label": "5 < 30",
          "note": "Clash.",
          "kind": "err",
          "code": "public class Main {\n    static boolean canAttendMeetings(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        for (int i = 1; i < iv.length; i++) if (iv[i][0] < iv[i - 1][1]) return false;\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canAttendMeetings(new int[][]{{0, 30}, {5, 10}, {15, 20}}) + \" \" + canAttendMeetings(new int[][]{{7, 10}, {2, 4}}));\n    }\n}"
        },
        {
          "from": "ans",
          "to": "ans",
          "label": "false",
          "note": "One clash is enough.",
          "kind": "ok",
          "code": "public class Main {\n    static boolean canAttendMeetings(int[][] iv) {\n        Arrays.sort(iv, (a, b) -> Integer.compare(a[0], b[0]));\n        for (int i = 1; i < iv.length; i++) if (iv[i][0] < iv[i - 1][1]) return false;\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(canAttendMeetings(new int[][]{{0, 30}, {5, 10}, {15, 20}}) + \" \" + canAttendMeetings(new int[][]{{7, 10}, {2, 4}}));\n    }\n}"
        }
      ]
    }
  ]
};
