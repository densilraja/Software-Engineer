# Design Stack Overflow

> **Level:** Beginner · Design a Q&A site: users, questions, answers, comments, tags, votes, accepted answers and reputation.

## In one line

A Q&A system stores questions and answers as posts that users can vote on, and turns votes and accepted answers into reputation.

## Real-life analogy

A classroom doubt board. Students pin questions, others write answers below, everyone can tick the answer they found useful, and the teacher gives a star to the best one. Students with many ticks become known as the go-to helpers.

## Why it exists

- **Without it:** questions, answers and comments are separate classes with copy-pasted vote code, and a user can upvote their own answer ten times.
- **With it:** a shared `Post` base class handles votes and comments once, and a `VoteService` enforces one vote per user and updates reputation.

## How it works

Each numbered step below matches one move in the animation above.

1. **Asker** → **Question** (`ask(title, body, [java])`): A user posts a question with tags.
2. **Answerer** → **Answer** (`answer(q, text)`): Another user answers it.
3. **Asker** → **VoteService** (`upvote(answer)`): Votes go through one service that checks each user votes once per post.
4. **VoteService** → **Reputation** (`+10 to answerer`): The answer's author gains reputation.
5. **Asker** → **Answer** (`accept`): The asker accepts the answer: +15 reputation and the answer is pinned.
6. **Answerer** → **VoteService** (`upvote own answer`): Voting on your own post is rejected.

## Small example

```java
import java.util.*;

class User {
    final String name; int reputation = 1;
    User(String name) { this.name = name; }
}

abstract class Post {
    final User author; final String body;
    private final Map<User, Integer> votes = new HashMap<>();   // +1 or -1 per user
    Post(User author, String body) { this.author = author; this.body = body; }

    void vote(User voter, int value) {
        if (voter == author) throw new IllegalStateException("cannot vote on own post");
        Integer old = votes.put(voter, value);
        int delta = value - (old == null ? 0 : old);
        author.reputation += delta * repPerVote();
    }
    int score() { return votes.values().stream().mapToInt(Integer::intValue).sum(); }
    abstract int repPerVote();
}

class Question extends Post {
    final List<Answer> answers = new ArrayList<>(); final Set<String> tags;
    Question(User u, String body, Set<String> tags) { super(u, body); this.tags = tags; }
    int repPerVote() { return 5; }
    void accept(Answer a) { a.accepted = true; a.author.reputation += 15; }
}

class Answer extends Post {
    boolean accepted;
    Answer(User u, String body) { super(u, body); }
    int repPerVote() { return 10; }
}

public class Main {
    public static void main(String[] args) {
        User asha = new User("asha"), ravi = new User("ravi"), meena = new User("meena");
        Question q = new Question(asha, "Why is my HashMap slow?", Set.of("java"));
        Answer a = new Answer(ravi, "Your hashCode returns a constant.");
        q.answers.add(a);
        a.vote(asha, +1); a.vote(meena, +1); q.accept(a);
        try { a.vote(ravi, +1); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }
        System.out.println("answer score " + a.score() + ", ravi rep " + ravi.reputation);
    }
}
```

**Expected output:**

```text
cannot vote on own post
answer score 2, ravi rep 36
```

## Hands-on: more code and commands

### 1. Requirements

- Users post questions with tags, answer questions and comment on both.
- Up and down votes, one per user per post; changing a vote adjusts the score.
- The asker can accept one answer.
- Reputation: +5 per question upvote, +10 per answer upvote, +15 for accepted, -2 per downvote received.
- Search by tag and keyword; badges at reputation milestones.

### 2. Classes

```text
User (id, name, reputation, badges)
Post (abstract: id, author, body, createdAt, votes, comments)
 ├─ Question (title, tags, answers, acceptedAnswer, status OPEN/CLOSED)
 └─ Answer   (question, accepted)
Comment (author, text)        Tag (name, questionCount)       Vote (user, post, value)
QuestionService, VoteService, SearchService, ReputationService (Observer of votes)
```

### 3. Search by tag

```java
class SearchService {
    private final Map<String, List<Question>> byTag = new HashMap<>();
    void index(Question q) { q.tags.forEach(t -> byTag.computeIfAbsent(t, k -> new ArrayList<>()).add(q)); }
    List<Question> byTag(String tag) {
        return byTag.getOrDefault(tag, List.of()).stream()
            .sorted(Comparator.comparingInt(Post::score).reversed()).toList();
    }
}
```

In production this would be an inverted index in Elasticsearch.

### 4. Patterns used

- **Template-like base class:** `Post` holds shared vote and comment logic.
- **Observer:** reputation and badge services react to vote events.
- **Strategy:** reputation rules per post type (`repPerVote`).

## Real project use

Internal knowledge bases, community forums, product Q&A sections on e-commerce sites, and support portals all follow this post, vote and reputation model.

## Common mistakes

- Separate vote logic in Question and Answer.
- Allowing multiple votes or self-votes.
- Storing score as a counter that drifts from the real votes (fine as a cache, but keep votes as the source of truth).
- Letting anyone accept an answer, not just the asker.

## Interview corner

<details><summary>How do you prevent duplicate votes?</summary>
Store votes keyed by (user, post). A new vote replaces the old one and only the difference is applied to the score and reputation. In SQL, a unique constraint on (user_id, post_id) enforces it.
</details>

<details><summary>Why use a Post base class?</summary>
Questions and answers share votes, comments, author and timestamps. A base class avoids duplicating that logic and lets services work with any post.
</details>

<details><summary>How would reputation scale for millions of votes?</summary>
Publish vote events and update reputation asynchronously in a separate service, with a periodic job that recalculates from the votes table to fix any drift.
</details>

## Quick revision

- **Entities:** User, Post (Question, Answer), Comment, Tag, Vote.
- **Votes:** one per user per post; changing a vote applies the difference.
- **Rules:** no self-votes; only the asker accepts.
- **Reputation:** +5 question up, +10 answer up, +15 accepted.
- **Patterns:** shared base class, Observer for reputation, Strategy for rules.
