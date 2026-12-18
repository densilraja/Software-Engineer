# Design Twitter

> **Level:** Intermediate · Design post, follow, unfollow and a news feed of the 10 most recent tweets.

## In one line

Design post, follow, unfollow and a news feed of the 10 most recent tweets.

## Real-life analogy

Each person keeps their own diary with dated entries. To build your feed you look at the latest page of each friend's diary and keep picking the newest one.

## Why it exists

- **Without it:** the brute force way is to collect all tweets of all followees and sort by time. That takes O(T log T) per feed time and O(T) extra space.
- **With it:** Map user → list of (time, id); map user → followees. Feed: max-heap of each followee's newest tweet; pop 10, pushing the next older tweet from the same user. That takes O(F log F + 10 log F) time and O(users + tweets) extra space.

## How it works

Each numbered step below matches one move in the animation above.

1. **user's followees + self** → **tweet lists (by time)** (`post(1, 5)`): User 1's list: [(t0, 5)]. _(feed = [5])_
2. **user's followees + self** → **tweet lists (by time)** (`follow 2, post(2, 6)`): User 2's list: [(t1, 6)]. _(follows = {2})_
3. **tweet lists (by time)** → **max-heap by time** (`heads: 6@t1, 5@t0`): Newest tweet of each user.
4. **max-heap by time** → **10 newest** (`[6, 5]`): Pop newest first. _(feed = [6,5])_
5. **user's followees + self** → **10 newest** (`unfollow 2 → [5]`): Only own tweets again. _(follows = {}, feed = [5])_

## Small example

**Problem** (Medium · LeetCode 355): Implement `postTweet(user, tweetId)`, `getNewsFeed(user)` (10 most recent tweet ids from the user and followees), `follow` and `unfollow`.

**Examples:**

- `post(1,5); feed(1) → [5]; follow(1,2); post(2,6); feed(1) → [6,5]; unfollow(1,2); feed(1) → [5]`

```java
public class Main {
    static class Twitter {
        private int time = 0;
        private final Map<Integer, List<int[]>> tweets = new HashMap<>();   // user -> [time, id]
        private final Map<Integer, Set<Integer>> follows = new HashMap<>();

        void postTweet(int u, int id) { tweets.computeIfAbsent(u, k -> new ArrayList<>()).add(new int[]{time++, id}); }
        void follow(int a, int b)   { if (a != b) follows.computeIfAbsent(a, k -> new HashSet<>()).add(b); }
        void unfollow(int a, int b) { follows.getOrDefault(a, new HashSet<>()).remove(b); }

        List<Integer> getNewsFeed(int u) {
            PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> y[0] - x[0]);  // [time, id, user, index]
            Set<Integer> users = new HashSet<>(follows.getOrDefault(u, Set.of()));
            users.add(u);
            for (int v : users) {
                List<int[]> t = tweets.get(v);
                if (t != null && !t.isEmpty()) { int i = t.size() - 1; pq.offer(new int[]{t.get(i)[0], t.get(i)[1], v, i}); }
            }
            List<Integer> feed = new ArrayList<>();
            while (!pq.isEmpty() && feed.size() < 10) {
                int[] top = pq.poll();
                feed.add(top[1]);
                if (top[3] > 0) { int[] prev = tweets.get(top[2]).get(top[3] - 1); pq.offer(new int[]{prev[0], prev[1], top[2], top[3] - 1}); }
            }
            return feed;
        }
    }

    public static void main(String[] args) {
        Twitter tw = new Twitter();
        tw.postTweet(1, 5);
        System.out.print(tw.getNewsFeed(1) + " ");
        tw.follow(1, 2); tw.postTweet(2, 6);
        System.out.print(tw.getNewsFeed(1) + " ");
        tw.unfollow(1, 2);
        System.out.println(tw.getNewsFeed(1));
    }
}
```

**Expected output:**

```text
[5] [6, 5] [5]
```

## Hands-on: more code and commands

### Approaches compared

| Approach | Idea | Time | Space |
|---|---|---|---|
| Brute force | collect all tweets of all followees and sort by time. | O(T log T) per feed | O(T) |
| Optimal | Map user → list of (time, id); map user → followees. Feed: max-heap of each followee's newest tweet; pop 10, pushing the next older tweet from the same user. | O(F log F + 10 log F) | O(users + tweets) |

### Key trick

It's Merge K Sorted Lists, stopping after 10.

### Follow-ups interviewers ask

- Real Twitter: fan-out on write (push to followers' timelines) vs on read (this approach). See the HLD news-feed case study.
- Celebrities with millions of followers: hybrid of both.

## Real project use

Operating system schedulers pick the highest-priority task with a heap, Dijkstra's shortest path in map apps uses a min-heap, Java's ScheduledThreadPoolExecutor keeps delayed tasks in a heap, and 'top 10 trending' features keep a size-10 heap.

## Common mistakes

- A user not seeing their own tweets.
- Allowing a user to unfollow themselves.

## Interview corner

<details><summary>What is the time and space complexity of the optimal solution?</summary>
O(F log F + 10 log F) time and O(users + tweets) extra space.
</details>

<details><summary>Why a global time counter?</summary>
Tweet ids aren't ordered by time; a counter gives a total order.
</details>

## Quick revision

- **Problem:** Design post, follow, unfollow and a news feed of the 10 most recent tweets.
- **Brute force:** collect all tweets of all followees and sort by time. O(T log T) per feed.
- **Optimal:** Map user → list of (time, id); map user → followees. Feed: max-heap of each followee's newest tweet; pop 10, pushing the next older tweet from the same user. O(F log F + 10 log F) time, O(users + tweets) space.
- **Key trick:** It's Merge K Sorted Lists, stopping after 10.
