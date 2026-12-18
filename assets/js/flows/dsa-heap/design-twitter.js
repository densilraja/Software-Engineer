FLOWS["dsa-heap/design-twitter"] = {
  "title": "Design Twitter",
  "nodes": [
    {
      "id": "user",
      "label": "user's followees + self",
      "sub": "",
      "icon": "👥",
      "x": 150,
      "y": 130,
      "w": 230
    },
    {
      "id": "lists",
      "label": "tweet lists (by time)",
      "sub": "",
      "icon": "📜",
      "x": 850,
      "y": 130,
      "w": 229
    },
    {
      "id": "heap",
      "label": "max-heap by time",
      "sub": "",
      "icon": "⛰️",
      "x": 150,
      "y": 390,
      "w": 184
    },
    {
      "id": "feed",
      "label": "10 newest",
      "sub": "",
      "icon": "📰",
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
          "from": "user",
          "to": "lists",
          "label": "post(1, 5)",
          "note": "User 1's list: [(t0, 5)].",
          "vars": {
            "feed": "[5]"
          },
          "code": "public class Main {\n    static class Twitter {\n        private int time = 0;\n        private final Map<Integer, List<int[]>> tweets = new HashMap<>();   // user -> [time, id]\n        private final Map<Integer, Set<Integer>> follows = new HashMap<>();\n\n        void postTweet(int u, int id) { tweets.computeIfAbsent(u, k -> new ArrayList<>()).add(new int[]{time++, id}); }\n        void follow(int a, int b)   { if (a != b) follows.computeIfAbsent(a, k -> new HashSet<>()).add(b); }\n        void unfollow(int a, int b) { follows.getOrDefault(a, new HashSet<>()).remove(b); }\n\n        List<Integer> getNewsFeed(int u) {\n            PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> y[0] - x[0]);  // [time, id, user, index]\n            Set<Integer> users = new HashSet<>(follows.getOrDefault(u, Set.of()));\n            users.add(u);\n            for (int v : users) {\n                List<int[]> t = tweets.get(v);\n                if (t != null && !t.isEmpty()) { int i = t.size() - 1; pq.offer(new int[]{t.get(i)[0], t.get(i)[1], v, i}); }\n            }\n            List<Integer> feed = new ArrayList<>();\n            while (!pq.isEmpty() && feed.size() < 10) {\n                int[] top = pq.poll();\n                feed.add(top[1]);\n                if (top[3] > 0) { int[] prev = tweets.get(top[2]).get(top[3] - 1); pq.offer(new int[]{prev[0], prev[1], top[2], top[3] - 1}); }\n            }\n            return feed;\n        }\n    }\n\n    public static void main(String[] args) {\n        Twitter tw = new Twitter();\n        tw.postTweet(1, 5);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.follow(1, 2); tw.postTweet(2, 6);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.unfollow(1, 2);\n        System.out.println(tw.getNewsFeed(1));\n    }\n}"
        },
        {
          "from": "user",
          "to": "lists",
          "label": "follow 2, post(2, 6)",
          "note": "User 2's list: [(t1, 6)].",
          "vars": {
            "follows": "{2}"
          },
          "code": "public class Main {\n    static class Twitter {\n        private int time = 0;\n        private final Map<Integer, List<int[]>> tweets = new HashMap<>();   // user -> [time, id]\n        private final Map<Integer, Set<Integer>> follows = new HashMap<>();\n\n        void postTweet(int u, int id) { tweets.computeIfAbsent(u, k -> new ArrayList<>()).add(new int[]{time++, id}); }\n        void follow(int a, int b)   { if (a != b) follows.computeIfAbsent(a, k -> new HashSet<>()).add(b); }\n        void unfollow(int a, int b) { follows.getOrDefault(a, new HashSet<>()).remove(b); }\n\n        List<Integer> getNewsFeed(int u) {\n            PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> y[0] - x[0]);  // [time, id, user, index]\n            Set<Integer> users = new HashSet<>(follows.getOrDefault(u, Set.of()));\n            users.add(u);\n            for (int v : users) {\n                List<int[]> t = tweets.get(v);\n                if (t != null && !t.isEmpty()) { int i = t.size() - 1; pq.offer(new int[]{t.get(i)[0], t.get(i)[1], v, i}); }\n            }\n            List<Integer> feed = new ArrayList<>();\n            while (!pq.isEmpty() && feed.size() < 10) {\n                int[] top = pq.poll();\n                feed.add(top[1]);\n                if (top[3] > 0) { int[] prev = tweets.get(top[2]).get(top[3] - 1); pq.offer(new int[]{prev[0], prev[1], top[2], top[3] - 1}); }\n            }\n            return feed;\n        }\n    }\n\n    public static void main(String[] args) {\n        Twitter tw = new Twitter();\n        tw.postTweet(1, 5);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.follow(1, 2); tw.postTweet(2, 6);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.unfollow(1, 2);\n        System.out.println(tw.getNewsFeed(1));\n    }\n}"
        },
        {
          "from": "lists",
          "to": "heap",
          "label": "heads: 6@t1, 5@t0",
          "note": "Newest tweet of each user.",
          "kind": "ok",
          "code": "public class Main {\n    static class Twitter {\n        private int time = 0;\n        private final Map<Integer, List<int[]>> tweets = new HashMap<>();   // user -> [time, id]\n        private final Map<Integer, Set<Integer>> follows = new HashMap<>();\n\n        void postTweet(int u, int id) { tweets.computeIfAbsent(u, k -> new ArrayList<>()).add(new int[]{time++, id}); }\n        void follow(int a, int b)   { if (a != b) follows.computeIfAbsent(a, k -> new HashSet<>()).add(b); }\n        void unfollow(int a, int b) { follows.getOrDefault(a, new HashSet<>()).remove(b); }\n\n        List<Integer> getNewsFeed(int u) {\n            PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> y[0] - x[0]);  // [time, id, user, index]\n            Set<Integer> users = new HashSet<>(follows.getOrDefault(u, Set.of()));\n            users.add(u);\n            for (int v : users) {\n                List<int[]> t = tweets.get(v);\n                if (t != null && !t.isEmpty()) { int i = t.size() - 1; pq.offer(new int[]{t.get(i)[0], t.get(i)[1], v, i}); }\n            }\n            List<Integer> feed = new ArrayList<>();\n            while (!pq.isEmpty() && feed.size() < 10) {\n                int[] top = pq.poll();\n                feed.add(top[1]);\n                if (top[3] > 0) { int[] prev = tweets.get(top[2]).get(top[3] - 1); pq.offer(new int[]{prev[0], prev[1], top[2], top[3] - 1}); }\n            }\n            return feed;\n        }\n    }\n\n    public static void main(String[] args) {\n        Twitter tw = new Twitter();\n        tw.postTweet(1, 5);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.follow(1, 2); tw.postTweet(2, 6);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.unfollow(1, 2);\n        System.out.println(tw.getNewsFeed(1));\n    }\n}"
        },
        {
          "from": "heap",
          "to": "feed",
          "label": "[6, 5]",
          "note": "Pop newest first.",
          "kind": "ok",
          "vars": {
            "feed": "[6,5]"
          },
          "code": "public class Main {\n    static class Twitter {\n        private int time = 0;\n        private final Map<Integer, List<int[]>> tweets = new HashMap<>();   // user -> [time, id]\n        private final Map<Integer, Set<Integer>> follows = new HashMap<>();\n\n        void postTweet(int u, int id) { tweets.computeIfAbsent(u, k -> new ArrayList<>()).add(new int[]{time++, id}); }\n        void follow(int a, int b)   { if (a != b) follows.computeIfAbsent(a, k -> new HashSet<>()).add(b); }\n        void unfollow(int a, int b) { follows.getOrDefault(a, new HashSet<>()).remove(b); }\n\n        List<Integer> getNewsFeed(int u) {\n            PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> y[0] - x[0]);  // [time, id, user, index]\n            Set<Integer> users = new HashSet<>(follows.getOrDefault(u, Set.of()));\n            users.add(u);\n            for (int v : users) {\n                List<int[]> t = tweets.get(v);\n                if (t != null && !t.isEmpty()) { int i = t.size() - 1; pq.offer(new int[]{t.get(i)[0], t.get(i)[1], v, i}); }\n            }\n            List<Integer> feed = new ArrayList<>();\n            while (!pq.isEmpty() && feed.size() < 10) {\n                int[] top = pq.poll();\n                feed.add(top[1]);\n                if (top[3] > 0) { int[] prev = tweets.get(top[2]).get(top[3] - 1); pq.offer(new int[]{prev[0], prev[1], top[2], top[3] - 1}); }\n            }\n            return feed;\n        }\n    }\n\n    public static void main(String[] args) {\n        Twitter tw = new Twitter();\n        tw.postTweet(1, 5);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.follow(1, 2); tw.postTweet(2, 6);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.unfollow(1, 2);\n        System.out.println(tw.getNewsFeed(1));\n    }\n}"
        },
        {
          "from": "user",
          "to": "feed",
          "label": "unfollow 2 → [5]",
          "note": "Only own tweets again.",
          "kind": "warn",
          "vars": {
            "follows": "{}",
            "feed": "[5]"
          },
          "code": "public class Main {\n    static class Twitter {\n        private int time = 0;\n        private final Map<Integer, List<int[]>> tweets = new HashMap<>();   // user -> [time, id]\n        private final Map<Integer, Set<Integer>> follows = new HashMap<>();\n\n        void postTweet(int u, int id) { tweets.computeIfAbsent(u, k -> new ArrayList<>()).add(new int[]{time++, id}); }\n        void follow(int a, int b)   { if (a != b) follows.computeIfAbsent(a, k -> new HashSet<>()).add(b); }\n        void unfollow(int a, int b) { follows.getOrDefault(a, new HashSet<>()).remove(b); }\n\n        List<Integer> getNewsFeed(int u) {\n            PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> y[0] - x[0]);  // [time, id, user, index]\n            Set<Integer> users = new HashSet<>(follows.getOrDefault(u, Set.of()));\n            users.add(u);\n            for (int v : users) {\n                List<int[]> t = tweets.get(v);\n                if (t != null && !t.isEmpty()) { int i = t.size() - 1; pq.offer(new int[]{t.get(i)[0], t.get(i)[1], v, i}); }\n            }\n            List<Integer> feed = new ArrayList<>();\n            while (!pq.isEmpty() && feed.size() < 10) {\n                int[] top = pq.poll();\n                feed.add(top[1]);\n                if (top[3] > 0) { int[] prev = tweets.get(top[2]).get(top[3] - 1); pq.offer(new int[]{prev[0], prev[1], top[2], top[3] - 1}); }\n            }\n            return feed;\n        }\n    }\n\n    public static void main(String[] args) {\n        Twitter tw = new Twitter();\n        tw.postTweet(1, 5);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.follow(1, 2); tw.postTweet(2, 6);\n        System.out.print(tw.getNewsFeed(1) + \" \");\n        tw.unfollow(1, 2);\n        System.out.println(tw.getNewsFeed(1));\n    }\n}"
        }
      ]
    }
  ]
};
