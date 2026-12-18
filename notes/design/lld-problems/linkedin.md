# Design LinkedIn

> **Level:** Intermediate · Design a professional network: profiles, connection requests, 1st/2nd/3rd-degree connections, posts and feed, job postings and applications, messaging.

## In one line

LinkedIn is a graph of members connected by accepted requests, with profiles, posts, jobs and messages built on top of that graph.

## Real-life analogy

A wedding where everyone wears a name tag with their job. You know a few people directly, they introduce you to their friends, and someone hiring for their company asks around the room for referrals.

## Why it exists

- **Without it:** connections, posts and jobs are tangled in one `User` class, and finding "friends of friends" loops over every member.
- **With it:** a connection graph answers degree and mutual-connection questions with BFS, and posts, jobs and messages are separate services.

## How it works

Each numbered step below matches one move in the animation above.

1. **You** → **Asha** (`request → accepted`): A connection is a two-way edge once the request is accepted.
2. **You** → **Ravi** (`connected`): Your first-degree connections.
3. **Asha** → **Meena** (`Asha knows Meena`): Meena is a second-degree connection: a friend of a friend.
4. **Meena** → **CTO at Acme** (`3rd degree`): Breadth-first search finds the degree, stopping at 3 to keep it cheap.
5. **You** → **Jobs** (`apply to Acme`): Job postings show which of your connections work there, using the same graph.

## Small example

```java
import java.util.*;

class Network {
    private final Map<String, Set<String>> adj = new HashMap<>();
    private final Map<String, Set<String>> pending = new HashMap<>();

    void request(String from, String to) { pending.computeIfAbsent(to, k -> new HashSet<>()).add(from); }
    void accept(String me, String from) {
        if (!pending.getOrDefault(me, Set.of()).remove(from)) throw new IllegalStateException("no request");
        adj.computeIfAbsent(me, k -> new HashSet<>()).add(from);
        adj.computeIfAbsent(from, k -> new HashSet<>()).add(me);
    }

    int degree(String a, String b) {                 // BFS, stop at 3
        Map<String, Integer> dist = new HashMap<>(Map.of(a, 0));
        Deque<String> q = new ArrayDeque<>(List.of(a));
        while (!q.isEmpty()) {
            String cur = q.poll(); int d = dist.get(cur);
            if (cur.equals(b)) return d;
            if (d == 3) continue;
            for (String n : adj.getOrDefault(cur, Set.of())) if (dist.putIfAbsent(n, d + 1) == null) q.add(n);
        }
        return -1;   // outside your network
    }

    Set<String> mutual(String a, String b) {
        Set<String> m = new TreeSet<>(adj.getOrDefault(a, Set.of()));
        m.retainAll(adj.getOrDefault(b, Set.of()));
        return m;
    }
}

public class Main {
    public static void main(String[] args) {
        Network n = new Network();
        n.request("you", "asha"); n.accept("asha", "you");
        n.request("you", "ravi"); n.accept("ravi", "you");
        n.request("asha", "meena"); n.accept("meena", "asha");
        n.request("ravi", "meena"); n.accept("meena", "ravi");
        n.request("meena", "cto"); n.accept("cto", "meena");
        System.out.println("meena: " + n.degree("you", "meena") + " degree, mutual " + n.mutual("you", "meena"));
        System.out.println("cto: " + n.degree("you", "cto") + " degree");
    }
}
```

**Expected output:**

```text
meena: 2 degree, mutual [asha, ravi]
cto: 3 degree
```

## Hands-on: more code and commands

### 1. Requirements

- Profile: headline, experience, education, skills, endorsements.
- Send, accept, ignore and withdraw connection requests; follow without connecting.
- Show degree (1st, 2nd, 3rd+) and mutual connections; "People you may know".
- Posts, likes, comments, shares; a feed from connections and followed companies.
- Companies post jobs; members search and apply; recruiters see applicants.
- One-to-one messaging.

### 2. Classes

```text
Member (id, profile, connections, following)
Profile (headline, experiences[], education[], skills[])
ConnectionRequest (from, to, status PENDING/ACCEPTED/IGNORED, sentAt)
Company (id, name, pages, jobs)        Job (id, company, title, location, skills, status)
Application (job, member, resume, status APPLIED/SHORTLISTED/REJECTED)
Post (author, text, media, likes, comments)      Message (from, to, text, readAt)
Services: ConnectionService (graph), FeedService, JobService, SearchService, NotificationService
```

### 3. People you may know

```java
List<String> suggestions(String me) {
    Map<String, Integer> score = new HashMap<>();
    for (String friend : adj.getOrDefault(me, Set.of()))
        for (String fof : adj.getOrDefault(friend, Set.of()))
            if (!fof.equals(me) && !adj.get(me).contains(fof)) score.merge(fof, 1, Integer::sum);
    return score.entrySet().stream()
        .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
        .limit(10).map(Map.Entry::getKey).toList();   // more mutual connections first
}
```

### 4. Job search and apply

```java
List<Job> search(String keyword, String location) {
    return jobs.values().stream()
        .filter(j -> j.status() == JobStatus.OPEN)
        .filter(j -> j.title().toLowerCase().contains(keyword.toLowerCase()))
        .filter(j -> location == null || j.location().equals(location))
        .toList();
}
void apply(String memberId, String jobId) {
    if (applications.containsKey(memberId + ":" + jobId)) throw new IllegalStateException("already applied");
    applications.put(memberId + ":" + jobId, new Application(jobId, memberId, AppStatus.APPLIED));
    notifications.recruiterOf(jobId, "New applicant");
}
```

### 5. Patterns used

- **Observer:** notifications on requests, likes, applications.
- **Strategy:** feed ranking and job recommendation rules.
- **Builder:** rich Profile objects.
- **Facade:** one MemberService API over many sub-services.

## Real project use

Any app with relationships (followers, teams, referrals) uses this graph model. At scale LinkedIn stores the graph in a dedicated graph service and precomputes second-degree sets; see [News Feed](#lesson=hld/news-feed) for the feed side.

## Common mistakes

- Storing connections one way only, so A sees B but B doesn't see A.
- Unbounded BFS over the whole network.
- Allowing duplicate requests or applications.
- Mixing feed, jobs and messaging into the Member class.

## Interview corner

<details><summary>How do you find 2nd and 3rd-degree connections?</summary>
Breadth-first search from the member over the connection graph, stopping at depth 3. At scale, precompute or cache second-degree sets because they are queried often.
</details>

<details><summary>How do you compute mutual connections?</summary>
Intersect the two members' first-degree sets. With sorted lists or hash sets this is linear in the smaller set.
</details>

<details><summary>How would you model a connection request?</summary>
A separate entity with from, to, status and timestamps, so you can show pending requests, prevent duplicates, and turn it into a two-way edge only on accept.
</details>

## Quick revision

- **Graph:** members are nodes, accepted connections are two-way edges.
- **Degree:** BFS up to 3; mutuals = set intersection.
- **Requests:** separate entity with status, no duplicates.
- **Jobs:** search, apply once, notify recruiter.
- **Suggestions:** rank friends-of-friends by mutual count.
