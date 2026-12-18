# Design a Social Network like Facebook

> **Level:** Intermediate · Design the classes behind Facebook: profiles, friend requests, posts with privacy levels, likes and comments, a news feed, groups and notifications.

## In one line

A social network is users connected as friends, sharing posts that only the right people can see, with reactions and comments that notify the author.

## Real-life analogy

A housing society. Residents are friends with some neighbours, post notices on their own door (public) or only inside a WhatsApp group (friends), neighbours react and reply, and the poster gets a ping every time.

## Why it exists

- **Without it:** every post is visible to everyone, likes can be repeated, and each feature calls notification code directly.
- **With it:** privacy is checked through one rule, reactions are one per user, and notifications are events that any channel can listen to.

## How it works

Each numbered step below matches one move in the animation above.

1. **You** → **Post** (`create (FRIENDS)`): A post has an author, content and a privacy level.
2. **Post** → **Friends** (`who can see?`): Visibility is checked against the friend list.
3. **Post** → **Friend** (`in feed`): Friends see it in their feed.
4. **Post** → **Stranger** (`hidden`): A non-friend gets nothing, even with the post id.
5. **Friend** → **Post** (`like + comment`): Likes are one per user; comments can have replies.
6. **Post** → **Notifications** (`notify author`): The author is notified (Observer).

## Small example

```java
import java.util.*;

enum Privacy { PUBLIC, FRIENDS, ONLY_ME }

class User {
    final String name; final Set<User> friends = new HashSet<>(); final List<String> inbox = new ArrayList<>();
    User(String name) { this.name = name; }
    void befriend(User o) { friends.add(o); o.friends.add(this); }
    public String toString() { return name; }
}

class Post {
    final User author; final String text; final Privacy privacy;
    final Set<User> likes = new LinkedHashSet<>(); final List<String> comments = new ArrayList<>();
    Post(User a, String t, Privacy p) { author = a; text = t; privacy = p; }

    boolean visibleTo(User viewer) {
        return switch (privacy) {
            case PUBLIC -> true;
            case FRIENDS -> viewer == author || author.friends.contains(viewer);
            case ONLY_ME -> viewer == author;
        };
    }
    void like(User u) {
        if (!visibleTo(u)) throw new SecurityException("not allowed");
        if (likes.add(u)) author.inbox.add(u + " liked your post");
    }
    void comment(User u, String text) {
        if (!visibleTo(u)) throw new SecurityException("not allowed");
        comments.add(u + ": " + text); author.inbox.add(u + " commented");
    }
}

public class Main {
    public static void main(String[] args) {
        User asha = new User("asha"), ravi = new User("ravi"), stranger = new User("stranger");
        asha.befriend(ravi);
        Post p = new Post(asha, "Trip photos", Privacy.FRIENDS);
        p.like(ravi); p.like(ravi); p.comment(ravi, "Superb!");
        System.out.println("stranger sees? " + p.visibleTo(stranger));
        System.out.println("likes " + p.likes + ", inbox " + asha.inbox);
    }
}
```

**Expected output:**

```text
stranger sees? false
likes [ravi], inbox [ravi liked your post, ravi commented]
```

The second like from Ravi is ignored.

## Hands-on: more code and commands

### 1. Requirements

- Profiles; send, accept, reject friend requests; unfriend; block; follow pages.
- Posts (text, photos), privacy PUBLIC, FRIENDS, ONLY_ME (and custom lists).
- Like (one per user), comment, reply, share.
- News feed of friends' and followed pages' posts, newest or ranked.
- Groups with members and admins; notifications for every interaction.

### 2. Classes

```text
User (id, profile, friends, blocked, following)   FriendRequest (from, to, status)
Post (id, author, content, media, privacy, createdAt, reactions, comments)
Reaction (user, type LIKE/LOVE/HAHA…)            Comment (user, text, parent for replies)
Group (id, name, members, admins, posts)         Page (id, followers, posts)
FeedService (FeedStrategy ← Chronological, Ranked)
NotificationService (Observer of PostLiked, Commented, FriendRequested)
PrivacyPolicy (visibleTo(post, viewer))
```

### 3. Feed generation (pull model for LLD)

```java
List<Post> feed(User me, int limit) {
    PriorityQueue<Post> heap = new PriorityQueue<>(Comparator.comparing((Post p) -> p.createdAt()).reversed());
    for (User f : me.friends()) heap.addAll(postsBy(f, 20));          // last 20 per friend
    for (Page pg : me.following()) heap.addAll(pg.recentPosts(20));
    List<Post> out = new ArrayList<>();
    while (!heap.isEmpty() && out.size() < limit) {
        Post p = heap.poll();
        if (privacy.visibleTo(p, me) && !me.blocked().contains(p.author())) out.add(p);
    }
    return out;
}
```

At scale this becomes fan-out on write; see [News Feed HLD](#lesson=hld/news-feed).

### 4. Patterns used

- **Observer:** notifications.
- **Strategy:** feed ranking, privacy rules.
- **Composite:** comments with nested replies.
- **Factory:** create posts of different types (text, photo, video, poll).

## Real project use

Any community app (alumni networks, apartment apps, internal social intranets) uses this model. The privacy check pattern also applies to documents and files shared with specific people.

## Common mistakes

- Checking privacy only in the UI, not in the service.
- One-way friendships when the product needs two-way.
- Likes stored as a counter, allowing duplicates.
- Building the feed by scanning all posts in the system.

## Interview corner

<details><summary>How do you enforce post privacy?</summary>
A single visibleTo(post, viewer) rule used by every read path: feed, post by id, comments, likes. Public allows all, friends checks the friend set, only-me checks the author, and blocks override everything.
</details>

<details><summary>How do you prevent duplicate likes?</summary>
Store reactions as a set keyed by user (or a unique (post_id, user_id) constraint). Changing a reaction replaces it instead of adding another.
</details>

<details><summary>How would you generate the news feed?</summary>
For the LLD version, merge recent posts from friends and followed pages with a heap sorted by time, filtered by privacy. For scale, precompute feeds with fan-out on write and pull celebrity posts at read time.
</details>

## Quick revision

- **Friends:** two-way edges via accepted requests; blocks override.
- **Privacy:** one visibleTo rule for every read path.
- **Reactions:** one per user; comments can nest.
- **Feed:** merge friends' recent posts by time (heap), filter by privacy.
- **Patterns:** Observer, Strategy, Composite, Factory.
